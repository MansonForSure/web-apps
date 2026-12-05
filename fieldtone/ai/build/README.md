# Rebuild the Fieldtone AI modules

The live app has no install step or server. To reproduce its bundled code as a developer, run the following commands in this directory with Node.js 22 and npm:

```sh
npm ci
node download-model.mjs
node build.mjs
```

The downloader verifies the two official BodyPix artifacts against the checksums in `model-manifest.json`. The build writes `../model.js`, `../runtime.js` and their metadata/notices, retaining the existing hand-written `../inference.js`. The relative import of the generated model in `runtime-source.js` is mapped to `./model.js` by the bundler. The build uses the JavaScript fallback in Long instead of its optional WASM probe to meet the production Content Security Policy. No external request or dependency on this build folder is needed to run inference.
