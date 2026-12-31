import { $, $$, prefersReducedMotion } from "@/lib/dom";

/** Portfolio card deck. */
export function createDeck(openCase: (id: string) => void) {
  const reduce = prefersReducedMotion();
  const deck = $("#deck");
  const cards = $$(".fcard");
  const meta = $(".f-meta");
  const list = $("#fList");
  const section = $("#work");
  const backgrounds = [$<HTMLImageElement>("#fBgA"), $<HTMLImageElement>("#fBgB")];
  let order = cards.map((_, k) => k);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let visible = false;

  const pause = () => clearTimeout(timer);
  const autoFlip = () => {
    pause();
    if (visible && !reduce) timer = setTimeout(() => flip(1), 4500);
  };

  const paint = () => {
    [...list.children].forEach((child, k) => {
      const b = child as HTMLElement;
      const on = k === order[0];
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
      if (on && list.scrollWidth > list.clientWidth)
        list.scrollTo({ left: b.offsetLeft - list.offsetLeft - 20, behavior: "smooth" });
    });
    order.forEach((c, pos) => (cards[c].dataset.pos = String(pos)));
    const { title = "", div = "", line = "", bg = "", fg = "", acc = "", case: id } = cards[order[0]].dataset;
    $("#fNum").textContent = String(order[0] + 1).padStart(2, "0");
    $("#fDiv").textContent = div;
    $("#fTitle").textContent = title;
    $("#fLine").textContent = line;
    section.style.setProperty("--fbg", bg);
    section.style.setProperty("--ffg", fg);
    section.style.setProperty("--facc", acc);
    $("#fCaseName").textContent = title.replace(/^The /, "");

    const current = backgrounds.find((i) => i.classList.contains("on"));
    const next = backgrounds.find((i) => i !== current)!;
    const source = document.querySelector<HTMLImageElement>(`.f-src[data-for="${id}"]`);
    const src = source && (source.currentSrc || source.src);
    if (src && (!current || current.src !== src)) {
      next.src = src;
      next.classList.add("on");
      current?.classList.remove("on");
    }

    meta.classList.remove("swap");
    void meta.offsetWidth;
    meta.classList.add("swap");
  };

  const sendTopToBack = () => {
    order.push(order.shift()!);
    paint();
  };

  const flip = (dir: 1 | -1) => {
    if (dir > 0) {
      const top = cards[order[0]];
      top.classList.add("out", "l");
      setTimeout(() => {
        top.classList.remove("out", "l");
        sendTopToBack();
      }, 380);
    } else {
      order.unshift(order.pop()!);
      const card = cards[order[0]];
      card.classList.add("out", "r", "dragging");
      card.dataset.pos = "0";
      void card.offsetWidth;
      card.classList.remove("dragging");
      requestAnimationFrame(() => {
        card.classList.remove("out", "r");
        paint();
      });
    }
    autoFlip();
  };

  $("#fTot").textContent = String(cards.length).padStart(2, "0");
  cards.forEach((card, k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = card.dataset.title ?? "";
    b.addEventListener("click", () => {
      const at = order.indexOf(k);
      if (at) {
        order = order.slice(at).concat(order.slice(0, at));
        paint();
      }
      autoFlip();
    });
    list.append(b);
  });

  $("#fNext").addEventListener("click", () => flip(1));
  $("#fPrev").addEventListener("click", () => flip(-1));
  $("#fCase").addEventListener("click", () => openCase(cards[order[0]].dataset.case!));

  let startX = 0;
  let dragged: HTMLElement | null = null;
  deck.addEventListener("pointerdown", (e) => {
    const top = cards[order[0]];
    if (!top.contains(e.target as Node)) return;
    dragged = top;
    startX = e.clientX;
    top.classList.add("dragging");
    deck.setPointerCapture(e.pointerId);
    pause();
  });
  deck.addEventListener("pointermove", (e) => {
    if (!dragged) return;
    const dx = e.clientX - startX;
    dragged.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
  });
  const drop = (e: PointerEvent) => {
    if (!dragged) return;
    const dx = e.clientX - startX;
    const card = dragged;
    dragged = null;
    card.classList.remove("dragging");
    card.style.transform = "";
    if (Math.abs(dx) > 90) {
      card.classList.add("out", dx < 0 ? "l" : "r");
      setTimeout(() => {
        card.classList.remove("out", "l", "r");
        sendTopToBack();
      }, 380);
      autoFlip();
    } else if (Math.abs(dx) < 6 && e.type === "pointerup") openCase(card.dataset.case!);
    else autoFlip();
  };
  deck.addEventListener("pointerup", drop);
  deck.addEventListener("pointercancel", drop);

  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      if (visible) autoFlip();
      else pause();
    },
    { threshold: 0.35 },
  ).observe(deck);

  // Fetch the background pictures shortly before the deck is reached, so each one is ready when its card is on top.
  new IntersectionObserver(
    ([e], io) => {
      if (!e.isIntersecting) return;
      $$<HTMLImageElement>(".f-src").forEach((i) => (i.loading = "eager"));
      io.disconnect();
    },
    { rootMargin: "1200px 0px" },
  ).observe(section);
  paint();

  return { pause, resume: () => visible && autoFlip() };
}
