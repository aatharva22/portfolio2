# Atharva Sonawane — Portfolio

Editorial-style portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.
Designed to avoid the typical AI-generated dark/purple aesthetic — warm cream background,
deep ink text, burnt-orange accent, Fraunces serif headlines, JetBrains Mono metadata.

## Quick start (≈ 5 minutes)

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

## Customize

All copy lives in **`lib/data.ts`** — edit projects, experience, education, skills there.

Drop your résumé PDF in **`public/Atharva_Sonawane_Resume.pdf`** so the "Résumé ↗" nav
button works. Filename is configured in `lib/data.ts → site.resumeUrl`.

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset auto-detects as **Next.js**. No env vars needed (mailto contact form, no backend).
4. Click **Deploy**. ~90 seconds later you have a live URL.
5. Add a custom domain in Vercel → Settings → Domains (optional).

## Add to LinkedIn

LinkedIn → Profile → Contact info → Website → paste your `vercel.app` (or custom) URL.
Also pin it in your About section.

## File map

```
app/
  layout.tsx         fonts + metadata
  page.tsx           composes the sections
  globals.css        editorial styles + grain texture
components/
  Nav.tsx
  Hero.tsx
  Projects.tsx
  Experience.tsx
  Education.tsx
  Contact.tsx        mailto-powered form
  Footer.tsx
  SectionHeader.tsx
lib/
  data.ts            ← single source of truth for all content
public/              ← put resume PDF here
```
