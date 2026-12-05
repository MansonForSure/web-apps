/* Fieldtone integration, Apache-2.0.
 * Modified/adapted BodyPix v2 preprocessing and probability scaling.
 * Copyright 2019 Google Inc. All Rights Reserved. See public LICENSES.md.
 */
import * as tf from '@tensorflow/tfjs-core';
import { loadGraphModel } from '@tensorflow/tfjs-converter';
import '@tensorflow/tfjs-backend-webgl';
import '@tensorflow/tfjs-backend-cpu';
import {
  padAndResizeTo,
  scaleAndCropToInputTensorShape,
  toInputResolutionHeightAndWidth
} from '@tensorflow-models/body-pix/dist/util.js';

let model;
let selectedBackend;
let cpuOnly = false;
let assetsPromise;

async function loadMemoryModel(status) {
  status('Opening the local person model — your photo stays on this device…');
  assetsPromise ||= import('../site/ai/model.js');
  const assets = await assetsPromise;
  const artifacts = assets.createArtifacts();
  // The IO handler has only a load function and never fetches or saves data.
  // loadGraphModel releases artifacts after decoding the quantized weights.
  const graph = await loadGraphModel(tf.io.fromMemory(artifacts));
  if (!graph.outputs.some(output => output.name === 'float_segments')) {
    graph.dispose();
    throw new Error('The local person model has an unexpected output.');
  }
  return graph;
}

function dropModel() {
  if (model) {
    try { model.dispose(); } catch { /* A lost GPU may already be disposed. */ }
    model = undefined;
  }
}

async function useCPU(status) {
  cpuOnly = true;
  dropModel();
  status('Using the CPU for local person detection — this may take a moment…');
  if (!await tf.setBackend('cpu')) throw new Error('The local CPU processor could not start.');
  await tf.ready();
  selectedBackend = 'cpu';
  // Release the failed GPU backend's cached textures, context, and tensors.
  // The CPU backend is active first, so it is never removed here.
  try { tf.removeBackend('webgl'); } catch { /* Unavailable WebGL is fine. */ }
  model = await loadMemoryModel(status);
}

async function initialize(status) {
  if (model) return;
  if (cpuOnly) {
    await useCPU(status);
    return;
  }
  try {
    status('Starting the local WebGL processor…');
    // Explicit backend selection: do not depend on TFJS automatic priority.
    // Keep reusable textures bounded across changing photo dimensions. TFJS's
    // default unlimited free-texture pool otherwise retains >100 MB after a
    // portrait/landscape sequence even after all intermediate tensors dispose.
    tf.env().set('WEBGL_DELETE_TEXTURE_THRESHOLD', 16 * 1024 * 1024);
    if (!await tf.setBackend('webgl')) throw new Error('WebGL is unavailable.');
    await tf.ready();
    if (tf.getBackend() !== 'webgl') throw new Error('WebGL did not start.');
    selectedBackend = 'webgl';
    model = await loadMemoryModel(status);
  } catch {
    await useCPU(status);
  }
}

async function probabilities(input) {
  let result;
  try {
    result = tf.tidy(() => {
      const target = toInputResolutionHeightAndWidth(0.75, 16, [input.height, input.width]);
      const { resized, padding } = padAndResizeTo(input, target);
      // Exactly BodyPix MobileNetV1's normalization. Run only the segmentation
      // head, not the irrelevant pose/body-part heads, to conserve mobile memory.
      const normalized = tf.sub(tf.div(tf.cast(resized, 'float32'), 127.5), 1);
      const logits = tf.squeeze(model.execute(tf.expandDims(normalized, 0), 'float_segments'), [0]);
      const scores = scaleAndCropToInputTensorShape(
        logits, [input.height, input.width], target,
        [[padding.top, padding.bottom], [padding.left, padding.right]], true
      );
      return tf.squeeze(scores, [2]);
    });
    // data() also synchronizes WebGL work: failure here triggers CPU retry.
    const values = await result.data();
    for (const value of values) {
      if (!Number.isFinite(value)) throw new Error('The processor returned an invalid person mask.');
    }
    return values;
  } finally {
    if (result) result.dispose();
  }
}

function makeMask(values, input, width, height) {
  const small = document.createElement('canvas');
  small.width = input.width;
  small.height = input.height;
  const ctx = small.getContext('2d');
  if (!ctx) throw new Error('This browser cannot draw a person mask.');
  const image = ctx.createImageData(small.width, small.height);
  let foreground = 0;
  for (let i = 0; i < values.length; i++) {
    const p = values[i];
    if (p >= 0.5) foreground++;
    // A soft, slight edge instead of a hard binary cutout. Keep background
    // genuinely transparent, and confident interiors completely opaque.
    const t = Math.max(0, Math.min(1, (p - 0.35) / 0.30));
    const offset = i * 4;
    image.data[offset] = image.data[offset + 1] = image.data[offset + 2] = 255;
    image.data[offset + 3] = Math.round(255 * t * t * (3 - 2 * t));
  }
  ctx.putImageData(image, 0, 0);
  const mask = document.createElement('canvas');
  mask.width = width;
  mask.height = height;
  const output = mask.getContext('2d');
  if (!output) throw new Error('This browser cannot draw a person mask.');
  output.imageSmoothingEnabled = true;
  output.imageSmoothingQuality = 'high';
  output.drawImage(small, 0, 0, width, height);
  small.width = small.height = 1;
  // Canvas storage is premultiplied: fully transparent pixels may read RGB=0.
  // Nontransparent mask pixels are white; alpha is the only meaningful channel.
  return { mask, backend: selectedBackend === 'webgl' ? 'WebGL' : 'CPU',
    coverage: foreground / values.length };
}

export async function run(input, width, height, status) {
  await initialize(status);
  let values;
  status('Finding people in your photo locally…');
  try {
    values = await probabilities(input);
  } catch (error) {
    if (selectedBackend !== 'webgl') {
      dropModel();
      throw new Error('Person detection could not finish on this device. Please try a smaller photo.', { cause: error });
    }
    await useCPU(status);
    status('Finding people locally with the CPU…');
    try {
      values = await probabilities(input);
    } catch (cpuError) {
      dropModel();
      throw new Error('Person detection could not finish on this device. Please try a smaller photo.', { cause: cpuError });
    }
  }
  status('Softening the person-mask edges…');
  const result = makeMask(values, input, width, height);
  status('Person mask ready. Your photo has not left this device.');
  return result;
}
