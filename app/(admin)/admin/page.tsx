import Link from "next/link";
import { StudioLogo } from "@/components/icons";
import { KIND_LABELS, STATUS_LABELS } from "@/lib/enquiry";
import type { Prisma } from "@/lib/generated/prisma/client";
import { db } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/session";
import { setStatus, signOut } from "./actions";

const PAGE_SIZE = 30;
const time = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Kigali",
});

type Status = keyof typeof STATUS_LABELS;
type Kind = keyof typeof KIND_LABELS;
const statuses = Object.keys(STATUS_LABELS) as Status[];
const kinds = Object.keys(KIND_LABELS) as Kind[];
const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const params = await searchParams;
  const q = one(params.q).trim().slice(0, 100);
  const status = statuses.find((s) => s === one(params.status));
  const kind = kinds.find((k) => k === one(params.kind));
  const page = Math.min(10_000, Math.max(1, Math.floor(Number(one(params.page))) || 1));

  const contains = { contains: q, mode: "insensitive" } as const;
  const matching: Prisma.EnquiryWhereInput = {
    kind,
    ...(q && {
      OR: [
        { name: contains },
        { email: contains },
        { company: contains },
        { topic: contains },
        { makes: contains },
        { message: contains },
      ],
    }),
  };
  const [entries, groups] = await Promise.all([
    db().enquiry.findMany({
      where: { ...matching, status },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db().enquiry.groupBy({ by: ["status"], where: matching, _count: true }),
  ]);
  const count = (s: Status) => groups.find((g) => g.status === s)?._count ?? 0;
  const all = statuses.reduce((sum, s) => sum + count(s), 0);
  const shown = status ? count(status) : all;

  const href = (next: { status?: Status; page?: number }) => {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (kind) query.set("kind", kind);
    if (next.status) query.set("status", next.status);
    if (next.page && next.page > 1) query.set("page", String(next.page));
    return `/admin${query.size ? `?${query}` : ""}`;
  };

  return (
    <>
      <header className="bar">
        <StudioLogo />
        <form action={signOut}>
          <button className="plain">Sign out</button>
        </form>
      </header>
      <main className="entries">
        <h1>Form entries</h1>
        <div className="tools">
          <nav aria-label="Status">
            <Link href={href({})} aria-current={!status ? "page" : undefined}>
              All <b>{all}</b>
            </Link>
            {statuses.map((s) => (
              <Link key={s} href={href({ status: s })} aria-current={status === s ? "page" : undefined}>
                {STATUS_LABELS[s]} <b>{count(s)}</b>
              </Link>
            ))}
          </nav>
          <form className="search" action="/admin">
            {status && <input type="hidden" name="status" value={status} />}
            <select name="kind" defaultValue={kind ?? ""} aria-label="Form">
              <option value="">All forms</option>
              {kinds.map((k) => (
                <option key={k} value={k}>
                  {KIND_LABELS[k]}
                </option>
              ))}
            </select>
            <input type="search" name="q" defaultValue={q} placeholder="Name, email or words" aria-label="Search" />
            <button>Search</button>
          </form>
        </div>

        {entries.length === 0 && (
          <p className="empty">{q || kind || status ? "Nothing matches that." : "No entries yet."}</p>
        )}
        <ul>
          {entries.map((e) => {
            const details = [
              ["Business", e.company],
              ["Topic", e.topic],
              ["Makes", e.makes],
              ["Message", e.message],
            ].filter(([, value]) => value);
            return (
              <li key={e.id} data-status={e.status}>
                <div className="who">
                  <h2>{e.name}</h2>
                  <a href={`mailto:${e.email}`}>{e.email}</a>
                  <p>
                    {KIND_LABELS[e.kind]}
                    <br />
                    <time dateTime={e.createdAt.toISOString()}>{time.format(e.createdAt)}</time>
                  </p>
                </div>
                <dl>
                  {details.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                  {e.workLink && (
                    <div>
                      <dt>Work</dt>
                      <dd>
                        {/^https?:\/\//i.test(e.workLink) ? (
                          <a href={e.workLink} target="_blank" rel="noopener noreferrer nofollow">
                            {e.workLink}
                          </a>
                        ) : (
                          e.workLink
                        )}
                      </dd>
                    </div>
                  )}
                </dl>
                <form action={setStatus} className="status" aria-label={`Status for ${e.name}`}>
                  <input type="hidden" name="id" value={e.id} />
                  {statuses.map((s) => (
                    <button key={s} name="status" value={s} aria-pressed={e.status === s}>
                      {STATUS_LABELS[s]}
                    </button>
                  ))}
                </form>
              </li>
            );
          })}
        </ul>
        {shown > PAGE_SIZE && (
          <nav className="pages" aria-label="Pages">
            {page > 1 && <Link href={href({ status, page: page - 1 })}>Newer</Link>}
            {page * PAGE_SIZE < shown && <Link href={href({ status, page: page + 1 })}>Older</Link>}
          </nav>
        )}
      </main>
    </>
  );
}
