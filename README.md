# Bunker 13 · Illustrated showcase

A standalone Next.js app for a fictional day-37 shift under Spengergasse. This is the extended example. The main lesson builds a smaller local app from scratch. No import or file replacement is needed.

## Deploy
Read [DEPLOY.md](DEPLOY.md) before publishing. The repository root should contain `package.json`, `app`, `db` and `vercel.json`. Use a personal private repository and review [the artwork notes](CREDITS.md) before public hosting.

## Run locally
Use Node.js 24.x and a dedicated test PostgreSQL database. Run `db/setup.sql` in the matching database first. In PowerShell, from the directory containing this file, run

```powershell
npm ci
Copy-Item .env.example .env.local
notepad .env.local
```

Put the full pooled PostgreSQL connection string after `DATABASE_URL=` and a random 64-character hex value after `CRON_SECRET=`. Save and close. See DEPLOY.md for the generator. Leave HTTPS_ONLY unset for localhost over HTTP. Never commit .env.local. For Vercel, add both secrets in the Production settings and set HTTPS_ONLY to true there.

```powershell
npm run dev
```

Visit the Local address printed in the terminal. The development server listens on 127.0.0.1. Click Enter bunker. If the demo cannot connect, check that you ran the SQL on the same branch and database as DATABASE_URL and restart the server. With no active visitor the entry screen can render even before the database is configured.

## What lives where
- `app/` contains four pages, Server Actions, global styles and the cleanup handler. `/briefing` is labelled Medbay.
- `components/` includes the console, the per-page controls, the entry form and the reset control on Base.
- `lib/db.ts` handles cookies, transactions, limits and expiry. `lib/change.ts` checks the submitted data and changes one locked snapshot. `lib/seed.ts` defines the original 12 residents and starting stock.
- `public/art/` contains the corridor, inventory, terminal and portrait sheet. Motion follows the browser preference on first use and can be turned off in the footer.
- `tests/` covers stock, the 20-person limit, ID allocation, invalid data, isolation of snapshots, reset, the empty bunker and repeated care actions.

## Behaviour and limits
A normal page request never creates a visit. Enter bunker sets a random HTTP-only, SameSite=Lax cookie for 24 hours. HTTPS hosts use a Secure, host-only cookie. Only the token digest is stored with the PostgreSQL record. Tabs in the same browser profile share a visit. New sessions are limited to 30 starts per minute globally and 500 active visits. One visit can submit 30 changes per minute including failed forms and resets. These bounds protect a small demo, not all HTTP traffic or hosting quotas. Watch provider usage. The demo has no account recovery or real identity system. Use fictional names.

The server checks expiry on every read and change. A daily Vercel cron at 03:17 UTC calls GET `/api/cleanup` with the configured bearer secret. Calls without it return 401. On a standalone local server no scheduler runs. For manual database maintenance, run `DELETE FROM bunker_visits WHERE expires <= now();` in your test database. Reset restores the starting state on Base. Undo in Stock only discards the current draft.

## Verify
Run `npm run check`, `npm test` and `npm run build`. Then run `npm start` to test locally. For the two-window isolation and deployment checks, follow DEPLOY.md. Stop the local server with Ctrl+C.
