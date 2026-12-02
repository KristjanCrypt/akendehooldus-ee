# akendehooldus.ee — cinematic prototype

First working prototype of a premium, cinematic website for the Estonian window
maintenance company **akendehooldus.ee**. The visual language is blue-hour
Scandinavian: graphite base, warm white type, glass/rain/reflection imagery and a
single orange accent borrowed from the company vehicle livery.

The site is deliberately built around film and typography rather than cards:
full-viewport media, editorial service rows, one warm light "dawn" section for
Fenestra, and macro stills for the work detail.

> This is a **prototype**. All imagery is a replaceable placeholder for the film
> that will be shot for the brand, and all copy is limited to the facts the
> client supplied. See [Status](#status) and [Missing assets](#missing-assets).

---

## Goal

A working first prototype that can be shown to the client and used as the
foundation for production: strong layout, a clear visual direction, a motion
foundation, three locale routes and a documented content model — without
inventing business facts.

## Stack

- **Astro 5** (static output, no adapter) + **TypeScript** (strict)
- **GSAP 3** + **ScrollTrigger** for scroll-driven motion
- **Lenis** for smooth scrolling (desktop only)
- **Modern CSS**: custom properties, `clamp()`, grid, `svh`, `overflow-x: clip`
- **Python 3 stdlib server** (`server/app.py`): serves `dist/` and handles
  `POST /api/quote` (SMTP). No third-party packages, no new services.
- No UI framework, no CSS framework

Self-hosted variable font: Inter Tight (SIL Open Font License, see
`public/fonts/OFL.txt`).

## Structure

```
spec/SPEC.md                  frozen brief (do not edit)
src/
  content/site.ts             single typed source of copy + contact data
  layouts/Base.astro          document shell: meta, hreflang, nav, footer
  components/
    Nav.astro                 fixed nav: wordmark, section links, ET/EN/FI
    Hero.astro                full-viewport media, headline, CTAs, scroll hint
    Services.astro            staged service scenes (alternating stills)
    QuoteForm.astro           quote request form (fields, files, states)
    Fenestra.astro            Fenestra maintenance info block (heading + line)
    PricesPreview.astro       home price teaser (3 rows from the price data)
    PartsPreview.astro        home spare-parts strip (4 products)
    PriceTable.astro          full price table for /hinnakiri
    ProductCard.astro         one catalogue entry with variants and an ask-about-fit button
    FinalCta.astro            contact section that hosts the quote form
    Footer.astro              contact + labelled company-data placeholders
  pages/
    index.astro               ET  → /
    en/index.astro            EN  → /en/  ([TRANSLATION PENDING])
    fi/index.astro            FI  → /fi/  ([TRANSLATION PENDING])
  content/form.ts             form labels, hints, errors and states (ET/EN/FI)
  content/prices.ts           the single source for every price and unit
  content/products.ts         eight Fenestra spare-part groups with real photos
  scripts/motion.ts           motion entry point (see below)
  scripts/quote.ts            form behaviour: validation, files, submit states
  styles/global.css           design tokens + all section styles
public/
  fonts/                      self-hosted woff2 + licence
  media/                      placeholder plates, hero poster + hero loop
server/app.py                 static + /api/quote (SMTP, validation, rate limit)
assets/generated/             generated source plates (not published)
```

Section order on the homepage is fixed and mirrors the brief:
hero → brand transition → services → Fenestra → work detail → final CTA → footer.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve the build (no form endpoint)
npm run serve      # python3 server/app.py — static + quote endpoint
```

Node 18+ (tested on Node 22) to build; Python 3.11+ to serve. Nothing else is
required.

## Motion

`src/scripts/motion.ts` is the single client entry point:

- Content is fully visible without JavaScript; the script only adds motion.
- With `prefers-reduced-motion: reduce`, **no** GSAP, ScrollTrigger, Lenis or
  video autoplay is initialised — content stays static and readable.
- Lenis smooth scrolling is enabled only for `min-width: 1024px` with a fine
  pointer, so touch devices keep native scrolling, momentum and anchor jumps.
- Hero video is loaded only on desktop (≥1024 px) and not when
  `navigator.connection.saveData` is set. The still poster is the baseline;
  the video fades in on `canplay` and is dropped if autoplay is blocked.
- A scroll-progress hairline, nav backdrop state and a `4 s` hero failsafe keep
  the page usable if a browser throttles animation frames.

Anchor links are intercepted so they work both with Lenis and with native
scrolling; the offset is read from the live header height, so `#quote` never
lands under the fixed nav.

## Quote form

Every “Küsi pakkumist” action (hero, van section, contact section, mobile bar)
opens the same `<dialog>` (`QuoteDialog.astro`) — the form is not on the page
until then. It is a native modal dialog, so the background is inert, focus is
trapped, Escape closes and the page scroll is locked while it is open.

- Opening never focuses a field (on phones that would raise the keyboard);
  focus lands on the close button.
- Closing with × or Escape restores the scroll position and returns focus to
  the button that opened it. Typed text and picked photos survive close/reopen
  within the session — nothing is written to storage. After a successful send
  the form is cleared on close.
- Clicking the backdrop does not close it.
- Mobile: full-screen, safe-area aware, sticky title bar.

- Fields: name, email, phone (required), location (optional), message
  (required, 800 chars, live counter), up to three photos.
- Photos: JPEG/PNG/WebP, 5 MB each, 12 MB total — enforced in the browser and
  again on the server (magic-byte check, not just the declared MIME type).
- `POST /api/quote` (multipart) validates everything, drops honeypot hits
  silently and allows 5 requests per IP per 10 minutes.
- The success panel appears **only** after SMTP accepted the message; a
  transport failure keeps the typed data and offers the phone number.
- Without SMTP configuration the endpoint answers `503 not_configured` and the
  form says so — it never fakes a success.

Mail settings live in `.env` (see `.env.example`, never committed):

| Variable | Meaning |
| --- | --- |
| `QUOTE_TO` | fixed recipient, server-side only (default `info@akendehooldus.ee`) |
| `QUOTE_FROM` | verified sender, e.g. `Akendehooldus <info@akendehooldus.ee>` |
| `SMTP_HOST` / `SMTP_PORT` | mailbox SMTP host and port |
| `SMTP_SECURITY` | `starttls` (587), `ssl` (465) or `none` (local testing) |
| `SMTP_USER` / `SMTP_PASS` | mailbox credentials |
| `PORT` / `HOST` | listen address (default `127.0.0.1:4321`) |
| `TRUST_PROXY=1` | trust `CF-Connecting-IP` (set when behind Cloudflare) |

The client's address goes to `Reply-To`; the `From` header is always the
company sender, so replies reach the customer directly.

## Content policy

Only the supplied business facts are used:

- brand `akendehooldus.ee`, phone `+372 5633 4505`
- the five services, verbatim
- `Fenestra akende hooldus ja remont` — an information heading, not a nav entry

No testimonials, customer numbers, years of experience, addresses, completed
projects, guarantees, prices or registration data exist anywhere in `src/`.
Nothing on the page claims an official Fenestra partnership or representation:
the Fenestra block only describes the maintenance and repair work, as real
HTML text under an `h2`. ET/EN/FI are all fully translated.

## Navigation

One page, so the header carries no menu overlay and no hamburger: on phones it
is the wordmark plus ET/EN/FI; from 900 px it adds *Teenused* and *Kontakt*.
The wordmark returns to the top (`#top`), the two links scroll with the fixed
header's height as offset (the same handler covers the hero's *Vaata teenuseid*
and the footer links). Fenestra appears in the page body as information, never
as a navigation item.

