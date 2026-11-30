# RENOVA Objektservice – Website

Website for RENOVA Objektservice, built with Next.js 16 (App Router, TypeScript).

## Local development

```bash
npm install
cp .env.example .env.local   # fill in the SMTP details
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Environment variables

| Variable | Description |
| --- | --- |
| `SMTP_HOST` | SMTP server, e.g. `smtp.gmail.com` or `smtp.resend.com` |
| `SMTP_PORT` | usually `465` |
| `SMTP_USER` | Gmail address, or `resend` for Resend |
| `SMTP_PASS` | Gmail **App Password** (Google account → Security → 2-Step Verification → App passwords) or the Resend API key |
| `MAIL_TO` | recipient of inquiries (default `office@renova-objektservice.at`) |
| `MAIL_FROM` | optional sender; with Gmail the same address or a verified alias, with Resend an address on a verified domain (required) |

The privacy policy (Datenschutz 5.1 and 7) names Resend when `SMTP_HOST` contains `resend`, and
Google (Gmail) otherwise. The text is generated at build time, so redeploy after changing `SMTP_HOST`.

## Deployment

The site needs a Node.js server: the contact forms send email from API routes, so a static export is
not possible.

### Vercel (current setup)

1. Import the GitHub repository in Vercel (framework preset: Next.js, default build settings).
2. Under **Settings → Environment Variables**, add the variables above for Production (and Preview
   if forms should work there).
3. Under **Settings → Domains**, add `renova-objektservice.at` and `www.renova-objektservice.at`
   and point DNS to Vercel as shown there.
4. Every push to `main` deploys to production; other branches get preview URLs.

After changing environment variables, trigger a redeploy (**Deployments → Redeploy**).

### Own server (Node + nginx)

```bash
npm ci
npm run build
npm run start            # port 3000, use PORT=xxxx to change
```

Run it under a process manager (e.g. systemd or pm2) and put nginx in front of it for HTTPS and the
www → non-www redirect. Environment variables go in `.env.local` or the process environment.

### After deploying

- Analytics and Meta Pixel scripts only load in a production build on the domain from `SITE_URL`
  (`lib/site.ts`), never on `localhost` or `*.vercel.app`.
- Send one test inquiry through each form (`/kontakt/` and `/makler/`) and confirm it arrives.
- Submit `/sitemap.xml` in Google Search Console.

## Configuration

All in `lib/site.ts`:

- `SITE_URL` – canonical domain (also update `public/sitemap.xml` if it changes).
- `GA4_ID`, `META_PIXEL_ID` – analytics; an empty Meta ID turns the pixel off and removes it from the
  cookie banner and privacy policy.
- `GOOGLE_SITE_VERIFICATION` – Search Console verification code.
- `PARTNERPROGRAMM` – shows or hides the partner commission program on `/makler/`.
- `ANSPRECHPARTNERIN` – contact person on `/makler/`.

Before/after photos on `/makler/` are set in `VORHER_NACHHER` in `app/makler/page.tsx`.

## Project structure

```
app/                    pages, API routes (api/kontakt, api/objektmeldung), globals.css
components/             header, footer, forms, cookie banner, scroll effects
lib/                    site settings, service texts, SEO, analytics, mail
public/                 images, fonts, robots.txt, sitemap.xml
```

Every page must end with `<PageReady />` from `components/SiteEffects.tsx`, otherwise the scroll
effects don't start on it.

## Open items before going live

- Impressum: GISA number for Hausbetreuung and the WKO Fachgruppe are still missing.
- Legal check: Hausbetreuung only covers "einfache Reinigungstätigkeiten", but the site also offers
  Grundreinigung, Hotel-/Gastroreinigung, Wohnungssanierung and Entrümpelung.
- Legal check in Datenschutz:
  - data processing agreement with Vercel (3, 7); change the provider if hosting moves;
  - section 4a (Meta Pixel) before switching it on, then update the "Stand" date;
  - the "Objekt melden" part of 5.1 (the property address concerns third parties);
  - section 5.3: data processing agreements with n8n and Anthropic;
  - the US transfer wording "DPF bzw. Standardvertragsklauseln".
- Photo credits: if a stock license requires attribution, add it to the Bildnachweis in the Impressum.
