# Deploy the illustrated Bunker 13 demo

These instructions cover the `main` branch. The [starter guide sample](https://github.com/lara-krv/Bunker13/tree/tutorial) uses SQLite and runs locally.

Review the [artwork permissions](CREDITS.md#artwork) before sharing the demo. Check the deployed site's access settings separately from the repository's visibility.

## PostgreSQL setup

1. Create a dedicated PostgreSQL database. For Neon, select the branch and database you plan to use for the demo.
2. Run [db/setup.sql](db/setup.sql) in the SQL editor. It creates the `bunker_visits` table and an expiry index. Running it again preserves existing visits.
3. Check the table with the query below. A fresh database should return zero.
4. Copy the pooled connection string for the same database, including the SSL settings.

```sql
SELECT count(*) FROM bunker_visits;
```

[Neon SQL editor](https://neon.com/docs/get-started/query-with-neon-sql-editor) · [Connection pooling](https://neon.com/docs/connect/connection-pooling)

## Environment variables

Generate a random cleanup secret locally with Node.js.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

| Variable | Production value |
| --- | --- |
| `DATABASE_URL` | Full pooled PostgreSQL connection string |
| `CRON_SECRET` | The 64 hexadecimal characters printed by the command |
| `HTTPS_ONLY` | `true` for HTTPS |

Keep secrets out of Git and screenshots. Avoid the `NEXT_PUBLIC_` prefix for these variables. Use separate credentials for local testing and previews. If a secret leaks, rotate it, update the deployment settings and redeploy.

## Vercel configuration

Import the repository into Vercel or open the existing project. Use the following settings.

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Production branch | `main` |
| Root directory | Repository root (`./`) |
| Node.js | 24.x |
| Build command | `npm run build` |

Add the variables above to the Production environment and deploy. Redeploy after changing any value. Open the production URL and select **Enter bunker** to test the database connection.

[Import from Git](https://vercel.com/docs/git) · [Environment variables](https://vercel.com/docs/environment-variables) · [Deployment protection](https://vercel.com/docs/deployment-protection)

## Test two visits

1. Open the production URL in a normal window and a private window. Enter the bunker in both. Each visit should start with 12 residents, 24 portions and 72 litres.
2. In the normal window, add Lena Roth as Resting and save 39 portions in Stock. Refresh both windows. The normal window should show 13 residents and 39 portions. The private window should still show 12 residents and 24 portions.
3. In Medbay, move Amir to rest and check his status in Roster. Select **Reset bunker** on Base. The original stock and Amir’s Injured status should return.

If **Terminal offline** appears, check that `DATABASE_URL` points to the database where you ran the setup script. **Demo busy** means the app has reached a visit limit.

## Cleanup

Visits expire after 24 hours. [vercel.json](vercel.json) schedules a daily request to `/api/cleanup` at 03:17 UTC. The [route](app/api/cleanup/route.ts) checks the bearer token against `CRON_SECRET`. A direct browser request should return HTTP 401. Check the deployment logs for a successful scheduled run.

A local server has no scheduler. To remove expired visits manually, run the following query in the local test database.

```sql
DELETE FROM bunker_visits WHERE expires <= now();
```

[Cron authentication](https://vercel.com/docs/cron-jobs/manage-cron-jobs) · [Schedule limits](https://vercel.com/docs/cron-jobs/usage-and-pricing)
