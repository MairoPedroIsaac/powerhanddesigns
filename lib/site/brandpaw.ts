import { $, prefersReducedMotion } from "@/lib/dom";

/** e.g. "https://brandpaw.app". Empty sends people to the contact form. */
const BRANDPAW_URL: string = "";
const SCORE = 120;
const SCORE_MAX = 150;
const RING = 2 * Math.PI * 22;
const SEEN_KEY = "bp-closed";

/** BrandPaw pop-up: once per visit, after the visitor has read a little. */
export function initBrandPaw() {
  const popup = $("#bp");
  const link = $<HTMLAnchorElement>("#bpGo");
  const arc = $<SVGCircleElement>("#bpArc");
  const num = $("#bpNum");
  if (BRANDPAW_URL) {
    link.href = BRANDPAW_URL;
    link.target = "_blank";
    link.rel = "noopener";
  }
  let seen = false;
  try {
    seen = sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {}

  // The eco score: the ring fills and the number counts up to an example score of 120 (out of 150).
  const count = () => {
    arc.style.transition = "none";
    arc.style.strokeDashoffset = String(RING);
    arc.getBoundingClientRect();
    arc.style.transition = "";
    arc.style.strokeDashoffset = String(RING * (1 - SCORE / SCORE_MAX));
    if (prefersReducedMotion()) {
      num.textContent = String(SCORE);
      return;
    }
    const start = performance.now();
    const step = (t: number) => {
      const k = Math.max(0, Math.min(1, (t - start) / 2200));
      num.textContent = String(Math.round(SCORE * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const show = () => {
    if (seen || popup.classList.contains("show")) return;
    popup.classList.add("show");
    popup.setAttribute("aria-hidden", "false");
    setTimeout(count, 650);
  };
  const conceal = () => {
    popup.classList.remove("show");
    popup.setAttribute("aria-hidden", "true");
  };
  const dismiss = () => {
    conceal();
    seen = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  };

  $(".bp-score", popup).addEventListener("mouseenter", count);
  $("#bpX").addEventListener("click", dismiss);
  link.addEventListener("click", () => {
    if (!BRANDPAW_URL) dismiss();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.classList.contains("show") && !document.querySelector(".cv.open")) dismiss();
  });
  if (seen) return;
  // Only over the numbers strip: never over the hero, the work, the faces or the form.
  new IntersectionObserver(
    ([e]) => {
      if (seen) return;
      if (e.isIntersecting) show();
      else conceal();
    },
    { rootMargin: "-50% 0px -49% 0px" },
  ).observe($(".nums"));
}
