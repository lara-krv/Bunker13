# Bunker 13

**[Sample code for the Next.js starter guide](https://github.com/lara-krv/Bunker13/tree/tutorial)**

The `tutorial` branch contains the completed app from Chapter 5, including the optional `/briefing` exercise. It runs locally with SQLite. To try it with Node.js 24.x (24.14 or later), open a terminal in a folder where you want to keep the project.

```sh
git clone --branch tutorial --single-branch https://github.com/lara-krv/Bunker13.git bunker13-tutorial
cd bunker13-tutorial
npm install
npm run dev -- -H 127.0.0.1
```

Open the address printed in the terminal. The [tutorial README](https://github.com/lara-krv/Bunker13/blob/tutorial/README.md) includes a quick test using the roster and stock levels.

## Illustrated demo

[Open Bunker 13](https://bunker13-pi.vercel.app)

The `main` branch runs the extended version from Chapter 6. Manage the bunker on day 37, check the residents’ portraits in Roster and treat injuries in Medbay. This version uses PostgreSQL to give each visitor a separate bunker. You can finish the guide without setting it up.

### Run the demo locally

In a checkout of `main`, use Node.js 24.x and a dedicated PostgreSQL test database. Run [db/setup.sql](db/setup.sql) in that database, then open PowerShell in the project root.

```powershell
npm ci
Copy-Item .env.example .env.local
notepad .env.local
```

Set `DATABASE_URL` to the pooled connection string for the same database. Generate a [cleanup secret](DEPLOY.md#environment-variables) for `CRON_SECRET`. Leave `HTTPS_ONLY` unset for local HTTP. Keep `.env.local` out of Git.

Run `npm run dev`, open the local address and select **Enter bunker**. The welcome screen can load before the database is ready, so check that you can see the roster.

### Sessions and controls

- A visit lasts 24 hours. Tabs in the same browser profile share a bunker through an HTTP-only cookie. PostgreSQL stores a digest of the visit token alongside the bunker data. Use fictional names.
- **Reset bunker** on Base restores the initial roster and stock. **Undo** on Stock discards unsaved edits. The footer has a motion toggle.
- The demo allows up to 500 active visits, 30 new visits per minute across the site and 30 changes per minute per visit, including failed submissions and resets.
- The server checks expiry on reads and writes. The [daily cleanup job](DEPLOY.md#cleanup) removes expired visits on Vercel.

### Project files

- [app/](app/) contains the pages, Server Actions, styles and cleanup route. The demo uses `/briefing` for Medbay.
- [components/](components/) contains the console, forms and controls.
- [lib/db.ts](lib/db.ts) manages visits and database transactions. [lib/change.ts](lib/change.ts) validates changes. [lib/seed.ts](lib/seed.ts) defines the starting roster and stock.
- [public/art/](public/art/) contains the backgrounds and portraits. See [credits and artwork permissions](CREDITS.md) before publishing.

### Checks

Run `npm run check`, `npm test` and `npm run build` on `main`. Use `npm start` to try the production build locally. For hosting and session checks, see [DEPLOY.md](DEPLOY.md).
