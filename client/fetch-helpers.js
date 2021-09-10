export const API = 'http://localhost:3999';

export function fetchWithTimeout(url, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

export async function fetchWithRetry(url, { tries = 3, delayMs = 200 } = {}) {
  let lastErr;
  for (let i = 0; i < tries; i += 1) {
    const ctrl = new AbortController();
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    } catch (err) {
      lastErr = err;
      if (i < tries - 1) await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw lastErr;
}

export function logLine(el, text) {
  console.log(text);
  el.textContent += `${text}\n`;
}