## Status

Working prototype, build passes, all seven sections present.

Verified:

- `npm install` and `npm run build` (static output, three pages)
- section order and all literal copy strings
- phone renders as a `tel:` link; footer placeholders visible
- 390 px viewport: no horizontal overflow
- reduced motion: no scroll-driven transforms, all content readable
- hero layout with video absent (poster only) and with autoplay blocked
- `/`, `/en/`, `/fi/` routes and language switcher links

Known limitations of the prototype:

- The hero loop is a slow push-in generated from the still, not real footage.
- Copy for EN/FI is intentionally missing.
- Mail sending needs mailbox credentials in `.env`; until then the form is
  honest about it and points to the phone.
- The footer company details are placeholders until the client supplies them.

## Missing assets

Everything in `public/media/` is a placeholder and should be replaced by the
brand film/photography:

| File | Intended final asset |
| --- | --- |
| `hero-poster.jpg` | hero film still (blue hour, glass facade, rain) |
| `hero-loop.mp4` | 6–10 s silent hero loop, ≤1080p, ≤3 MB, no audio |
| `brand-glass.jpg` | glass/reflection macro plate for the transition |
| `service-01…05.jpg` | macro stills for the five services |
| `work-01…04.jpg` | portrait macro stills: mechanism, seal, adjustment, glass |
| `og-placeholder.jpg` | 1200×630 social card with real brand framing |

Also still needed: final vehicle orange (currently `#e4571b`, provisional),
logo lock-up, real favicon, and the client's company details for the footer.

Every plate carries a small "PLACEHOLDER" label so it is never mistaken for
final media.

## Next steps

1. Shoot the hero film and macro stills; keep the same aspect ratios so no CSS
   changes are needed.
2. Confirm the vehicle orange and replace `--accent` in `global.css`.
3. Supply company details, then replace the footer placeholders and remove this
   dependency from `src/content/site.ts`.
4. Commission ET → EN/FI translations and populate the locale content instead of
   the pending markers.
5. Decide the offer channel (phone only today) before adding a form.
6. Add analytics and a cookie policy only if the client requires them.
7. Lighthouse pass on real media, then deploy `dist/` to static hosting.
