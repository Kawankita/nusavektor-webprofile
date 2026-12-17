# NusaVektor — B2B Company Profile

Bilingual (Bahasa Indonesia / English) company-profile website for the fictional B2B strategy and operations consultancy **NusaVektor (PT NusaVektor Konsultama)**. Built with the Next.js App Router, TypeScript, Tailwind CSS v4, Motion, GSAP + ScrollTrigger and Lenis.

**Live deployment:** <https://nusavektor-webprofile.vercel.app> · **Repository:** <https://github.com/Kawankita/nusavektor-webprofile>

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5.2 (App Router, Turbopack, React 19.3) |
| Styling | Tailwind CSS 4.3 (`@tailwindcss/turbopack`), CSS custom-property design tokens in `src/app/globals.css` |
| Type | Plus Jakarta Sans (display), Inter (body), JetBrains Mono (labels) via `next/font` |
| Motion | `motion` v15 (`motion/react`), `gsap` + ScrollTrigger, `lenis` (lazy-loaded) |
| Icons | `lucide-react` (`strokeWidth={1.5}`), custom inline brand SVGs in `src/components/ui/brand-icons.tsx` |
| Theme | `next-themes` (class strategy, `light` / `dark` / `system`) |
| Forms | `react-hook-form` + `zod` v4 + `@hookform/resolvers` |
| Email / spam | Resend REST API (optional), Cloudflare Turnstile (optional), in-memory rate limiter |
| Images | Local WebP assets with blur placeholders, dimensions in `src/lib/image-meta.json` |

## Routes

All public pages exist under both locales. `src/proxy.ts` redirects unprefixed paths to `/id/...` or `/en/...` using the `NEXT_LOCALE` cookie, then `Accept-Language`, then Indonesian as the default.

| Page | Indonesian | English |
| --- | --- | --- |
| Home | `/id` | `/en` |
| About | `/id/tentang-kami` | `/en/tentang-kami` |
| Services | `/id/layanan` | `/en/layanan` |
| Contact | `/id/kontak` | `/en/kontak` |
| Privacy Policy | `/id/kebijakan-privasi` | `/en/kebijakan-privasi` |
| Terms & Conditions | `/id/syarat-ketentuan` | `/en/syarat-ketentuan` |
| Unknown paths | any unmatched `/id/...` → localized 404 | any unmatched `/en/...` → localized 404 |

Other routes: `/api/contact` (POST), `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon.svg`.

## Features

