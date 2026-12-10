/**
 * Runs `task` once the page has loaded and the browser is idle (or after
 * `timeout` ms at the latest), so decorative work never competes with the
 * first paint or the first tap. Returns a function that cancels it.
 */
export function whenIdle(task: () => void, timeout = 1500): () => void {
  let idleId = 0;
  let timerId = 0;
  let cancelled = false;

  const schedule = () => {
    if (cancelled) return;
    // Safari has no requestIdleCallback: a short timer after load does the same job there.
    if (typeof window.requestIdleCallback === "function") idleId = window.requestIdleCallback(task, { timeout });
    else timerId = setTimeout(task, 1) as unknown as number;
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
    if (idleId) window.cancelIdleCallback(idleId);
    if (timerId) clearTimeout(timerId);
  };
}
