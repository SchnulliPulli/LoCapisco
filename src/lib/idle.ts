/** Wartet auf einen ruhigen Moment des Browsers (Safari kennt requestIdleCallback nicht) */
export const idle = (timeout = 3000): Promise<void> => new Promise((res) => {
  const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o: { timeout: number }) => void }).requestIdleCallback;
  if (ric) ric(() => res(), { timeout }); else window.setTimeout(res, 200);
});
