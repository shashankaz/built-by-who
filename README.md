# Build by Who

The website of Build by Who: websites, online stores, apps, automations and calling agents.

Visitors type their business name, and it goes up on a shop's signboard. The rest of the home page shows what we'd switch on in that shop. The plans behind it are in [`specs/`](specs/mission.md).

## Run it

You need Node.js 22 or newer, pnpm, a PostgreSQL database and an Upstash Redis database.

```bash
pnpm install
# put the settings below in a file called .env
pnpm prisma migrate deploy
pnpm dev
```

Then open http://localhost:3000. The admin is at `/admin`.

## Settings

Put these in `.env` on your computer, and in the hosting company's settings for the live site. Never commit them.

| Setting                    | What it is                                                                       |
| -------------------------- | -------------------------------------------------------------------------------- |
| `SITE_URL`                 | The live address, like `https://example.com`. Used in search results and sharing |
| `DATABASE_URL`             | PostgreSQL. Holds enquiries, projects, tools and services                        |
| `UPSTASH_REDIS_REST_URL`   | Redis. Holds admin sessions and counts repeated attempts                         |
| `UPSTASH_REDIS_REST_TOKEN` | Its token                                                                        |
| `SESSION_SECRET`           | A long random text that signs the admin's cookie                                 |
| `ADMIN_EMAIL`              | Who can sign in to the admin                                                     |
| `ADMIN_PASSWORD`           | And their password. Make it long: there's only one account                       |
| `RESEND_API_KEY`           | [Resend](https://resend.com) sends us an email for each enquiry                  |
| `ALERT_EMAIL_FROM`         | The sender, on a domain you've confirmed in Resend                               |
| `ALERT_EMAIL_TO`           | Where the alerts go                                                              |

`KV_REST_API_URL` and `KV_REST_API_TOKEN`, the names Vercel uses, work in place of the two `UPSTASH_` ones.

Without the last three the site still works and saves every enquiry. It only sends no email.

## Before going live

While you're developing, dashed boxes show what's still missing. The live site hides them.

1. In the admin, under Contact: the public email address, the WhatsApp number and the people.
2. In the admin, under Work: each published site, with its pictures, video and live address. The "Open the site" button appears once the address is filled in.
3. The settings above.

## Where things are

| Folder           | What's in it                                                                       |
| ---------------- | ---------------------------------------------------------------------------------- |
| `src/content`    | Default text and facts. The admin can override the main page lines                 |
| `src/app/(site)` | The public pages                                                                   |
| `src/app/admin`  | Enquiries, work, tools, services, page text, questions and contact details         |
| `src/components` | The parts that pages are built from                                                |
| `src/lib`        | Database, sessions, alerts, search settings                                        |
| `public/street`  | The rendered shops. `src/content/street.ts` belongs to them: replace both together |
| `public/work`    | Recordings and pictures of the concept sites                                       |

## Good to know

- **No prices.** The site explains how a quote is built and never names an amount. That's on purpose.
- **Concept sites** always carry the label "Concept by us, not a client".
- **Word Portrait** can open in a window on the tools page, but making a portrait fails there today. Its session cookie has to be set with `SameSite=None; Secure; Partitioned` first. Then set `opensHere: true` in `src/content/tools.ts`.
- **Security headers** are in `next.config.ts`. A tool that opens in a window is allowed there automatically.

## Checks

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
