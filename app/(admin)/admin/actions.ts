"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/server/db";
import { clientIp, withinLimit } from "@/lib/server/rate-limit";
import { adminIsConfigured, endSession, passwordMatches, requireAdmin, startSession } from "@/lib/server/session";

export async function signIn(_previous: string, form: FormData): Promise<string> {
  if (!adminIsConfigured()) return "Admin sign-in is not set up yet. See the README.";
  let allowed: boolean;
  try {
    allowed = await withinLimit("login", clientIp(await headers()), 8, 15);
  } catch (error) {
    console.error("Could not check sign-in attempts", error);
    return "The database is not reachable. Try again shortly.";
  }
  if (!allowed) return "Too many attempts. Wait 15 minutes.";
  if (!passwordMatches(String(form.get("password") ?? ""))) return "That password is not right.";
  await startSession();
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

const change = z.object({ id: z.string().min(1).max(60), status: z.enum(["NEW", "CONTACTED", "DONE"]) });

export async function setStatus(form: FormData) {
  await requireAdmin();
  const { id, status } = change.parse({ id: form.get("id"), status: form.get("status") });
  await db().enquiry.update({ where: { id }, data: { status } });
  revalidatePath("/admin");
}
