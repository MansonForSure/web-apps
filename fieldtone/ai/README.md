# Private, on-device person segmentation

`inference.js` exports `async segmentPerson(canvas, onProgress?)`. It returns `{ mask, backend, coverage }`, where `mask` is a DOM canvas with **the exact source width and height**, `backend` is `'WebGL'` or `'CPU'`, and `coverage` is the foreground-pixel fraction between 0 and 1. `onProgress` receives friendly **plain-text strings**, never HTML. Callback exceptions are ignored so a UI update cannot break inference.

```js
// Put this inside the tool's action handler, not in initial app startup.
const { segmentPerson } = await import('./ai/inference.js');
const { mask, backend, coverage } = await segmentPerson(photoCanvas, text => {
  statusElement.textContent = text;
});
// The caller decides whether coverage is too low and how to show “No person”.
// mask alpha is the selection; use drawImage(mask, ...) or destination-in.
```

The entry point has no eager imports. On the first call only, it imports the locally bundled TensorFlow.js runtime, explicitly chooses the WebGL backend, then imports the packed local model. Everything is same-origin JavaScript served by the existing site. The model topology and quantized weights are decoded in memory with `tf.io.fromMemory`. There is no runtime CDN, model-file fetch, telemetry, upload, or private-data call. **The existing `connect-src 'none'` and `script-src 'self'` CSP can stay unchanged.** Module imports are governed by `script-src`, not `connect-src`. Serving over HTTP(S), rather than opening a `file://` page, is required.

The real model is official **BodyPix v2 MobileNetV1 .50, outputStride 16, quantBytes 2**, using TensorFlow.js **4.22.0** and BodyPix utilities **2.2.1**. The RGB input is normalized exactly as BodyPix requires. Only the person-segmentation head executes, omitting unrelated pose and body-part outputs. Portrait and landscape frames are fitted without rotation or stretching and letterbox padding is removed before returning the mask. The source canvas should already have the correct EXIF orientation, as normal image loading/rendering supplies it; this module does not reinterpret original photo metadata.

Each call snapshots the source at call time, with a maximum working long edge of 512 pixels. Model internal resolution is 75% of that working image, aligned to stride 16. The sigmoid probabilities are converted to white-alpha pixels with a smooth transition from probability 0.35 to 0.65, then smoothly upscaled to source dimensions. Confident foreground is opaque and background is transparent. The `coverage` value counts working-image probabilities at least 0.5, not average feathered opacity. Canvas backing stores are premultiplied: fully transparent pixels can read RGB=0 even though the mask was written white; **alpha is authoritative**, and visible pixels are white.

All calls are serialized, including initialization and inference. The queued source snapshots prevent later image changes from affecting a pending request. Tensor intermediates are enclosed in `tf.tidy` and the probability output is disposed in `finally`, including failed GPU readback. Model weights stay warm for reuse; temporary input canvases are released after each call. The caller owns returned mask canvases and should release/replace them when no longer used.

The runtime sets TensorFlow's free-texture deletion threshold to 16 MiB so its default unlimited GPU cache does not accumulate large pools across portrait and landscape sizes. This bounds retained reusable textures after disposal, not the peak live memory needed during inference. Shader programs and model weights intentionally remain reusable.

If WebGL cannot initialize or actual inference/readback fails, the model is disposed, the CPU backend is explicitly selected, the failed WebGL backend is removed, and the same local model runs again on CPU. It stays on CPU for subsequent calls in that page session rather than repeatedly retrying a broken GPU. An error is thrown if neither processor can finish. CPU inference runs on the main thread and can pause the UI briefly; this is a still-photo tool, not a real-time video pipeline. The backend label identifies the API, not proof of a physical GPU.

This lightweight model is not a perfect hair-matting model. Fine hair, fingers, tiny/distant people, extreme lighting, occlusion, and unusual poses may have incomplete edges or false positives. All people are included in one semantic mask. The caller should use `coverage` to handle no-person results and can allow manual correction. Coverage thresholds are application heuristics, not a calibrated detection confidence.

Exact runtime byte lengths, compressed estimates, package versions, and SHA-256 hashes are in [bundle-manifest.json](./bundle-manifest.json). Model provenance and original artifact hashes are in [model-manifest.json](./model-manifest.json). Licenses, third-party attributions, and the narrow CSP-safe Long adaptation are in [LICENSES.md](./LICENSES.md).

The [build kit](./build/README.md) includes the pinned runtime source, dependency lockfile and checksum-verified model downloader. These developer files are not loaded by the editor.
