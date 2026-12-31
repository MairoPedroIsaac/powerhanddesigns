import { $, $$, emailLink, isEmail, mailto } from "@/lib/dom";
import { sendEnquiry } from "@/lib/send-enquiry";

/** The fill-in-the-blanks contact form. */
export function initContactForm() {
  const form = $<HTMLFormElement>("#form");
  const button = $<HTMLButtonElement>(".send", form);
  const msg = $("#formMsg");
  const blanks = $$<HTMLInputElement>(".madlib input:not(.hp)");
  const value = (id: string) => $<HTMLInputElement | HTMLSelectElement>(id).value.trim();

  // Each blank is as wide as what is written in it.
  const fit = (el: HTMLInputElement) => {
    el.style.width = `${Math.max(5, (el.value || el.placeholder).length + 1)}ch`;
  };
  blanks.forEach((i) => {
    fit(i);
    i.addEventListener("input", () => fit(i));
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = value("#fname");
    const company = value("#fco");
    const email = value("#femail");
    const topic = value("#ftopic");
    const note = value("#fnote");
    msg.classList.remove("err");
    if (!name || !isEmail(email)) {
      msg.classList.add("err");
      msg.textContent = "→ Add your name and a valid email.";
      return;
    }
    if ($<HTMLInputElement>("#fbot").checked) return; // bot
    button.disabled = true;
    msg.textContent = "→ Sending…";
    try {
      await sendEnquiry({ kind: "CONTACT", name, email, company, topic, message: note });
      msg.textContent = `→ Sent. Thanks, ${name.split(" ")[0]}. We'll be in touch about ${topic}.`;
      form.reset();
      blanks.forEach(fit);
    } catch {
      const text =
        `Hi Powerhand, I'm ${name}${company ? ` from ${company}` : ""}. I'd like to talk about ${topic}. Reach me at ${email}.` +
        (note ? `\n\nP.S. ${note}` : "");
      msg.classList.add("err");
      msg.replaceChildren(
        "→ That didn't go through. Try again, or ",
        emailLink("email us directly", mailto(`Website enquiry: ${topic}`, text)),
        ".",
      );
    } finally {
      button.disabled = false;
    }
  });
}
