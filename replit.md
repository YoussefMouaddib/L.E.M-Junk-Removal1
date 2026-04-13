# L.E.M Junk Removal Website

## Overview
A clean, static-style marketing website for **L.E.M Junk Removal** (Austin, TX area). Built with React/TypeScript on the frontend and a minimal Express server that only serves the built files and a `/api/health` endpoint. No database, no forms, no backend integrations.

## Business Info
- **Name:** L.E.M Junk Removal
- **Phone:** (832) 935-1405
- **Email:** l.e.mjunkremoval@gmail.com
- **Location:** Austin, TX & Surrounding Areas
- **Hours:** Weekdays 6PM–10PM | Weekends 7AM–8PM

## Architecture
- **Frontend:** React + TypeScript + Vite + Tailwind CSS + shadcn/ui components
- **Backend:** Express — serves static files in production; only exposes `/api/health`
- **No database, no ORM, no authentication, no third-party webhooks**

## Key Files
- `client/src/lib/config.ts` — Business info constants + image imports
- `client/src/pages/Home.tsx` — Hero, Before/After Gallery, Reviews, Value Props, Services, CTA
- `client/src/pages/Services.tsx` — Services detail page
- `client/src/pages/About.tsx` — About page
- `client/src/pages/Contact.tsx` — Static contact info cards (no form)
- `client/src/components/Navigation.tsx` — Dark navbar with logo
- `client/src/components/Footer.tsx` — Footer with logo, contact info, hours
- `server/index.ts` — Express server entry point (reads PORT from env, fallback 5000)
- `server/routes.ts` — Only `/api/health` endpoint
- `railway.toml` — Railway deployment config (build + start commands)
- `.env.example` — Only `NODE_ENV=production` required

## Color Scheme
- Green accents: `green-600`
- Dark navbar: `bg-[#121212]`

## Deployment (Railway)
- Build: `npm run build`
- Start: `npm run start` (`node dist/index.cjs`)
- Required env vars: `NODE_ENV=production` only
- PORT is read from `process.env.PORT` with fallback to 5000
