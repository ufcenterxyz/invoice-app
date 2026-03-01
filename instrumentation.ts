export async function register() {
  if (typeof globalThis.localStorage !== 'undefined' && typeof globalThis.localStorage.getItem !== 'function') {
    (globalThis as Record<string, unknown>).localStorage = undefined;
  }
}
