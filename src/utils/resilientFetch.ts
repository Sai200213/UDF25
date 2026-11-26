/**
 * Resilient Single-Retry Fetch
 * 
 * Specifically designed for mobile networks / spotty 4G connections:
 * - If a network drop occurs (TypeError: Failed to fetch / offline),
 *   it waits 1.5 seconds and performs AT MOST ONE single retry.
 * - Strictly avoids multiple retries or request flooding.
 * - Only retries idempotent operations (GET, HEAD) or safe network read requests.
 */

export async function resilientFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
  timeoutMs: number = 15000
): Promise<Response> {
  const method = (init?.method || 'GET').toUpperCase();
  const isSafeToRetry = method === 'GET' || method === 'HEAD';

  const runAttempt = async (): Promise<Response> => {
    const controller = new AbortController();
    const externalSignal = init?.signal;
    const onExternalAbort = () => controller.abort(externalSignal?.reason);
    if (externalSignal) {
      if (externalSignal.aborted) {
        throw externalSignal.reason ?? new DOMException('The operation was aborted.', 'AbortError');
      }
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
    const timer = timeoutMs > 0 ? setTimeout(() => controller.abort(new DOMException('Request timeout', 'TimeoutError')), timeoutMs) : null;
    try {
      return await fetch(input, { ...init, signal: controller.signal });
    } finally {
      if (timer) clearTimeout(timer);
      if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
    }
  };

  try {
    return await runAttempt();
  } catch (err: any) {
    if (init?.signal?.aborted) throw err;
    const isTransientFailure =
      err?.name === 'TypeError' ||
      err?.name === 'TimeoutError' ||
      (err?.name === 'AbortError' && !init?.signal?.aborted) ||
      (typeof navigator !== 'undefined' && !navigator.onLine);

    if (isTransientFailure && isSafeToRetry) {
      // Exactly ONE controlled retry after a 1.5-second recovery window
      await new Promise((resolve) => setTimeout(resolve, 1500));
      if (init?.signal?.aborted) throw new DOMException('The operation was aborted.', 'AbortError');
      return await runAttempt();
    }

    throw err;
  }
}

export default resilientFetch;

