# Powerhand website

Next.js and TypeScript, with a PostgreSQL database (Prisma) for form entries. Hosted on Netlify.

| Address | What it is |
|---|---|
| `/` | Main site |
| `/collective` | Powerhand Collective |
| `/admin` | Private list of form entries, with search and a New, Contacted or Done status |

## Run it on your computer
1. Install Node.js 22, then run `npm install`.
2. Copy `.env.example` to `.env.local` and fill it in. It needs a PostgreSQL database, for example a free one from Neon.
3. Run `npm run db:deploy` once to create the tables.
4. Run `npm run dev` and open http://localhost:3000

`npm run lint`, `npm run typecheck` and `npm run build` check the code.

## Put it live on Netlify
1. Connect this repository. `netlify.toml` already holds the build settings.
2. Add every value from `.env.example` under Site configuration, Environment variables. Never put real values in the repository.
3. Live deploys update the database tables by themselves. Previews do not.

Email alerts need a Resend key and a verified sending domain. Until `RESEND_API_KEY` is set, entries are still saved and shown in `/admin`.

## Where things are
- `components/site`, `components/collective`: the sections of each page. Case studies are in `components/site/cases`, services and prices in `components/site/services`.
- `app/(site)/site.css`, `app/(collective)/collective.css`: the design, unchanged from the handover files.
- `lib/site`, `lib/collective`: motion and interactions. Hero timing is in `lib/site/hero.ts` and `lib/site/vantage-story.ts`.
- `lib/site/brandpaw.ts`: set `BRANDPAW_URL` when BrandPaw has an address. Until then its button goes to the contact form.
- `public/assets`: images and the product film.
- Direct links: `/#supellex`, `/#vantage`, `/#svc-brand` and so on, using the `data-case` name.

The two pages have separate layouts, so moving between them is a full page load and their styles never mix.

## Please keep
- The note that some portfolio applications are mock-ups, and the Supellex credit to The Hunt, Cohort 1.
- Reduced-motion support (`prefers-reduced-motion`) and image descriptions when you change content.
