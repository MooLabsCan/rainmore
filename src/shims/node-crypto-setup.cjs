// CommonJS preload to ensure globalThis.crypto exists and provide crypto.hash before Vite starts.
// Loaded via: node -r ./src/shims/node-crypto-setup.cjs ./node_modules/vite/bin/vite.js
const { createHash, webcrypto } = require('node:crypto');

(function () {
  try {
    if (!globalThis.crypto || !globalThis.crypto.subtle) {
      if (webcrypto) globalThis.crypto = webcrypto;
    }
    const c = globalThis.crypto;
    if (c && typeof c.hash !== 'function') {
      c.hash = function (algorithm, data, encoding) {
        const algoName = typeof algorithm === 'string'
          ? algorithm
          : (algorithm && algorithm.name) || 'sha256';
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
        return encoding ? hash.digest(encoding) : hash.digest();
      };
    }
  } catch (e) {
    // Do not crash the process if something unexpected happens
  }
})();
