# Admin Login Setup — Step by Step

**What you're setting up:** a proper login-protected admin panel at `alhabibcentre.org.uk/admin/`
where you sign in with an email + password and edit events and prayer times through a friendly
UI (no code, no JSON, no FTP).

**How it works under the hood:**
- Site hosted free on **Netlify**
- Files stored in **GitHub** (free account)
- Admin UI is **Decap CMS** — already placed in the `admin/` folder
- Login handled by **Netlify Identity** — free, invite-only

**One-time setup time:** ~15 minutes. After that, updates are just: log in → edit → save → done.

---

## Part 1 — Put the site in GitHub (~5 min)

1. Go to <https://github.com> → *Sign up* (free). Skip if you already have an account.
2. Click the **+** icon (top right) → **New repository**.
   - Repository name: `al-habib-website` (any name works)
   - **Private** — keep it private.
   - Don't tick "Add a README".
   - Click **Create repository**.
3. On the empty-repo page you'll see an **"uploading an existing file"** link — click it.
4. Open your `Al-Habib` folder, drag every file and subfolder (`admin/`, `assets/`, `css/`,
   `data/`, `js/`, all the `.html` files, the `.md` files) onto the GitHub upload page.
5. Scroll down → **Commit changes**.

You now have the site in version control.

---

## Part 2 — Deploy to Netlify (~3 min)

1. Go to <https://app.netlify.com/signup> → sign up with GitHub (easiest).
2. On the dashboard, click **Add new site** → **Import an existing project** → **GitHub**.
3. Authorise Netlify to see your repo, then pick `al-habib-website`.
4. Build settings: leave everything default (no build command, publish directory = `/`).
5. Click **Deploy site**.

In ~30 seconds you'll get a temporary URL like `https://dreamy-biscuit-123.netlify.app`.
Open it — the site is live.

---

## Part 3 — Point your domain at it (~5 min, plus DNS wait)

1. In Netlify → your site → **Domain management** → **Add a domain**.
2. Enter `alhabibcentre.org.uk` (or whatever domain you own). Confirm you own it.
3. Netlify shows two choices:
   - **Easier:** change nameservers at your registrar to Netlify's two nameservers.
   - **Keep existing DNS:** add an `A` record for `@` and a `CNAME` for `www` as shown.
4. Log in to your domain registrar and make the change.
5. HTTPS/SSL is enabled automatically once DNS propagates (can take up to 24 h; usually under 1 h).

---

## Part 4 — Turn on Netlify Identity + Git Gateway (~2 min)

This is what gives you the login.

1. Netlify → your site → **Site configuration** → **Identity** → **Enable Identity**.
2. Still in Identity settings, scroll to **Registration** → change it to **Invite only**.
   *(Important — otherwise anyone on the internet can sign up.)*
3. Scroll to **Services** → **Git Gateway** → **Enable Git Gateway**.
   This is what lets the admin panel save changes back to GitHub.
4. Scroll to **Identity** again → click **Invite users** → enter **your own email** → Send.

---

## Part 5 — Accept the invite and log in (~1 min)

1. Check your inbox for the Netlify invite email → click the link.
2. Set a password.
3. You'll be bounced to `yoursite.netlify.app/admin/` (or your custom domain `/admin/`).
4. Log in with the email + password you just set.

You're in. You'll see **Events** and **Prayer Times** in the left sidebar.

---

## How to use the admin panel

### Add an event with registration

1. Log in at `https://alhabibcentre.org.uk/admin/`.
2. Click **Events** → **Events list** → the **Events** section.
3. Click **+ Add Event**.
4. Fill in title, date, time, location, description.
5. Tick *"Registration required"* and paste your **Google Form URL** into *"Registration URL"*.
6. Click **Save**.

Within ~30 seconds, Netlify will redeploy the site with the new event visible.

### Update prayer times

1. **Prayer Times** in the sidebar.
2. Edit the Athan/Iqamah fields.
3. Update "Last updated" field.
4. **Save**.

### Where do registrations go?

Registrations still flow into Google Forms → Google Sheets → Excel export. The admin panel only
manages the *events* themselves (title, date, link). This keeps registration data safely in your
Google account, not inside the website.

---

## Security notes

- **Registration is set to "Invite only"**, so only emails you explicitly invite can sign in.
- The `admin/` folder contains no secrets — it's just a login page. The real permissions are
  enforced by Netlify Identity.
- Add `/admin/` to robots.txt or leave the `noindex` meta tag in place (already done) to keep
  it out of search engines.
- If you ever want to revoke access, go to Netlify → Identity → delete the user.

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `/admin/` shows "Config Errors" | Make sure `admin/config.yml` is in your GitHub repo and the branch name matches (`main` vs `master`). |
| "Failed to load" when saving | Git Gateway probably isn't enabled — see Part 4 step 3. |
| Can't log in | Your invite may have expired (24 h). Re-invite yourself from Netlify Identity. |
| Changes don't appear on the site | Wait 30–60 s for Netlify to redeploy. Hard-refresh the page (Ctrl+F5). |

---

## A note on longevity

Netlify Identity is in maintenance mode (it still works and is free, but Netlify has said they
won't add new features). It's the simplest option for a single admin today. If Netlify ever
retires it, the migration path is to switch `backend.name` in `admin/config.yml` from
`git-gateway` to `github` (OAuth) — about a 5-minute change. Your content stays in GitHub the
whole time, so nothing is lost.