- **Hero**: asymmetric bento layout, parallax warehouse photo, floating Jakarta–Surabaya–Medan office badge, inline contact popover, magnetic CTAs.
- **Trust strip**: 20+ years count-up, standards card (ISO 9001 · SOC 2 · Lean Six Sigma · ITIL), mini three-step workflow ticker.
- **Partners marquee**: duplicated logo marquee with pause/focus handling and previous/next arrow controls.
- **Services**: four selectable service cards drive a detail panel (description, SLA, deliverables, contact CTA that prefills `?layanan=<slug>`). Three add-on services open an accessible modal with Escape/backdrop close and scroll lock.
- **Live Jakarta hours widget**: real `Asia/Jakarta` clock, open / by-appointment / closed status and current weekday highlight, updated every 30 seconds.
- **Process stepper**: auto-advancing four-step walkthrough with progress bar, pause on hover/focus, manual selection, and a next button.
- **KPI strip**: scroll-triggered count-ups (approximate figures derived from the brief's reference data).
- **Team**: grayscale creative-team portraits that gain colour on hover, with roles and bios.
- **Header**: sticky glass bar, 2 px scroll-progress indicator, animated language pill (`layoutId`), theme toggle, full-screen mobile drawer with focus return.
- **Footer / floating actions**: sitemap, contact details, legal links, decorative wordmark, floating WhatsApp button.
- **Contact page**: validated bilingual form (name, company, business email, Indonesian phone, service interest, message, consent), Turnstile widget when configured, success state, three office hub cards, Google Maps embed and hours panel.
- **Accessibility**: skip link, semantic landmarks, focus-visible outlines, keyboard-operable controls, `aria-pressed` / `aria-expanded` / `aria-modal`, `prefers-reduced-motion` handling in CSS, GSAP, Motion and Lenis.

## Getting Started

Requirements: Node.js 20.9+ (developed on Node 26) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you will be redirected to `/id` (or `/en` depending on your browser language).

> Windows note: if PowerShell blocks `npm.ps1` because of the execution policy, run `npm.cmd run <script>` instead.

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Production build (all locale pages prerendered as SSG) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (flat config) |
| `npm run typecheck` | `tsc --noEmit` |

## Environment Variables

Copy `.env.example` to `.env.local`. Everything is optional for local demos.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical origin used in metadata, Open Graph, sitemap, robots and JSON-LD. If omitted on Vercel it falls back to `https://$VERCEL_PROJECT_PRODUCTION_URL` (or `VERCEL_URL`), and locally to `https://nusavektor.co.id`. Set it explicitly once a custom domain is connected. |
| `RESEND_API_KEY` | server | Enables sending contact submissions through Resend. When empty, the API accepts the request in **demo mode** (nothing is emailed). |
| `CONTACT_TO_EMAIL` | server | Inbox for new requests. Defaults to `hello@nusavektor.co.id`. |
| `CONTACT_FROM_EMAIL` | server | Verified Resend sender, e.g. `NusaVektor Website <website@nusavektor.id>`. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | public | Renders the Cloudflare Turnstile widget on the contact form. |
| `TURNSTILE_SECRET_KEY` | server | When set, `/api/contact` requires a valid Turnstile token. |

### Contact API (`POST /api/contact`)

1. Rate limit: 5 requests per IP per 10 minutes (`src/lib/rate-limit.ts`), returning `429` with `Retry-After`.
2. Parses and validates the JSON body with a Zod schema that includes the `locale` and defaultable honeypot/captcha fields (`422` with issue list on failure).
3. Verifies the Turnstile token when `TURNSTILE_SECRET_KEY` is configured (`400` on failure).
4. Sends a formatted HTML email through Resend when `RESEND_API_KEY` is set (`502` on delivery failure). Without a key the request succeeds in demo mode.
5. Returns `{ ok: true }`.

Body shape: `{ fullName, companyName, businessEmail, phone, serviceInterest, message, consent, captchaToken?, website?, locale }`.

The rate limiter is an in-memory Map, which is fine for a single Node process but is **not shared across serverless instances**; for production on Vercel use Upstash Redis / Vercel KV or an equivalent.

## SEO

- Per-page `generateMetadata` with localized title, description, canonical URL, `hreflang` alternates (`id`, `en`, `x-default`), Open Graph and Twitter cards.
- JSON-LD graph in the locale layout: `Organization`, `ProfessionalService` (LocalBusiness subtype with address, geo, opening hours) and `WebSite`.
- App Router metadata routes: `sitemap.ts` (12 localized URLs), `robots.ts`, `manifest.ts`.
- Localized 404 with `noindex, follow`, correct 404 status and per-locale title.
- Unknown routes are handled by `src/app/[locale]/[...rest]/page.tsx`; its layout supplies localized 404 metadata.
- `metadataBase` and production domain are derived from `NEXT_PUBLIC_SITE_URL`; replace the fictional domain before deploying.

## Performance Notes

Measured against the production build (`npm run build && npm run start`):

- **Desktop preset**: Performance 90–98, Accessibility 100, Best Practices 100, SEO 100 (Lighthouse 13). Early desktop run: LCP 0.5–0.8 s, TBT 70–240 ms, CLS ~0.
- **Mobile preset (simulated 4× CPU)**: Accessibility / Best Practices / SEO 100; Performance typically lands around 66–70 on this machine because React hydration plus GSAP/ScrollTrigger run inside the Lighthouse throttling window. TBT is the limiting metric.
- Lenis is loaded dynamically after hydration so it is not part of the initial JS payload. Below-the-fold contact-form/Zod code is only prefetched when the footer/contact links enter the viewport.
- Images are local WebP served through `next/image` with explicit dimensions and blur placeholders; fonts are self-hosted by `next/font`.
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) are sent for every route from `next.config.ts`; `X-Powered-By` is disabled.

## Project Structure

```text
src/
  app/
    [locale]/
      layout.tsx            root html/body, fonts, metadata, JSON-LD, chrome
      template.tsx          page transition
      page.tsx              home
      tentang-kami/         about
      layanan/              services
      kontak/               contact
      kebijakan-privasi/    privacy policy
      syarat-ketentuan/     terms
      not-found.tsx         localized 404 UI (client, reads pathname)
      [...rest]/            catch-all → notFound(), localized 404 metadata
    api/contact/route.ts    contact endpoint
    globals.css             design tokens, utilities, grain, marquee, reduced motion
    sitemap.ts robots.ts manifest.ts icon.svg
  components/
    contact/                contact form, Turnstile widget, map
    layout/                 header + drawer, footer, scroll progress, floating WhatsApp
    motion/                 Reveal, CountUp, ParallaxImage, Floating, Magnetic
    providers/              theme, i18n, Lenis/GSAP, MotionConfig
    sections/               hero, trust strip, marquee, services, process, KPI, CTA, page hero, FAQ, hours widget …
    ui/                     Button/ButtonLink, Logo, SectionLabel, ThemeToggle, LanguageSwitcher, brand icons
  i18n/
    config.ts               locales, labels, path mapping
    messages/id.json        all Indonesian copy
    messages/en.json        all English copy
  lib/                      site constants, validation, SEO, hours, rate limit, image metadata, utils
  proxy.ts                  locale redirect logic (Next 16 replacement for middleware.ts)
```

