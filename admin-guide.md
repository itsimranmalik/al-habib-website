# Al-Habib Islamic Centre — Admin Guide

This guide explains how to keep the website up to date **without needing to edit HTML**.

---

## 1. Updating prayer times

All prayer times live in a single file: **`data/prayer-times.json`**.

You only need to edit this one file — the home page, the top banner, and the Prayer Times page all
read from it automatically.

### How it works

The file has two parts:

- **`default`** — the times used for any day that doesn't have its own entry.
- **`days`** — optional overrides for a specific date (format `YYYY-MM-DD`).

### Example: change the Dhuhr Iqamah to 13:45 from today

Open `data/prayer-times.json` in Notepad, VS Code, or any text editor, and change:

```json
"Dhuhr":    { "athan": "13:10", "iqamah": "13:30" },
```

to:

```json
"Dhuhr":    { "athan": "13:10", "iqamah": "13:45" },
```

Save the file, upload it to your web host (replacing the old one), and that's it — the site
will show the new time immediately.

### Tips

- Use **24-hour times** in `HH:MM` format (e.g. `04:45`, `20:10`).
- Update `"updated": "YYYY-MM-DD"` at the top whenever you make changes — it's shown on the
  Prayer Times page as "Last updated: …".
- For **Ramadan** or seasonal changes, add specific dates under `"days"` — the site will use
  those for the exact days, and fall back to `default` the rest of the time.

---

## 2. Adding / editing events (and collecting registrations in Excel)

Events live in **`data/events.json`**. Registrations are handled via **Google Forms → Google
Sheets → Excel download**.

### Step-by-step: adding a new event with online registration

#### Step 1 — Create a Google Form

1. Go to <https://forms.google.com> and sign in with the centre's Google account.
2. Click **Blank form** (or use an existing one as a template).
3. Set the form title to match your event, e.g. *“Community Iftar — Registration”*.
4. Add the fields you need. Typical fields for a masjid event:
   - **Full name** (short answer, required)
   - **Contact number** (short answer, required)
   - **Email** (short answer)
   - **Number of adults attending** (short answer / number)
   - **Number of children attending** (short answer / number)
   - **Any dietary requirements or accessibility needs?** (paragraph, optional)
   - **Consent:** “I agree to be contacted by Al-Habib Islamic Centre about this event” (checkbox)
5. Click **Responses** → the green **Sheets** icon → **Create a new spreadsheet**. This
   makes a Google Sheet that auto-fills with every registration.
6. Click the **Send** button (top-right) → the **link icon** (🔗) → **Copy** the link.
   Tick **Shorten URL** if you like — it gives you something like `https://forms.gle/abc123`.

#### Step 2 — Add the event to the website

1. Open `data/events.json` in a text editor.
2. Copy an existing event block and paste it into the `events` array.
3. Fill in:
   - `id` — a unique slug, e.g. `"community-iftar-2026-05-15"`
   - `title` — name of the event
   - `date` — in `YYYY-MM-DD` format (the website automatically sorts by date)
   - `start_time` / `end_time` — in 24-hour `HH:MM`
   - `location` — e.g. *"Main Hall, 88 Chapel Street"*
   - `description` — one or two short sentences
   - `free` — `true` or `false`
   - `registration_required` — `true` if people need to register
   - `registration_url` — paste the Google Form link here
4. Save the file and upload it to your web host.

That's it — the new event appears on the Home page (top 3 upcoming) and the Events page.

#### Step 3 — Download registrations as Excel

Whenever you want to see who has registered:

1. Open the Google Form you created.
2. Click the **Responses** tab.
3. Click the green **Sheets** icon to open the Google Sheet.
4. In the Sheet, click **File → Download → Microsoft Excel (.xlsx)**.
5. You now have an Excel file of all registrations.

You can do this as many times as you like. The Sheet updates in real time as new people register.

### Removing a past event

Just delete its block from `data/events.json` — or leave it; the site automatically hides past
events from the "Upcoming" section and shows the most recent ones under "Recent Past Events".

### Marking an event as full

Add `"full": true` to the event's entry — it will show a red **Full** badge and hide the
Register button.

---

## 3. Updating images, logo, text

- **Logo:** replace `assets/logo.svg` with your own file (any format; update the file extension
  in every `<img src="assets/logo.svg">` reference if you change it).
- **Bank details on the Donate page:** open `donate.html`, search for the `#bank` section, and
  replace the placeholder details with the real ones.
- **Contact form:** the form on `contact.html` currently posts to
  `https://formspree.io/f/YOUR_FORM_ID`. Sign up at <https://formspree.io> (free for low volume),
  create a form, and replace that URL with your real Formspree endpoint.
- **Email address:** search `contact.html` for `info@alhabibcentre.org.uk` and replace with the
  real one.
- **Google Map:** the embed on the Contact page is a public maps link. For a nicer embed, go to
  <https://www.google.com/maps>, search your address, click *Share → Embed a map → Copy HTML*,
  and paste it into the `<iframe>` `src` attribute.

---

## 4. Social media links

In every page's footer you'll see:

```html
<a href="#">Facebook</a> · <a href="#">WhatsApp</a> · <a href="#">YouTube</a>
```

Replace each `#` with your actual page URL.

---

## 5. Help & safety notes

- Always **back up** the current files before uploading a changed version.
- JSON is strict: every `{`, `}`, `"` and `,` must be in the right place. If the site stops
  showing prayer times or events after an edit, you probably have a JSON syntax error.
  Paste the file into <https://jsonlint.com> to check.
- Never put passwords, bank PINs, or personal ID details in JSON or HTML files — those files
  are publicly readable.
