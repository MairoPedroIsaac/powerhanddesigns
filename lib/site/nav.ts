import { $, $$ } from "@/lib/dom";

export function initNav() {
  const nav = $("#nav");
  const burger = $("#burger");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > innerHeight * 0.85);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenu = (open: boolean) => {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    $("span", burger).textContent = open ? "Close" : "Menu";
  };
  burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$("#menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

/** Marks the section being read in the top navigation. */
export function initWhereAmI() {
  const links = $$("#navLinks a");
  const sections: [section: string, href: string][] = [
    ["#divisions", "#divisions"],
    ["#work", "#work"],
    ["#collective", "/collective"],
  ];
  sections.forEach(([section, href]) => {
    const link = links.find((l) => l.getAttribute("href") === href);
    new IntersectionObserver(([e]) => link?.classList.toggle("on", e.isIntersecting), {
      rootMargin: "-49% 0px -49% 0px",
    }).observe($(section));
  });
}
