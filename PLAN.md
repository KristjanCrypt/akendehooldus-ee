## Riskiest technical decisions

- **Motion lifecycle.** Use one client-side TypeScript entry point to sync Lenis with GSAP ScrollTrigger. Skip both under `prefers-reduced-motion` and keep content visible by default. Use native scrolling on mobile to preserve touch and anchor behavior.
- **Hero media.** Make a local poster the baseline and layer optional muted, inline video over it. Set text contrast against the poster and test the layout with video missing and autoplay blocked.
- **Static locale routes.** Share one Astro layout and typed content structure across `/`, `/en/`, and `/fi/`. Populate Estonian only and give EN/FI visible `[TRANSLATION PENDING]` markers.
- **Responsive services.** Use a vertical editorial layout with large type and macro imagery. Enhance it with scroll reveals and avoid pinned or horizontal sequences that could clip content at 390 px.

## Build order

1. Scaffold Astro and TypeScript with the mandatory dependencies, static output, and three routes.
2. Build the Estonian page in the specified seven-section order. Add exact copy, all five service names, language links, and the clickable phone number. Route the offer CTA to the final contact section and the final CTA to the phone.
3. Establish mobile, tablet, and desktop layouts. Add replaceable local media, a hero poster, and lazy-loaded below-fold imagery.
4. Add restrained motion to the transition, services, and work detail. Verify anchor navigation and reduced-motion behavior.
5. Document setup, structure, status, missing assets, and next steps in README. Verify clean install, dev startup, static build, routes, section order, literal copy, contact data, no-video rendering, and zero horizontal overflow at 390 px.

## Ambiguities and likely failures

- The spec gives no offer-submission channel beyond the phone. The CTA mapping above assumes a phone-only prototype.
- The vehicle orange and final film are unspecified. Use a provisional orange token and replaceable local media.
- Keep the Fenestra line standalone so surrounding copy leaves service scope open.
- Long Estonian headings and animated media can cause overflow. Check the rendered page at 390 px with motion enabled and disabled.