# Al-Habib Islamic Centre — Website

Static website for **Al-Habib Islamic Centre, 88 Chapel Street, Gorsehill, Swindon SN2 8DA**.

Built as plain HTML + CSS + vanilla JavaScript — no build tools, no database, no server-side
code. This means it's fast, cheap to host, and easy to hand over to a successor.

---

## What's in this folder

```
Al-Habib/
├── index.html            # Home page
├── about.html            # About / mission
├── prayer-times.html     # Daily prayer schedule
├── events.html           # Events listing with registration links
├── education.html        # Madrasah & Qur'an classes
├── donate.html           # Donation info
├── contact.html          # Contact + services + map
│
├── css/
│   └── style.css         # All styling (Islamic emerald + gold theme)
├── js/
│   └── main.js           # Mobile nav, prayer-times & events loaders
├── data/
│   ├── prayer-times.json # ← edit to update prayer times
│   └── events.json       # ← edit to add / remove events
├── assets/
│   └── logo.svg          # Placeholder logo (replace with real one)
│
├── README.md             # This file
└── admin-guide.md        # Non-technical guide for keeping the site updated
```

---

## Recommended hosting (simplest options)

All options below are free or very low cost and suitable for a static site.

| Option | Best for | Notes |
| --- | --- | --- |
| **Netlify** | Recommended — simplest | Drag-and-drop the folder onto <https://app.netlify.com/drop>, get an instant URL. Point your domain at it in minutes. |
| **Cloudflare Pages** | Fast + free + good for UK traffic | Connect a GitHub repo, or upload via CLI. |
| **GitHub Pages** | If you want version control | Push the folder to a GitHub repo; enable Pages in settings. |
| **Your existing shared host** | If you already pay for one | Just FTP the files into `public_html/`. |

### Pointing your domain (e.g. `alhabibcentre.org.uk`) at Netlify

1. Log in to your domain registrar.
2. Change the nameservers to the two Netlify nameservers they give you (or add `A`/`CNAME` records as instructed).
3. In Netlify → *Domain settings* → *Add custom domain*. HTTPS is free and automatic.

DNS changes can take up to 24 hours to fully propagate.

---

## Local preview

Because the site uses `fetch()` to load JSON, you can't just double-click `index.html` —
browsers block local `file://` fetches for security. Instead, serve the folder on a tiny local
web server:

**Python (already installed on most machines):**

```bash
cd /path/to/Al-Habib
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

**Or VS Code:** install the *Live Server* extension, right-click `index.html` → *Open with Live Server*.

When hosted on a real web server (Netlify, cPanel, etc.) there's no such restriction — the site
works as expected.

---

## Keeping the site updated

See **`admin-guide.md`** for a step-by-step, non-technical walkthrough of:

- Updating prayer times
- Adding a new event and collecting registrations in Excel (via Google Forms)
- Replacing the logo, contact details and bank information

---

## Security & privacy

- The site does **not** store any personal data itself. Registration data is collected by Google
  Forms and lives in the centre's Google account.
- No passwords, bank PINs or ID numbers are stored in the site files.
- The contact form uses [Formspree](https://formspree.io) to send emails without needing a
  backend — see `admin-guide.md` to wire it up.

---

## Credit & licence

Built for the Al-Habib Islamic Centre community in Swindon.
May Allāh accept and reward all who contribute to the centre. Āmīn.
