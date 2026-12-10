# NEWGENESIS — Cloudflare Workers & D1 Workflow

This project is configured for **Cloudflare Workers** via **OpenNext** (`@opennextjs/cloudflare`) and **Cloudflare D1** (`newgenesis-inquiries`, binding `DB`).

## 1. Local Development (Next.js + Local D1)

`next.config.ts` calls `initOpenNextCloudflareForDev()` so `next dev` has access to local Wrangler bindings (including `env.DB`).

Before testing `/api/inquiry` locally, initialize the local D1 SQLite emulator once:

```powershell
npx wrangler d1 execute newgenesis-inquiries --local --file=./migrations/0001_inquiries.sql
```

Then start the Next.js dev server:

```powershell
npm run dev
```

Open `http://localhost:3005`.

## 2. Cloudflare Workers Local Preview (`workerd`)

To build the OpenNext bundle and run it inside the local Cloudflare Workers runtime (`workerd`):

```powershell
npm run preview
```

This executes `opennextjs-cloudflare build && opennextjs-cloudflare preview` using your local D1 state in `.wrangler/state`.

## 3. Type Generation After Changing `wrangler.jsonc`

Whenever bindings or environment variables change in `wrangler.jsonc`, regenerate `cloudflare-env.d.ts`:

```powershell
npm run cf-typegen
```

## 4. Database Safety Notes

- Remote database `newgenesis-inquiries` already contains the `inquiries` table and indexes (`idx_inquiries_submitted_at`, `idx_inquiries_status`).
- `migrations/0001_inquiries.sql` uses `CREATE TABLE IF NOT EXISTS` and `CREATE INDEX IF NOT EXISTS` so it is safe for local initialization and non-destructive.
- Future WhatsApp Cloud API admin notifications (recipient `+91 7737239757`) should store API credentials via `npx wrangler secret put ...` — never in `wrangler.jsonc` or frontend code.

## 5. Production Deployment (When Ready)

Only run deployment after reviewing all configuration:

```powershell
npm run deploy
```
