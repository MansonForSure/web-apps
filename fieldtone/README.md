# Fieldtone — on-device photo lab

A standalone, mobile-first photo editor. Serve this folder from any static HTTPS host, including a GitHub Pages project subdirectory. No build, backend, API keys, trackers or remote runtime dependencies. For local development: `python3 -m http.server 3000` in this folder, then visit `http://localhost:3000/`.

**Take photo** uses an image file input with `capture="environment"`, a request to use the rear camera on supporting phones. A browser may show its standard file picker instead. **Open image** selects a local file. There is no live camera stream, and no image is submitted anywhere. The Content Security Policy blocks outbound connections (`connect-src 'none'`). A static host still receives normal requests for app assets, not image pixels or filenames.

The image is decoded in browser memory and resized proportionally to a maximum long edge of 2,048 px. Fieldtone applies one of four film-stock grades with a WebGL fragment shader. If that route is unavailable, JavaScript applies the filter on the CPU. The status shows the selected API, not a guarantee about the physical GPU. A sandbox browser can supply a software WebGL implementation. Format support, including HEIC, depends on the browser. The app accepts a file of up to 64 MiB. Export is a processed PNG at the displayed dimensions; the original remains untouched. The split view is only a comparison overlay, never part of the export. Reloading clears the edit.

The bundled Pacific coast frame is an AI-generated demonstration image, not a photo captured on a test device. The film-stock buttons use illustrative thumbnail previews. IBM Plex Sans and IBM Plex Mono are self-hosted; SIL Open Font Licenses accompany their files.

API references: [MDN WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API) · [MDN HTML capture](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture).

## AI portrait cutout

Open [Portrait cutout](https://mansonforsure.github.io/web-apps/fieldtone/#cutout), or switch from **Film lab**. From the untouched coastal sample, the tool loads a fictional, AI-generated sample portrait and processes it with the actual model; no mask is precomputed. A camera or library frame already opened in the editor is retained. The mask is reused when changing the background, so recoloring does not require another prediction.

[BodyPix](https://blog.tensorflow.org/2019/11/updated-bodypix-2.html) is a pretrained neural network that distinguishes people from their surroundings. Fieldtone first tries TensorFlow.js WebGL inference and falls back to local CPU inference. The model and runtime are served as static assets from the same GitHub Pages folder and load only when you use this tool. There is no inference API, no photo upload, and no server processing. The UI identifies the inference backend actually selected, not guaranteed physical hardware. The AI entry point, runtime, and packed weights total 2.53 MB before HTTP compression; they are not loaded by Film lab. The first cutout may take longer while assets load and shaders compile.

Transparent exports use real PNG alpha; the checkerboard is for preview only. Paper, Sage and Ink are optional opaque matte exports. Use a close, well-lit portrait: distant people, flyaway hair, thin limbs and cluttered scenes can produce imperfect edges. This tool is not designed to remove the backgrounds of products or animals. See the `ai/` folder for model and dependency notices.
