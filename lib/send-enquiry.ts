import type { EnquiryInput } from "@/lib/enquiry";

/** Saves a form entry. Throws if it was not stored, so the page can offer email instead. */
export async function sendEnquiry(entry: EnquiryInput): Promise<void> {
  const res = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
  if (!res.ok) throw new Error(`Enquiry not saved (${res.status})`);
}
