// Node-side setup to ensure globalThis.crypto exists and provide crypto.hash for build/SSR
// This file runs in Node (Vite config) and should not be bundled for the browser.
import { createHash, webcrypto as _webcrypto } from 'node:crypto';

(function () {
  if (typeof globalThis === 'undefined') return;

  try {
    // 1) Ensure globalThis.crypto points to Node's Web Crypto
    if (!globalThis.crypto || !globalThis.crypto.subtle) {
      if (_webcrypto) {
        globalThis.crypto = _webcrypto;
      }
    }

    // 2) Provide a globalThis.crypto.hash helper in Node (used by some libraries)
    const c = globalThis.crypto;
    if (c && typeof c.hash !== 'function') {
      c.hash = function (algorithm, data, encoding) {
        const algoName = typeof algorithm === 'string' ? algorithm : (algorithm?.name || 'sha256');
        const hash = createHash(algoName);
        if (typeof data === 'string') {
          hash.update(data);
        } else if (data instanceof ArrayBuffer) {
          hash.update(Buffer.from(data));
        } else if (ArrayBuffer.isView(data)) {
          const view = data;
          hash.update(Buffer.from(view.buffer, view.byteOffset, view.byteLength));
        } else if (typeof Buffer !== 'undefined' && Buffer.isBuffer && Buffer.isBuffer(data)) {
          hash.update(data);
        } else {
          hash.update(Buffer.from(String(data)));
        }
        return hash.digest(encoding || undefined);
      };
    }
  } catch (e) {
    // Swallow errors to avoid breaking the build in unexpected environments
  }
})();
