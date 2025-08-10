// Lightweight browser polyfill for crypto.hash -> forwards to crypto.subtle.digest
// Some libraries may incorrectly call `crypto.hash(algorithm, data)` in the browser.
// This polyfill defines `crypto.hash` if it does not exist and delegates to Web Crypto.
(function () {
  const g = typeof globalThis !== 'undefined' ? globalThis
    : (typeof self !== 'undefined' ? self
    : (typeof window !== 'undefined' ? window : undefined));
  if (!g) return;
  const c = g.crypto || g.msCrypto;
  if (!c) return; // No crypto available in this environment

  if (typeof c.hash !== 'function') {
    c.hash = async function (algorithm, data) {
      const algo = typeof algorithm === 'string' ? { name: algorithm } : algorithm;
      if (!c.subtle || typeof c.subtle.digest !== 'function') {
        throw new Error('crypto.subtle.digest not available to polyfill crypto.hash');
      }

      let bytes;
      if (data instanceof ArrayBuffer) {
        bytes = data;
      } else if (ArrayBuffer.isView(data)) {
        bytes = data.buffer.byteLength === data.byteLength ? data.buffer : data.slice().buffer;
      } else if (typeof data === 'string') {
        bytes = new TextEncoder().encode(data);
      } else if (data && typeof data === 'object' && 'buffer' in data) {
        // Attempt to use underlying buffer (e.g., Buffer, Uint8Array-like)
        try {
          bytes = data.buffer;
        } catch (_) {
          // fallback
          bytes = new Uint8Array([]);
        }
      } else {
        // Last resort: try to construct a Uint8Array
        try {
          bytes = new Uint8Array(data);
        } catch (_) {
          bytes = new Uint8Array([]);
        }
      }

      return c.subtle.digest(algo, bytes);
    };
  }
})();
