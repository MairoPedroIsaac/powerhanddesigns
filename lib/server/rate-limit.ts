import "server-only";
import { createHmac } from "node:crypto";
import { db } from "./db";

const DAY = 24 * 60 * 60 * 1000;

/** Netlify sets the first header itself, so visitors cannot fake it there. */
export const clientIp = (headers: Headers) =>
  headers.get("x-nf-client-connection-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

/** Records an attempt and says whether it is within the limit. The address is stored only as a hash. */
export async function withinLimit(action: string, ip: string, limit: number, minutes: number) {
  const key = `${action}:${createHmac("sha256", process.env.SESSION_SECRET ?? "").update(ip).digest("hex")}`;
  await db().attempt.create({ data: { key } });
  const [count] = await Promise.all([
    db().attempt.count({ where: { key, createdAt: { gt: new Date(Date.now() - minutes * 60_000) } } }),
    db().attempt.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - DAY) } } }),
  ]);
  return count <= limit;
}
