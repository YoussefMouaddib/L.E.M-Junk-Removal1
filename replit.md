# L.E.M Junk Removal Website

## Overview
A clean, static marketing website for **L.E.M Junk Removal** (Austin, TX area). Pure React frontend — no backend server, no database, no API calls. Deployable to Vercel or any static host.

## Business Info
- **Name:** L.E.M Junk Removal
- **Phone:** (832) 935-1405
- **Email:** l.e.mjunkremoval@gmail.com
- **Location:** Austin, TX & Surrounding Areas
- **Hours:** Weekdays 6PM–10PM | Weekends 7AM–8PM

## Architecture
- **Frontend:** React + TypeScript + Vite + Tailwind CSS + shadcn/ui
- **No backend, no database, no API calls**
- Vite dev server runs on port 5000

## Key Files
- `client/src/lib/config.ts` — Business info constants + image imports
- `client/src/pages/Home.tsx` — Hero, Before/After Gallery, Reviews, Value Props, Services, CTA
- `client/src/pages/Services.tsx` — Services detail page
- `client/src/pages/About.tsx` — About page
- `client/src/pages/Contact.tsx` — Static contact info cards (no form)
- `client/src/components/Navigation.tsx` — Dark navbar with logo
- `client/src/components/Footer.tsx` — Footer with logo, contact info, hours
- `vite.config.ts` — Vite config (port 5000, path aliases)
- `vercel.json` — Vercel deployment config (SPA rewrites)

## Color Scheme
- Green accents: `green-600`
- Dark navbar: `bg-[#121212]`

## Scripts
- `npm run dev` — Vite dev server on port 5000
- `npm run build` — Production build to `dist/`
- `npm run preview` — Preview the production build locally

## Deployment (Vercel)
- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite
- SPA rewrites configured in `vercel.json`
