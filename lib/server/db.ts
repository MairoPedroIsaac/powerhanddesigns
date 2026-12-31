import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

const store = globalThis as unknown as { prisma?: PrismaClient };

/** Connects on first use, so the site can build without a database. */
export function db(): PrismaClient {
  if (store.prisma) return store.prisma;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  store.prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString, max: 3 }) });
  return store.prisma;
}
