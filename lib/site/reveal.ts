import { $, $$ } from "@/lib/dom";

export function initReveal() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
    { threshold: 0.15 },
  );
  $$(".reveal").forEach((el) => io.observe(el));
}

/** The impact numbers roll in every time they come into view. */
export function initImpactNumbers() {
  const section = $("#impact");
  new IntersectionObserver(([e]) => section.classList.toggle("go", e.isIntersecting), {
    threshold: 0.35,
  }).observe(section);
}
