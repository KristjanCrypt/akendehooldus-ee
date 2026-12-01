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
- No UI framework, no CSS framework, no runtime data fetching

Self-hosted variable font: Inter Tight (SIL Open Font License, see
`public/fonts/OFL.txt`).

## Structure

```
spec/SPEC.md                  frozen brief (do not edit)
src/
  content/site.ts             single typed source of copy + contact data
  layouts/Base.astro          document shell: meta, hreflang, nav, menu, footer
  components/
    Nav.astro                 fixed nav: wordmark, menu trigger, ET/EN/FI
    Menu.astro                fullscreen menu overlay
    Hero.astro                full-viewport media, headline, CTAs, scroll hint
    Brand.astro               glass/reflection transition moment
    Services.astro            editorial service list (no card grid)
    Fenestra.astro            standalone "Fenestra akende ainuhooldaja" panel
    Work.astro                staggered macro story grid
    FinalCta.astro            "Teeme teie aknad korda." + phone CTA
    Footer.astro              contact + labelled company-data placeholders
  pages/
    index.astro               ET  → /
    en/index.astro            EN  → /en/  ([TRANSLATION PENDING])
    fi/index.astro            FI  → /fi/  ([TRANSLATION PENDING])
  scripts/motion.ts           the only client entry point (see below)
  styles/global.css           design tokens + all section styles
public/
  fonts/                      self-hosted woff2 + licence
  media/                      placeholder plates, hero poster + hero loop
assets/film/                  source plates (not published; kept for reprocessing)
```

Section order on the homepage is fixed and mirrors the brief:
hero → brand transition → services → Fenestra → work detail → final CTA → footer.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve the build
```

Node 18+ (tested on Node 22). Nothing else is required to build.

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
scrolling (the final CTA points at `tel:` instead).

## Content policy

Only the supplied business facts are used:

- brand `akendehooldus.ee`, phone `+372 5633 4505`
- the five services, verbatim
- `Fenestra akende ainuhooldaja`

No testimonials, customer numbers, years of experience, addresses, completed
projects, guarantees, prices or registration data exist anywhere in `src/`.
Unknown company data is rendered as a visible `[PLACEHOLDER: …]` in the footer.
The Fenestra line is presented on its own so it does not narrow the service
scope. EN and FI routes exist and are linked from the language switcher, but
render `[TRANSLATION PENDING]` instead of machine-written copy.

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
- No contact form: the only supplied contact channel is the phone.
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
