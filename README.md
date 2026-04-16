# Warrior Landscaping Website

Production-ready informational website for Warrior Landscaping, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run lint
npm run build
```

## Project Structure

- `app/` App Router routes, metadata files, and the marketing route group
- `components/layout/` sticky header, footer, and branding shell
- `components/sections/` reusable homepage sections and CTA band
- `components/forms/` contact and estimate form UIs
- `components/ui/` buttons, cards, icons, section headings, and hero patterns
- `data/` reusable content objects for navigation, services, reviews, gallery, and service areas
- `lib/` shared types and utility helpers
- `public/images/` local placeholder SVGs for hero, services, gallery, and map visuals

## Replace Placeholder Business Info

- Phone number and email: `data/site.ts`
- Navigation and footer links: `data/navigation.ts`
- Reviews: `data/reviews.ts`
- Services: `data/services.ts`
- Gallery entries: `data/gallery.ts`
- Service area cities: `data/service-areas.ts`

## Replace Placeholder Images

- Hero / general visuals: `public/images/placeholders/`
- Service visuals: `public/images/services/`
- Gallery before/after sets: `public/images/gallery/`

You can keep the same file names and swap in real assets, or update the image paths in the relevant `data/` files.

## Environment Note

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` when you have the live domain so `sitemap.xml`, `robots.txt`, and metadata use the correct base URL.

## Future Expansion

The current structure is set up so the site can grow into:

- scheduling and lead routing
- CRM integrations
- quote workflow automation
- online payments
- customer accounts
- blog, FAQ, careers, and admin-managed content
