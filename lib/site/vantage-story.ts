import { $, $$, prefersReducedMotion } from "@/lib/dom";

/** Slide 01: the Vantage story. Sketch, mark, the view between, pattern, touchpoints. */
export const VANTAGE_DURATION = 18500;

const CAPTIONS = [
  "Start with one angle.",
  "A blade and a wedge.",
  "Between them, the view.",
  "One angle, everywhere.",
  "Find your vantage.",
];

export function createVantageStory() {
  const stage = $("#vst");
  const caption = $("#vCap");
  const captionBar = stage.nextElementSibling as HTMLElement;
  const view = $(".v0", stage);
  const svg = $<SVGSVGElement>(".vs", stage);
  let timers: ReturnType<typeof setTimeout>[] = [];
  let animations: Animation[] = [];

  const beat = (b: number) => {
    stage.dataset.b = String(b);
    captionBar.dataset.b = String(b);
    caption.textContent = CAPTIONS[b];
  };

  const stop = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  // The gap between blade and wedge, measured in the photo's own pixels, then scaled around one point.
  const gap = (k: number, open = 1) => {
    const m = svg.getScreenCTM() ?? new DOMMatrix();
    const r = view.getBoundingClientRect();
    const [cx, cy] = [340, 235];
    const bottom = 138.5 + 303 * open;
    const points = [
      [239.4, 138.5],
      [451.5, 138.5],
      [451.5 - 90.9 * open, bottom],
      [239.4 + 106.1 * open, bottom],
    ];
    const px = points.map(([x, y]) => {
      const X = cx + (x - cx) * k;
      const Y = cy + (y - cy) * k;
      return `${(m.a * X + m.e - r.left).toFixed(1)}px ${(m.d * Y + m.f - r.top).toFixed(1)}px`;
    });
    return `polygon(${px.join(",")})`;
  };

  const start = (wait = 0) => {
    stop();
    animations.forEach((a) => a.cancel());
    animations = [];
    const cuts = $$(".cut", stage);
    const touchpoints = $$(".t", stage);
    const on = (selector: string) => $(selector, stage).classList.add("on");
    stage.classList.add("rst");
    stage.classList.remove("go", "blue");
    cuts.forEach((c) => c.classList.remove("on"));
    beat(0);
    if (prefersReducedMotion()) {
      beat(4);
      on(".last");
      return;
    }
    void stage.offsetWidth;
    stage.classList.remove("rst");
    const at = (ms: number, run: () => void) => timers.push(setTimeout(run, ms + wait));
    at(0, () => stage.classList.add("go"));
    at(3000, () => beat(1));
    at(4900, () => beat(2));
    at(5600, () =>
      animations.push(
        view.animate(
          [
            { clipPath: gap(1, 0), opacity: 1 },
            { clipPath: gap(1), opacity: 1 },
          ],
          { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" },
        ),
      ),
    );
    at(6700, () => {
      const zoom: KeyframeAnimationOptions = {
        duration: 1150,
        easing: "cubic-bezier(.75,0,.85,.35)",
        fill: "forwards",
      };
      animations.push(
        view.animate(
          [
            { clipPath: gap(1), opacity: 1 },
            { clipPath: gap(16), opacity: 1 },
          ],
          zoom,
        ),
        $(".zm", stage).animate([{ transform: "scale(1)" }, { transform: "scale(16)" }], zoom),
      );
    });
    at(8500, () => on(".v1"));
    at(9100, () => on(".v2"));
    at(9700, () => on(".v3"));
    at(10500, () => {
      beat(3);
      on(".vpat");
    });
    at(11700, () => stage.classList.add("blue"));
    touchpoints.forEach((t, k) =>
      at(12700 + k * 640, () => {
        t.classList.add("on");
        if (t.classList.contains("last")) beat(4);
      }),
    );
  };

  return { start, stop };
}
