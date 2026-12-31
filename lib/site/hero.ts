import { $, $$, prefersReducedMotion } from "@/lib/dom";
import { createVantageStory, VANTAGE_DURATION } from "./vantage-story";

const SLIDE_DURATION = 6500;

type Transition = {
  prev: HTMLElement;
  next: HTMLElement;
  animations: Animation[];
  end: ReturnType<typeof setTimeout>;
  late?: ReturnType<typeof setTimeout>;
};

export function createHero() {
  const reduce = prefersReducedMotion();
  const hero = $("#top");
  const scenes = $$(".scene");
  const tabs = $$(".tab");
  const cut = $("#cutx");
  const story = createVantageStory();
  let idx = -1;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let busy: Transition | null = null;
  let hidden = false;

  const finish = () => {
    if (!busy) return;
    const { prev, next, animations, end, late } = busy;
    clearTimeout(end);
    clearTimeout(late);
    busy = null;
    animations.forEach((a) => a.cancel());
    cut.classList.remove("on");
    document.body.dataset.scene = String(idx + 1);
    next.classList.add("live");
    prev.classList.remove("cur", "live");
    next.classList.remove("prep");
    next.classList.add("cur");
  };

  const schedule = (wait = 0) => {
    clearTimeout(timer);
    if (idx === 0 && !hidden) story.start(wait);
    else story.stop();
    if (idx < 0) return;
    const duration = (idx === 0 ? VANTAGE_DURATION : SLIDE_DURATION) + wait;
    const tab = tabs[idx];
    tab.classList.remove("run");
    tab.style.setProperty("--dur", `${duration}ms`);
    if (hidden) return;
    requestAnimationFrame(() => requestAnimationFrame(() => tab.classList.add("run")));
    timer = setTimeout(() => go(idx + 1), duration);
  };

  const go = (target: number) => {
    const i = (target + scenes.length) % scenes.length;
    if (i === idx) {
      schedule();
      return;
    }
    finish();
    const prev: HTMLElement | undefined = scenes[idx];
    const next = scenes[i];
    idx = i;
    tabs.forEach((t, k) => {
      t.classList.toggle("active", k === i);
      t.classList.remove("run");
      t.setAttribute("aria-selected", String(k === i));
    });
    if (!prev) {
      document.body.dataset.scene = String(i + 1);
      next.classList.add("cur");
      requestAnimationFrame(() => next.classList.add("live"));
      schedule();
      return;
    }

    // The cut is the logo: three bars, all the same, then the one that is chosen. The next slide opens out of it.
    const animations: Animation[] = [];
    next.classList.add("prep");
    if (reduce) {
      busy = { prev, next, animations, end: setTimeout(finish, 10) };
      schedule();
      return;
    }
    cut.dataset.on = prev === scenes[2] ? "amber" : prev === scenes[0] ? "light" : "dark";
    cut.classList.add("on");
    const bars = [...cut.children].slice(0, -1);
    const tile = cut.lastElementChild!;
    const H = hero.getBoundingClientRect();
    const r = tile.getBoundingClientRect();
    bars.forEach((bar, k) =>
      animations.push(
        bar.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }], {
          duration: 170,
          delay: k * 110,
          easing: "cubic-bezier(.2,.8,.2,1)",
          fill: "both",
        }),
      ),
    );
    animations.push(
      tile.animate(
        [
          { transform: "scale(.04)", opacity: 0 },
          { opacity: 1, offset: 0.08 },
          { transform: "scale(1)", opacity: 1 },
        ],
        { duration: 330, delay: 380, easing: "cubic-bezier(.3,1.45,.5,1)", fill: "both" },
      ),
    );
    const box = [r.top - H.top, H.right - r.right, H.bottom - r.bottom, r.left - H.left].map((v) =>
      v.toFixed(1),
    );
    const radius = (r.width * 0.45).toFixed(1);
    const low = (r.bottom - H.top).toFixed(1);
    const shape = (top: string, q: string | number) =>
      `inset(${top}px ${box[1]}px ${box[2]}px ${box[3]}px round 0 ${q}px 0 0)`;
    animations.push(
      next.animate(
        [
          { clipPath: shape(low, 0), offset: 0, easing: "cubic-bezier(.3,.7,.2,1)" },
          { clipPath: shape(box[0], radius), offset: 0.36, easing: "cubic-bezier(.75,0,.15,1)" },
          { clipPath: "inset(0px 0px 0px 0px round 0 0px 0 0)", offset: 1 },
        ],
        { duration: 1050, delay: 800, fill: "both" },
      ),
    );
    busy = {
      prev,
      next,
      animations,
      late: setTimeout(() => {
        next.classList.add("live");
        document.body.dataset.scene = String(i + 1);
      }, 1380),
      end: setTimeout(finish, 1870),
    };
    schedule(1100);
  };

  tabs.forEach((t, k) => t.addEventListener("click", () => go(k)));
  document.addEventListener("visibilitychange", () => {
    hidden = document.hidden;
    if (hidden) {
      clearTimeout(timer);
      story.stop();
    } else schedule();
  });
  addEventListener("keydown", (e) => {
    if (
      scrollY > innerHeight * 0.5 ||
      document.body.classList.contains("menu-open") ||
      (e.target instanceof Element && e.target.closest("input,select"))
    )
      return;
    if (e.key === "ArrowRight") go(idx + 1);
    if (e.key === "ArrowLeft") go(idx - 1);
  });

  let swipeStart: number | null = null;
  hero.addEventListener("touchstart", (e) => (swipeStart = e.touches[0].clientX), { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (swipeStart === null) return;
    const dx = e.changedTouches[0].clientX - swipeStart;
    swipeStart = null;
    if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
  });

  return { start: () => go(0) };
}
