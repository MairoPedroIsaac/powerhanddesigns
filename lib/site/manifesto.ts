import { $, $$ } from "@/lib/dom";

/** Words light up as you scroll. */
export function initManifesto() {
  const text = $("#manifesto");
  const split = (node: Node) =>
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (n.textContent ?? "").split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) {
            frag.append(w);
            return;
          }
          const span = document.createElement("span");
          span.className = "w";
          span.textContent = w;
          frag.append(span);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === Node.ELEMENT_NODE) split(n);
    });
  split(text);
  const words = $$(".w", text);

  const paint = () => {
    const r = text.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
    const lit = Math.round(p * words.length);
    words.forEach((w, k) => w.classList.toggle("on", k < lit));
  };
  addEventListener("scroll", () => requestAnimationFrame(paint), { passive: true });
  addEventListener("resize", paint);
  paint();
}

/** The bust: broken by default, repaired on hover, focus or tap. */
export function initBust() {
  const bust = $("#manFig");
  const fix = () => bust.classList.add("fixed");
  const unfix = () => bust.classList.remove("fixed");
  // Any mouse or pen fixes it on hover, whatever the device reports; only touch uses taps.
  let lastPointer = "mouse";
  bust.addEventListener("pointerenter", (e) => {
    lastPointer = e.pointerType;
    if (e.pointerType !== "touch") fix();
  });
  bust.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "touch") unfix();
  });
  bust.addEventListener("mouseenter", () => {
    if (lastPointer !== "touch") fix();
  });
  bust.addEventListener("mouseleave", () => {
    if (lastPointer !== "touch") unfix();
  });
  bust.addEventListener("pointerdown", (e) => {
    lastPointer = e.pointerType;
  });
  bust.addEventListener("click", () => {
    if (lastPointer === "touch") bust.classList.toggle("fixed");
  });
  bust.addEventListener("focus", () => {
    if (bust.matches(":focus-visible")) fix();
  });
  bust.addEventListener("blur", unfix);
  bust.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      bust.classList.toggle("fixed");
    }
  });
}
