# Fieldtone — on-device photo lab

A standalone, mobile-first photo editor. Serve this folder from any static HTTPS host, including a GitHub Pages project subdirectory. No build, backend, API keys, trackers or remote runtime dependencies. For local development: `python3 -m http.server 3000` in this folder, then visit `http://localhost:3000/`.

**Take photo** uses an image file input with `capture="environment"`, a request to use the rear camera on supporting phones. A browser may show its standard file picker instead. **Open image** selects a local file. There is no live camera stream, and no image is submitted anywhere. The Content Security Policy blocks outbound connections (`connect-src 'none'`). A static host still receives normal requests for app assets, not image pixels or filenames.

The image is decoded in browser memory and resized proportionally to a maximum long edge of 2,048 px. Fieldtone applies one of four film-stock grades with a WebGL fragment shader. If that route is unavailable, JavaScript applies the filter on the CPU. The status shows the selected API, not a guarantee about the physical GPU. A sandbox browser can supply a software WebGL implementation. Format support, including HEIC, depends on the browser. The app accepts a file of up to 64 MiB. Export is a processed PNG at the displayed dimensions; the original remains untouched. The split view is only a comparison overlay, never part of the export. Reloading clears the edit.

The bundled Pacific coast frame is an AI-generated demonstration image, not a photo captured on a test device. The film-stock buttons use illustrative thumbnail previews. IBM Plex Sans and IBM Plex Mono are self-hosted; SIL Open Font Licenses accompany their files.

API references: [MDN WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API) · [MDN HTML capture](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture).
