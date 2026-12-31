import { $, $$, emailLink, isEmail, mailto, prefersReducedMotion } from "@/lib/dom";
import type { EnquiryInput } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/send-enquiry";

function initHeader() {
  const onScroll = () => $("#hd").classList.toggle("on", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/** The bars grow when they come into view. */
function initSteps() {
  const steps = $("#steps");
  steps.classList.add("wait");
  new IntersectionObserver(
    ([e], io) => {
      if (!e.isIntersecting) return;
      steps.classList.remove("wait");
      io.disconnect();
    },
    { threshold: 0.25 },
  ).observe(steps);
}

/** The moments loop: a second copy, hidden from screen readers. */
function initMoments() {
  const track = $(".flow-track");
  ([...track.children] as HTMLElement[]).forEach((item) => {
    const copy = item.cloneNode(true) as HTMLElement;
    copy.setAttribute("aria-hidden", "true");
    if (copy instanceof HTMLAnchorElement) copy.tabIndex = -1;
    const [, start, span] = copy.style.gridColumn.match(/(\d+)\s*\/\s*span\s*(\d+)/)!;
    copy.style.gridColumn = `${+start + 12} / span ${span}`;
    track.append(copy);
  });
  track.classList.add("go");
}

function initApply() {
  const section = $("#apply");
  const form = $<HTMLFormElement>("#form");
  const msg = $("#msg");
  const button = $<HTMLButtonElement>("button", form);
  const input = (id: string) => $<HTMLInputElement | HTMLTextAreaElement>(id);
  const value = (id: string) => input(id).value.trim();

  const show = (who: string | undefined) => {
    const brief = who === "brief";
    section.classList.toggle("brief", brief);
    section.classList.toggle("creative", !brief);
    $<HTMLInputElement>(`[name=as][value=${brief ? "brief" : "creative"}]`).checked = true;
    msg.textContent = "";
  };
  $$<HTMLInputElement>("[name=as]").forEach((r) => r.addEventListener("change", () => show(r.value)));
  document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest<HTMLElement>("[data-as]");
    if (link) show(link.dataset.as);
  });
  $$(".fld input").forEach((i) =>
    i.addEventListener("input", () => i.parentElement?.classList.remove("bad")),
  );

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const brief = section.classList.contains("brief");
    const name = value("#fname");
    const email = value("#femail");
    const checks: [id: string, bad: boolean][] = [
      ["#fname", !name],
      ["#femail", !isEmail(email)],
    ];
    checks.forEach(([id, bad]) => input(id).parentElement?.classList.toggle("bad", bad));
    const firstBad = checks.find(([, bad]) => bad);
    if (firstBad) {
      input(firstBad[0]).focus();
      return;
    }
    if ($<HTMLInputElement>("#fbot").checked) return;

    const entry: EnquiryInput = brief
      ? { kind: "BRIEF", name, email, company: value("#fco"), message: value("#fneed") }
      : { kind: "APPLICATION", name, email, makes: value("#fmake"), workLink: value("#flink") };
    button.disabled = true;
    msg.textContent = "Sending…";
    try {
      await sendEnquiry(entry);
      form.reset();
      show(brief ? "brief" : "creative");
      msg.textContent = `Sent. Thank you, ${name.split(" ")[0]}. We'll reply by email.`;
    } catch {
      const subject = brief
        ? `Collective: a brief from ${value("#fco") || name}`
        : `Collective: application from ${name}`;
      const rows = brief
        ? [["Name", name], ["Business", value("#fco")], ["Email", email], ["Needs", value("#fneed")]]
        : [["Name", name], ["Email", email], ["Makes", value("#fmake")], ["Work", value("#flink")]];
      const text = rows
        .filter(([, v]) => v)
        .map((r) => r.join(": "))
        .join("\n");
      msg.replaceChildren(
        "That didn't send. Try again, or ",
        emailLink("email us instead", mailto(subject, text)),
        ".",
      );
    } finally {
      button.disabled = false;
    }
  });
}

export function initCollective() {
  initHeader();
  if (!prefersReducedMotion()) {
    initSteps();
    initMoments();
  }
  initApply();
}
