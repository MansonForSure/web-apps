/* Fieldtone on-device person segmentation. See README.md and LICENSES.md.
 * This small entry point has no eager model/runtime imports or network calls.
 */
let runtimePromise;
let queue = Promise.resolve();

function progress(callback, text) {
  if (typeof callback === 'function') {
    try { callback(text); } catch { /* UI callbacks must not break inference. */ }
  }
}

/**
 * Segment the people in a DOM canvas. Lazy-load on invocation, not on import.
 * @param {HTMLCanvasElement} canvas Origin-clean source, already EXIF-oriented.
 * @param {(text: string) => void} [onProgress] Plain text, never HTML.
 * @returns {Promise<{mask: HTMLCanvasElement, backend: 'WebGL'|'CPU', coverage: number}>}
 */
export async function segmentPerson(canvas, onProgress) {
  if (!canvas || typeof canvas.getContext !== 'function' ||
      !Number.isInteger(canvas.width) || !Number.isInteger(canvas.height) ||
      canvas.width < 1 || canvas.height < 1) {
    throw new TypeError('Please provide a photo canvas with a non-zero width and height.');
  }
  const width = canvas.width;
  const height = canvas.height;
  // Freeze the frame at call time, before it waits behind another request.
  // Bound the working image; the returned mask has the exact source dimensions.
  const scale = Math.min(1, 512 / Math.max(width, height));
  const snapshot = document.createElement('canvas');
  snapshot.width = Math.max(1, Math.round(width * scale));
  snapshot.height = Math.max(1, Math.round(height * scale));
  const context = snapshot.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('This browser cannot prepare the photo for segmentation.');
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(canvas, 0, 0, snapshot.width, snapshot.height);
  try { context.getImageData(0, 0, 1, 1); }
  catch {
    snapshot.width = snapshot.height = 1;
    throw new Error('This photo cannot be read locally. Please open an image from your device.');
  }
  progress(onProgress, 'Preparing your photo on this device…');
  const job = queue.then(async () => {
    try {
      if (!runtimePromise) {
        progress(onProgress, 'Loading the local person-segmentation tools…');
        runtimePromise = import('./runtime.js').catch(error => {
          runtimePromise = undefined;
          throw error;
        });
      }
      const runtime = await runtimePromise;
      return await runtime.run(snapshot, width, height, text => progress(onProgress, text));
    } finally {
      // Release the snapshot backing store; model weights intentionally stay warm.
      snapshot.width = snapshot.height = 1;
    }
  });
  // A failed job must never poison the next request.
  queue = job.catch(() => {});
  return job;
}
