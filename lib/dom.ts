/** The behaviours only run on pages that contain the elements they ask for. */
export const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T => {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
};

export const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] => [
  ...root.querySelectorAll<T>(selector),
];

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const CONTACT_EMAIL = "info@powerhanddesigns.com";

export const mailto = (subject: string, body: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

export const emailLink = (label: string, href: string) => {
  const a = document.createElement("a");
  a.textContent = label;
  a.href = href;
  return a;
};
