import { $, prefersReducedMotion } from "@/lib/dom";

export function initPreloader(onDone: () => void) {
  const loader = $("#loader");
  const count = $("#count");
  const start = performance.now();
  const length = prefersReducedMotion() ? 1 : 1100;
  const tick = (now: number) => {
    const p = Math.max(0, Math.min(1, (now - start) / length));
    count.textContent = String(Math.round(p * 100));
    if (p < 1) {
      requestAnimationFrame(tick);
      return;
    }
    loader.classList.add("done");
    document.body.classList.remove("loading");
    setTimeout(onDone, 350);
  };
  requestAnimationFrame(tick);
}
