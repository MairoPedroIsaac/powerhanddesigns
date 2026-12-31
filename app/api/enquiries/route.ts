import { enquirySchema } from "@/lib/enquiry";
import { sendAlert } from "@/lib/server/alert";
import { db } from "@/lib/server/db";
import { clientIp, withinLimit } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  const parsed = enquirySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid form" }, { status: 400 });

  try {
    if (!(await withinLimit("form", clientIp(request.headers), 5, 10)))
      return Response.json({ error: "Too many messages" }, { status: 429 });
    await db().enquiry.create({ data: parsed.data });
  } catch (error) {
    console.error("Could not save an enquiry", error);
    return Response.json({ error: "Not saved" }, { status: 500 });
  }

  // The entry is already safe in the database, so a failed alert must not look like a failed form.
  await sendAlert(parsed.data).catch((error) => console.error("Could not send the alert email", error));
  return Response.json({ ok: true }, { status: 201 });
}
