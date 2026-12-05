import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(await fs.readFile(path.join(root, 'model-manifest.json'), 'utf8'));
await fs.mkdir(path.join(root, 'source-model'), { recursive: true });
for (const file of manifest.files) {
  console.log(`Downloading pinned ${file.path} (${file.bytes} bytes)…`);
  const response = await fetch(file.url);
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${file.url}`);
  const data = Buffer.from(await response.arrayBuffer());
  const hash = createHash('sha256').update(data).digest('hex');
  if (data.length !== file.bytes || hash !== file.sha256) {
    throw new Error(`Checksum/size mismatch: ${file.path}. Do not silently update the manifest.`);
  }
  await fs.writeFile(path.join(root, 'source-model', file.path), data);
}
console.log('Official model files verified. No image or other private input is involved.');
