import { $ } from "@/lib/dom";
import { initBrandPaw } from "./brandpaw";
import { createCaseViewer } from "./case-viewer";
import { initContactForm } from "./contact-form";
import { initCursor, initFloatingPreview } from "./cursor";
import { createDeck } from "./deck";
import { createHero } from "./hero";
import { initBust, initManifesto } from "./manifesto";
import { initNav, initWhereAmI } from "./nav";
import { initPreloader } from "./preloader";
import { initProductFilm } from "./product-film";
import { initImpactNumbers, initReveal } from "./reveal";

export function initSite() {
  $("#yr").textContent = String(new Date().getFullYear());
  initProductFilm();
  const hero = createHero();
  initPreloader(hero.start);
  initCursor();
  initNav();
  initManifesto();
  initBust();
  initBrandPaw();
  initImpactNumbers();
  const deck = createDeck((id) => viewer.open(id));
  const viewer = createCaseViewer({ onOpen: deck.pause, onClose: deck.resume });
  initWhereAmI();
  viewer.route();
  initFloatingPreview();
  initReveal();
  initContactForm();
}
