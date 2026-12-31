import { $, $$, prefersReducedMotion } from "@/lib/dom";

const NEXT_ARROW =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';

const findCase = (id: string) =>
  $$(".case-store .case").find((article) => article.dataset.case === id);

/** Service pages and case studies: they open over the page. */
export function createCaseViewer({ onOpen, onClose }: { onOpen: () => void; onClose: () => void }) {
  const viewer = $("#cv");
  const body = $("#cvBody");
  let openedFrom: HTMLElement | null = null;
  let hasHistory = false;

  const nextButton = (article: HTMLElement) => {
    // Every inner page leads to the next one of its kind.
    const isService = article.classList.contains("svc");
    const kin = $$(".case-store .case").filter((c) => c.classList.contains("svc") === isService);
    const next = kin[(kin.indexOf(article) + 1) % kin.length];
    const heading = $("h2", next).cloneNode(true) as HTMLElement;
    $$(".serif", heading).forEach((e) => e.remove());
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cv-next";
    button.innerHTML = `<div><span>Next</span><b></b></div>${NEXT_ARROW}`;
    $("b", button).textContent = (heading.textContent ?? "").trim();
    button.addEventListener("click", () => {
      const keep = openedFrom;
      open(next.dataset.case!);
      openedFrom = keep;
    });
    return button;
  };

  const open = (id: string) => {
    const article = findCase(id);
    if (!article) return;
    onOpen();
    openedFrom = document.activeElement as HTMLElement | null;
    const copy = article.cloneNode(true) as HTMLElement;
    $$<HTMLVideoElement>("video", copy).forEach((v) => (v.muted = true));
    body.replaceChildren(copy);
    $("h2", body).id = "cvTitle";
    viewer.style.setProperty("--cbg", article.dataset.bg!);
    viewer.style.setProperty("--cfg", article.dataset.fg!);
    viewer.style.setProperty("--cacc", article.dataset.acc!);
    viewer.scrollTop = 0;
    viewer.classList.add("open");
    viewer.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => $("#cvX").focus({ preventScroll: true }), 300);
    body.append(nextButton(article));
    // The phone's Back button closes the page instead of leaving the site.
    if (!hasHistory) {
      history.pushState({ cv: 1 }, "");
      hasHistory = true;
    }
  };

  const close = () => {
    if (!viewer.classList.contains("open")) return;
    if (hasHistory) {
      hasHistory = false;
      history.replaceState(null, "");
    }
    viewer.classList.remove("open");
    viewer.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    openedFrom?.focus({ preventScroll: true });
    onClose();
  };

  addEventListener("popstate", () => {
    if (!hasHistory) return;
    hasHistory = false;
    close();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
  $("#cvX").addEventListener("click", close);

  // Links that open an inner page.
  $$("[data-go]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      open(a.dataset.go!);
    }),
  );
  $$(".row[data-open]").forEach((row) => {
    row.addEventListener("click", () => open(row.dataset.open!));
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(row.dataset.open!);
      }
    });
  });
  $$(".row[data-page]").forEach((row) => {
    const visit = () => location.assign(row.dataset.page!);
    row.addEventListener("click", visit);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter") visit();
    });
  });

  // Links inside an inner page close it, then scroll. Packages also fill in the contact form.
  body.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    const href = a.getAttribute("href")!;
    const topic = body.querySelector<HTMLElement>(".case")?.dataset.topic;
    if (topic && href === "#contact") {
      $<HTMLSelectElement>("#ftopic").value = topic;
      if (a.dataset.pick) {
        const note = $<HTMLInputElement>("#fnote");
        note.value = `I like the ${a.dataset.pick} package`;
        note.dispatchEvent(new Event("input"));
      }
    }
    openedFrom = null;
    close();
    const target = document.querySelector(href);
    if (target)
      setTimeout(
        () => target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" }),
        60,
      );
  });

  // The product film plays only while its page is open.
  new MutationObserver(() => {
    const video = body.querySelector("video");
    if (!video) return;
    if (!viewer.classList.contains("open")) {
      video.pause();
    } else if (prefersReducedMotion()) {
      video.removeAttribute("autoplay");
      video.controls = true;
      video.pause();
    } else
      video.play().catch(() => {
        video.controls = true;
      });
  }).observe(viewer, { attributes: true, attributeFilter: ["class"] });

  // Direct links: /#supellex, /#svc-brand and so on.
  const route = () => {
    const id = location.hash.slice(1);
    if (findCase(id)) open(id);
  };
  addEventListener("hashchange", route);

  return { open, route };
}
