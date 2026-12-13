# WildWay Safari

"Discover the Wild." A marketing and enquiry website for jeep safaris from Dambulla, Sri Lanka.
Next.js (App Router, TypeScript) and Tailwind CSS v4. No backend: bookings go through WhatsApp or email.

> **Before first use:** this project was written without access to the npm registry, so
> `npm install` and `npm run build` have **not** been run on it. Run both first (see below) and fix
> anything they report before you deploy. There is also no `package-lock.json` yet.

## Setup

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then edit it
npm run dev                  # http://localhost:3000
```

Then check the production build:

```bash
npm run build
npm run lint
npm run typecheck
npm run format
```

Commit the generated `package-lock.json`.

**Security note (December 2026):** Next.js has announced a security release for 15 December 2026 on
the 16.5.x line. Run `npm update next eslint-config-next` on or after that date and redeploy.

## Environment variables

| Name                   | Required | Purpose                                                     |
| ---------------------- | -------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes      | Your live domain. Used for canonical URLs, sitemap, sharing |
| `NEXT_PUBLIC_GA_ID`    | No       | GA4 ID. Turns on analytics and `cta_click` events           |

## Editing content

Everything you are likely to change is in `src/data`.

| File         | What is in it                                                  |
| ------------ | -------------------------------------------------------------- |
| `site.ts`    | Phone, WhatsApp, email, social links, TripAdvisor figures      |
| `parks.ts`   | Park names, summaries, images, best-season months              |
| `safaris.ts` | Park page text and titles, **packages**, **combo tours**       |
| `faqs.ts`    | General questions and answers                                  |
| `reviews.ts` | Real reviews only                                              |
| `gallery.ts` | Gallery photos, sizes and alt text                             |

- Search the project for `[` inside `src/data` to find every placeholder.
- `bestMonths` uses numbers 1 to 12. Remove "(verify)" once you have confirmed them.
- FAQ answers containing `[` are shown on the page but left out of Google structured data.
- Page titles should stay under 60 characters and descriptions under 155.

## Adding photos

1. Replace a file in `public/images/...` with your photo, **keeping the same file name**.
2. Update its alt text (search for `TODO`). For gallery photos also set `width` and `height` in
   `gallery.ts` to the real pixel size.
3. Export as JPG, about 2000 px on the long edge. Next.js serves AVIF and WebP automatically.

Also replace `public/logo.png` (square, 512 x 512), `favicon.ico`, `apple-touch-icon.png`
(180 x 180) and `public/og/default-og.jpg` (1200 x 630). The logo here is a **placeholder**.

The social sharing image is `public/og/default-og.jpg`.

### Free photographs

Run `node get-photos.mjs` to replace every picture with a free Pexels or Unsplash photo. It keeps the
previous files in `photo-backup/` and lists the sources in `PHOTO-CREDITS.md`. Check each photo before
publishing. They are not your tours, so do not caption them as your jeeps, guests or a specific park.
Replace them with your own photos when you can.

## Deploying on Vercel

1. Push the folder to a GitHub repository.
2. On vercel.com choose **Add New, Project** and import it. The defaults are correct.
3. Add `NEXT_PUBLIC_SITE_URL` (and `NEXT_PUBLIC_GA_ID` if used) under Environment Variables.
4. Deploy, then add your domain under **Settings, Domains**.
5. Redeploy after changing environment variables.

## Notes on behaviour

- The intro plays once per browser session, lasts under 2 seconds, can be skipped, and is off for
  visitors who prefer reduced motion.
- Smooth scrolling (Lenis) runs only with a mouse or trackpad. Touch scrolling stays native.
- The pinned sideways park scroll needs a window at least 1024 x 700. Otherwise cards swipe.
- The booking form opens a prefilled message. The visitor still has to press send.
- If you turn on analytics for European visitors, add a cookie consent banner first.
- Robots and sitemap are generated at `/robots.txt` and `/sitemap.xml`.