### Internationalization

A small custom dictionary system replaces a third-party i18n library: `src/i18n/messages/{id,en}.json` hold every string, the locale layout validates `[locale]` and passes `{ locale, dict }` into the client `I18nProvider`. The language switcher replaces the first path segment while preserving the query string and hash.

### Adding/Editing Content

- Copy: edit both `src/i18n/messages/id.json` and `en.json` (keep keys in sync).
- Contact details, offices, social links, WhatsApp number: `src/lib/site.ts`.
- Design tokens (canvas, surface, ink, brand, borders, anchor surfaces): `:root` and `.dark` blocks in `src/app/globals.css`.

Note on brand colours: `--brand-red` is used for filled surfaces, while `--brand-red-ink` is a slightly adjusted red reserved for text/icons so small red labels keep WCAG AA contrast on both light and dark surfaces (the original `#EF3B31` on dark failed at ~3.9:1 with white text).

### Analytics

GA4 is listed as a launch-phase item in the brief and is not wired in this repository; add the measurement ID before launch (`NEXT_PUBLIC_GA_ID` plus a consent-aware script, or Vercel Analytics).

## Assets & Photo Credits

- **Company identity**: NusaVektor, its address, registration data, phone numbers, clients, metrics, team members and certifications are **fictional** and were created for this brief.
- **Studio image** (`public/images/rack-studio.webp`): extracted from the attached HTML reference (`beranda_nusavektor_b2b.html`) and converted to WebP.
- **Stock photography** (`hero-operations.webp`, `process-line.webp`, `operations-floor.webp`, `team-arga.webp`, `team-nadia.webp`, `team-raka.webp`, `team-sinta.webp`): curated Unsplash photos downloaded locally, then resized and converted to WebP with `sharp`. The original files and source URLs were not kept in the repository; if you plan to publish widely, re-verify the Unsplash licence for each photo or replace them with licensed brand photography.
- **AI photo generation was not available**: the approved step of generating two editorial photos failed with an image-generation credential error (`Invalid credential`). The site therefore uses the attached studio image plus the curated stock photos above instead. Team portraits are stock models, not real NusaVektor employees.
- All other graphics (logo mark, icons, backgrounds, textures) are original SVG/CSS in the repository.

## Deployment

### GitHub

The repository is a standard Next.js project with `package-lock.json` committed, so it can be imported directly into Vercel or cloned and built anywhere with Node 20.9+.

```bash
git init -b main
git add .
git commit -m "Initial commit"
gh repo create <repo-name> --public --source=. --remote=origin --push
```

### Vercel

1. Create a Vercel account (Hobby plan is enough) at <https://vercel.com/signup>, ideally with **Continue with GitHub**.
2. Either import the GitHub repository at <https://vercel.com/new> (framework preset: Next.js, build command `npm run build`, install command `npm install`), or deploy from the CLI in this folder:

   ```bash
   npx vercel login
   npx vercel link
   npx vercel --prod
   ```

3. Add environment variables in Project Settings → Environment Variables (or `vercel env add`). At minimum set `NEXT_PUBLIC_SITE_URL` to the production URL (for example `https://<project>.vercel.app`) once the project exists; without it, Vercel builds derive the URL from `VERCEL_PROJECT_PRODUCTION_URL`. Add `RESEND_API_KEY` (+ `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) to actually deliver contact emails, and the Turnstile keys to enforce captcha.
4. Redeploy after changing environment variables because `NEXT_PUBLIC_*` values are inlined at build time.

Before launch replace the fictional `nusavektor.co.id` domain/data, configure a verified Resend sender, Turnstile keys, a shared rate-limit store and GA4.

## Known Limitations

- Contact submission is in demo mode unless `RESEND_API_KEY` is set.
- Rate limiting is per-process only.
- Google Maps is embedded through the keyless `output=embed` endpoint; the map is styled with a CSS filter in dark mode and requires network access to load.
- Lighthouse mobile performance is below the desktop target under simulated throttling (see Performance Notes).
