// The runtime and model are fetched only after the learner agrees to download them.
import { pipeline, env } from './runtime/transformers.min.js';
let recognizer;
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.backends.onnx.wasm.wasmPaths = new URL('./runtime/', import.meta.url).href;
env.backends.onnx.wasm.numThreads = 1;
self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'load') {
      env.localModelPath = data.base.replace(/\/$/, '') + '/';
      recognizer = await pipeline('automatic-speech-recognition', 'model', {
        dtype: 'q8', device: 'wasm',
        progress_callback: (p) => self.postMessage({ type: 'progress', file: p.file, done: p.loaded, total: p.total }),
      });
      self.postMessage({ type: 'ready' });
    } else if (data.type === 'audio') {
      const began = performance.now();
      const result = await recognizer(data.samples, { language: 'arabic', task: 'transcribe', return_timestamps: false, max_new_tokens: 128 });
      self.postMessage({ type: 'text', text: result.text, durationMs: performance.now() - began });
    }
  } catch (e) { self.postMessage({ type: 'error', message: String(e) }); }
};
