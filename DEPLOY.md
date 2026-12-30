# Deploy the Bunker 13 showcase on Windows

## 01 Put the right project on GitHub

You’re deploying the illustrated Bunker 13 with portraits, motion and Medbay. The app you build in the paper stays on your computer. Readers can finish the whole guide without an account.

### Pick one folder

Extract `Bunker13-Showcase-v3.1.zip` into a new folder. If you already extracted the full bundle, you can use its `showcase` folder instead. Both contain the same files. In File Explorer, open the folder where you see `package.json`, `app`, `db` and `vercel.json` together.

### Get the accounts ready

Use a personal GitHub account, a Neon Free project and Vercel Hobby for a personal, non-commercial school demo. Check the plan screens before accepting. Skip paid upgrades and custom domains. Your school’s requirements and the providers’ usage limits still apply.

[GitHub](https://github.com/new) · [Neon](https://console.neon.tech) · [Vercel](https://vercel.com/new) · [Git for Windows](https://git-scm.com/download/win)

### Create an empty private repository

On GitHub, choose *New repository* under your personal account. Name it `bunker13-showcase`, select *Private* and leave the README, licence and .gitignore options off. Create it and copy its HTTPS repository URL.

Install Git for Windows and Node.js 24.x if needed. Open the showcase folder in File Explorer, type `powershell` in the address bar and press Enter. Run these commands one line at a time.

```powershell
git init -b main
git add .
git status --short
```

Check the list. You want the app files, the SQL setup and the lockfile. The blank `.env.example` is fine. If the list includes passwords, personal documents or a local database, stop and unstage them.

Replace `YOUR-USERNAME` with your GitHub name or paste your copied repository URL after `origin` before running the next commands.

```powershell
git commit -m "Add the Bunker 13 showcase"
git remote add origin https://github.com/YOUR-USERNAME/bunker13-showcase.git
git push -u origin main
```

Sign in if prompted. Refresh GitHub. You should see `package.json` at the top level. If Git asks for your identity, set your Git user name and email for this repository and repeat the commit before pushing.

[GitHub instructions](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Neon Free](https://neon.com/pricing)

## 02 Create the database and secrets

### Run the setup once in Neon

Sign in to Neon and create a Free project called `bunker13`. Pick a European region such as Frankfurt if offered. Use the same branch and database for the next two steps. The default database is usually called `neondb`.

*1   Open the SQL Editor.* In the folder you uploaded, open `db/setup.sql` with a text editor. Copy its entire contents into Neon’s SQL Editor and click *Run*. It creates a table and an expiry index. You can run this setup again without clearing existing visits.

*2   Check the table.* Run this separate query in that same editor. Before the first visit it should return one row with a count of zero.

```sql
SELECT count(*) FROM bunker_visits;
```

*3   Copy the connection string.* Open *Connect* in the Neon project dashboard. Choose the same database and branch, enable connection pooling and copy the full PostgreSQL URL. The hostname should include `-pooler`. Keep the query parameters, including the SSL settings.

[Neon SQL Editor](https://neon.com/docs/get-started/query-with-neon-sql-editor) · [Connection pooling](https://neon.com/docs/connect/connection-pooling)

### Make the cleanup secret

Run this in PowerShell. It creates a random value on your computer. Save the output in a password manager and keep it separate from the database password.

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Vercel variable | Value you’ll paste in the next step
--- | ---
`DATABASE_URL` | The full pooled connection string copied from Neon.
`CRON_SECRET` | The 64 characters printed by the command above.
`HTTPS_ONLY` | The literal value `true` for the deployed HTTPS site.

*Keep both secrets private.* Don’t put them in GitHub, a screenshot, your paper or a chat. Never add a `NEXT_PUBLIC_` prefix. If a secret leaks, replace it at the source, update Vercel and redeploy.

### What happens to visitors’ changes?

Each browser gets a temporary bunker. The server stores its contents in PostgreSQL for that visit. Access ends after 24 hours. An authorised daily job removes expired rows. Use fictional names and avoid entering personal information.

## 03 Deploy the illustrated version

A private GitHub repository does not make the deployed website private. Review `CREDITS.md` first. The original permissions for some of the artwork references are unverified. Confirm you can publish the artwork or replace it before making the site public. Keep it local if that’s still unresolved.

### Import the repository

Open Vercel, sign in with GitHub and select your personal Hobby account. Choose *Add New → Project* and import `bunker13-showcase`. If it’s missing, give the Vercel GitHub integration access to that specific private repository.

Project setting | Choose this
--- | ---
Framework | Next.js
Root Directory | `./` when `package.json` is at the repository root. If you uploaded a parent folder, select `showcase` instead.
Node.js | 24.x, also specified in `package.json`.
Build and output | Keep the detected Next.js defaults. The build script is in the project.
Production branch | `main`

### Add environment variables before deploying

Expand *Environment Variables*. Add the three names and values from page 2 individually, with no surrounding quotes. Use the Production environment. If the import screen can’t restrict scope, set them in Project Settings for Production and redeploy. Keep production credentials away from preview branches.

Choose *Deploy*. A green build confirms that the code compiled. Open the production domain and press *Enter bunker* to verify the database connection as well. If you later change a setting or secret, redeploy from *Deployments*.

[Import from Git](https://vercel.com/docs/git) · [Environment variables](https://vercel.com/docs/environment-variables) · [Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

### Before you share the address

Look in the project’s Domains or Production section for the stable HTTPS address ending in `.vercel.app`. Avoid the Vercel dashboard link, a temporary preview or a link containing an access token. A custom domain isn’t needed.

[Domain settings](https://vercel.com/docs/domains/working-with-domains) · [Deployment protection](https://vercel.com/docs/deployment-protection)

## 04 Verify the demo and update the paper

### Check what your teacher will see

*1   Start fresh.* Open the production address in a normal window and an InPrivate or incognito window. Check access without your own login. Click *Enter bunker* in both. Each should start with 12 people, 24 portions and 72 litres.

*2   Test isolation.* In the normal window add Lena Roth as Resting, then save 39 portions in Stock. Refresh both windows. The first should show 13 people and 39 portions. The private window should still show 12 and 24.

*3   Test the controls.* Move Amir to rest in Medbay. Check his profile in Roster. Select Base, click *Reset bunker* and confirm. Check the original values and Amir’s Injured status. Try Motion off and open the demo on your phone.

*4   Check cleanup.* In Vercel look for `/api/cleanup` under Cron Jobs. The daily schedule requests 03:17 UTC. Hobby scheduling can vary within the hour. A manual browser visit should return 401. Check for a successful scheduled run in the logs after the next cycle.

[Cron authentication](https://vercel.com/docs/cron-jobs/manage-cron-jobs) · [Schedule limits](https://vercel.com/docs/cron-jobs/usage-and-pricing)

### Add a clickable link and QR code

Use the *full* `Bunker13-v3.1.zip` for this step. Extract it and open PowerShell inside its `links` folder. Use the original Word file supplied beside that folder. Run each line separately. Paste your verified production URL when prompted.

```powershell
npm ci
$demo = Read-Host "Verified production URL"
npm run links -- "$demo"
```

The helper checks the public entry page and creates a new `linked` folder beside `links`. It includes a Word copy, QR image and school AsciiDoc copy. The originals stay intact. If you edited your copy in Word, run the helper in a fresh extraction. Insert its QR image and hyperlink in your edited file manually.

Open *Beyond the basics* in the new Word file. Scan the QR with your phone, check the page numbers and export a fresh PDF. The original PDF stays unchanged. For a private repository, share source separately through the school submission. 

### If something goes wrong

*Terminal offline* usually means a missing Production URL or SQL run in another database. *Demo busy* means a usage limit is active. Wait and try again. A Vercel sign-in prompt means you need to check the chosen domain and access settings before sharing it.
