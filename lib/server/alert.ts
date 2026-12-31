import "server-only";
import { KIND_LABELS, type EnquiryData } from "@/lib/enquiry";

/** Emails the team about a new entry through Resend. Does nothing until RESEND_API_KEY is set. */
export async function sendAlert(entry: EnquiryData) {
  const { RESEND_API_KEY, ALERT_FROM, ALERT_TO } = process.env;
  if (!RESEND_API_KEY || !ALERT_FROM || !ALERT_TO) return;
  const rows: [string, string | undefined][] = [
    ["Name", entry.name],
    ["Email", entry.email],
    ["Business", "company" in entry ? entry.company : undefined],
    ["Topic", "topic" in entry ? entry.topic : undefined],
    ["Makes", "makes" in entry ? entry.makes : undefined],
    ["Work", "workLink" in entry ? entry.workLink : undefined],
    ["Message", "message" in entry ? entry.message : undefined],
  ];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ALERT_FROM,
      to: [ALERT_TO],
      reply_to: entry.email,
      subject: `${KIND_LABELS[entry.kind]} from ${entry.name}`.replace(/\s+/g, " "),
      text: rows
        .filter(([, value]) => value)
        .map(([label, value]) => `${label}: ${value}`)
        .join("\n"),
    }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
}
