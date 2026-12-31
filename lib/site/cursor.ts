import { $, $$ } from "@/lib/dom";

export function initCursor() {
  if (!matchMedia("(pointer:fine)").matches) return;
  const dot = $("#curDot");
  const ring = $("#curRing");
  let mx = -100;
  let my = -100;
  let rx = -100;
  let ry = -100;
  addEventListener(
    "mousemove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      document.body.classList.add("has-cursor");
    },
    { passive: true },
  );
  document.addEventListener("mouseleave", () => document.body.classList.remove("has-cursor"));
  const loop = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener("mouseover", (e) =>
    ring.classList.toggle("big", !!(e.target as Element).closest("a,button,select,input")),
  );
}

/** The picture that follows the mouse over the service rows. */
export function initFloatingPreview() {
  const float = $("#float");
  const floatImg = $<HTMLImageElement>("img", float);
  let fx = 0;
  let fy = 0;
  let tx = 0;
  let ty = 0;
  $$(".row").forEach((row) => {
    const img = $<HTMLImageElement>(".ri", row);
    row.addEventListener("mouseenter", () => {
      floatImg.src = img.currentSrc || img.src;
      float.classList.add("show");
    });
    row.addEventListener("mouseleave", () => float.classList.remove("show"));
  });
  addEventListener(
    "mousemove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
    },
    { passive: true },
  );
  const loop = () => {
    fx += (tx - fx) * 0.12;
    fy += (ty - fy) * 0.12;
    float.style.left = `${fx}px`;
    float.style.top = `${fy}px`;
    requestAnimationFrame(loop);
  };
  loop();
}
