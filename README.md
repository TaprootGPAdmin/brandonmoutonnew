# BrandonMouton.com

The site rebuilt as a **Next.js (App Router)** app so every page has a real URL
(`/about`, `/advisory`, `/frameworks`, `/ai`, `/blog`, `/speaking`, `/contact`)
instead of hash anchors (`#about`). Real routes = better SEO, shareable links,
and proper page titles.

Converted from the original single-page prototype. The design, copy, and styles
are unchanged — only the structure and routing were rebuilt.

## Routes

| URL           | Page          |
| ------------- | ------------- |
| `/`           | Home          |
| `/about`      | About         |
| `/advisory`   | Advisory      |
| `/frameworks` | Frameworks    |
| `/ai`         | AI for Leaders|
| `/blog`       | Blog          |
| `/speaking`   | Speaking      |
| `/contact`    | Contact       |

## Run locally

Requires Node 18+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

**Option A — GitHub + Vercel (recommended):**

```bash
git init
git add .
git commit -m "Initial commit: Next.js rebuild"
# create an empty repo on GitHub, then:
git remote add origin https://github.com/<you>/brandonmouton-com.git
git push -u origin main
```

Then in Vercel: **Add New → Project → Import** the repo. Vercel auto-detects
Next.js — no build settings to change. Deploy, then add `brandonmouton.com`
under **Project → Settings → Domains** and follow the DNS instructions.

**Option B — Vercel CLI:**

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production
```

## Before you go live — a few things to wire up

These were placeholders in the prototype and are marked in the code:

1. **Contact form** — open `components/ContactForm.js` and set `FORM_ENDPOINT`
   to a form URL from [Formspree](https://formspree.io) or
   [Getform](https://getform.io) (both free, no backend). Until then the form
   shows a confirmation message but doesn't send.
2. **Newsletter signup boxes** — the email inputs in the footer and CTA
   sections are visual only. Point them at your email provider (Beehiiv,
   ConvertKit, Mailchimp, etc.) when ready.
3. **Social links** — footer links point to bare `linkedin.com`, `youtube.com`,
   etc. Replace with your real profile URLs (`components/Footer.js`).
4. **"Read More" / "View Framework" links** — the blog and framework cards use
   `href="#"` placeholders because those detail pages don't exist yet. Create
   routes for them (e.g. `/blog/[slug]`) or link them to real destinations.
5. **Logo & social preview image** — replace `public/assets/BM-Logo-Dark-12.jpg`
   if you have a higher-res version, and consider adding an Open Graph image.

## Structure

```
app/
  layout.js            # shared shell + site metadata
  globals.css          # all styles (from the original stylesheet)
  page.js              # home
  about/ advisory/ ...  # one folder per route
components/
  Nav.js               # sticky nav, mobile menu, active-link state
  Footer.js
  ContactForm.js       # interactive form
  ClientEffects.js     # stat counters + scroll reveal
public/assets/         # logos
```
