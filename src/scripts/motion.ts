/**
 * One client entry point for the whole site.
 *
 * Contract:
 *  - Content is fully visible with JavaScript disabled.
 *  - Under `prefers-reduced-motion: reduce` no GSAP/Lenis/ScrollTrigger code
 *    runs at all: no transforms, no smooth scrolling, no video autoplay.
 *  - Lenis is desktop-only; touch devices keep native scrolling and momentum.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopPointer = window.matchMedia('(min-width: 1024px) and (pointer: fine)');

let lenis: Lenis | null = null;
let introTimeline: gsap.core.Timeline | null = null;
let lenisTicker: ((time: number) => void) | null = null;
let introGuard = 0;

/* ------------------------------------------------------------------ menu */
function initMenu(): void {
  const trigger = document.querySelector<HTMLButtonElement>('[data-menu-trigger]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!trigger || !menu) return;

  const closeButton = menu.querySelector<HTMLButtonElement>('[data-menu-close]');
  const label = trigger.querySelector<HTMLElement>('[data-menu-label]');
  const openLabel = trigger.dataset.labelOpen ?? '';
  const closeLabel = trigger.dataset.labelClose ?? '';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Everything outside the overlay must leave the tab order while it is open.
  const pageRegions = Array.from(
    document.querySelectorAll<HTMLElement>('nav, main, footer, .skip'),
  );
  const setPageInert = (on: boolean): void => {
    pageRegions.forEach((region) => {
      region.inert = on;
    });
  };
  let isOpen = false;
  let closeTimer = 0;

  const setOpen = (next: boolean): void => {
    if (next === isOpen) return;
    isOpen = next;
    window.clearTimeout(closeTimer);

    trigger.setAttribute('aria-expanded', String(next));
    if (label) label.textContent = next ? closeLabel : openLabel;

    if (next) {
      menu.hidden = false;
      menu.setAttribute('aria-hidden', 'false');
      setPageInert(true);
      document.body.style.overflow = 'hidden';
      lenis?.stop();
      window.requestAnimationFrame(() => menu.classList.add('is-open'));
      window.setTimeout(() => closeButton?.focus({ preventScroll: true }), reduce ? 0 : 220);
    } else {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      setPageInert(false);
      document.body.style.overflow = '';
      lenis?.start();
      trigger.focus({ preventScroll: true });
      closeTimer = window.setTimeout(() => {
        if (!isOpen) menu.hidden = true;
      }, 480);
    }
  };

  trigger.addEventListener('click', () => setOpen(!isOpen));
  closeButton?.addEventListener('click', () => setOpen(false));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen) setOpen(false);
  });

  // Belt and braces: keep Tab cycling inside the overlay even where `inert`
  // is unsupported.
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !isOpen) return;
    const focusable = Array.from(
      menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
    ).filter((element) => element.offsetParent !== null);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

/* --------------------------------------------------------------- anchors */
function initAnchors(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    if (link.hasAttribute('data-quote-open')) return;
    link.addEventListener('click', (event) => {
      const hash = link.getAttribute('href');
      if (!hash || hash.length < 2) return;

      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;

      event.preventDefault();
      // Land below the fixed header, whatever its current height is.
      const header = document.querySelector<HTMLElement>('.nav');
      const clearance = (header?.getBoundingClientRect().height ?? 72) + 14;
      if (lenis) {
        lenis.scrollTo(target, { offset: -clearance, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      window.history.replaceState(null, '', hash);
    });
  });
}

/* ---------------------------------------------------------------- motion */
function initLenis(): void {
  if (!desktopPointer.matches) return;

  lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  lenisTicker = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(lenisTicker);
  gsap.ticker.lagSmoothing(0);
}

function initHeroIntro(): void {
  const items = gsap.utils.toArray<HTMLElement>('[data-hero-item]');

  if (!items.length) return;

  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
  introTimeline = timeline;

  if (items.length) {
    // Move, never hide: the headline and CTAs stay readable from first paint.
    timeline.from(items, { y: 24, duration: 0.9, stagger: 0.07 }, 0.05);
  }

  // Safety net: never leave the hero invisible if the timeline stalls.
  introGuard = window.setTimeout(() => {
    if (timeline.progress() < 0.99) timeline.progress(1);
  }, 4000);
}

function initReveals(): void {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
    gsap.from(element, {
      y: 30,
      autoAlpha: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true },
    });
  });
}

function initSceneMotion(): void {
  // Stills drift against the page: the frame stays put, the photograph moves.
  gsap.utils.toArray<HTMLElement>('[data-parallax-img]').forEach((image) => {
    const frame = image.closest('figure, .scene__media') ?? image;
    gsap.fromTo(
      image,
      { yPercent: -5, scale: 1.12 },
      {
        yPercent: 5,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      },
    );
  });

  // The still opens like a shutter as it enters, once, and never re-closes.
  gsap.utils.toArray<HTMLElement>('.scene__media').forEach((frame) => {
    gsap.fromTo(
      frame,
      { clipPath: 'inset(0% 0% 100% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.05,
        ease: 'power2.out',
        scrollTrigger: { trigger: frame, start: 'top 92%', once: true },
      },
    );
  });
}

function initDialogScrollLock(): void {
  // The quote dialog locks the page; Lenis has to stop as well, otherwise it
  // keeps pulling the background under the modal.
  document.addEventListener('quote:open', () => lenis?.stop());
  document.addEventListener('quote:close', () => lenis?.start());
}

function initContactBar(): void {
  const bar = document.querySelector<HTMLElement>('.contactbar');
  if (!bar) return;

  const buttons = gsap.utils.toArray<HTMLElement>('[data-bar-watch]');
  const form = document.querySelector<HTMLElement>('.quote');
  if (!buttons.length && !form) return;

  const visible = new Set<Element>();
  const sync = (): void => {
    bar.classList.toggle('is-hidden', visible.size > 0);
  };

  const watch = (element: Element, threshold: number): void => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        sync();
      },
      { threshold },
    );
    observer.observe(element);
  };

  // Buttons: hide once they are properly in view.
  buttons.forEach((button) => watch(button, 0.55));
  // The form itself: the bar would sit on the message field while typing,
  // so it steps aside as soon as the form is on screen.
  if (form) watch(form, 0.08);
}

function initParallax(): void {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
    const scroller = element.closest('section') ?? element;
    gsap.fromTo(
      element,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: scroller, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  gsap.to('[data-progress]', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
  });
}

function initNavState(): void {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  const update = (): void => {
    nav.classList.toggle('is-solid', window.scrollY > 28);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

function enhance(): void {
  root.dataset.motion = 'on';

  gsap.registerPlugin(ScrollTrigger);
  initLenis();
  initHeroIntro();
  initReveals();
  initSceneMotion();
  initParallax();
  initContactBar();
  initNavState();
  initAnchors();

  // Fonts change metrics; recalculate trigger positions once they are ready.
  void document.fonts?.ready.then(() => ScrollTrigger.refresh());

  // If the visitor flips the OS setting mid-session, drop every scroll effect,
  // stop the film and tear the intro timeline down instead of leaving it half-run.
  reduceMotion.addEventListener('change', (event) => {
    if (!event.matches) return;

    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    window.clearTimeout(introGuard);
    introTimeline?.kill();
    introTimeline = null;

    gsap.set('[data-reveal], [data-hero-item]', { clearProps: 'all' });
    document.querySelectorAll<HTMLElement>(
      '[data-parallax], [data-progress], .scene__media, [data-parallax-img]',
    ).forEach((element) => element.removeAttribute('style'));
    document.querySelector('.contactbar')?.classList.remove('is-hidden');

    if (lenisTicker) gsap.ticker.remove(lenisTicker);
    lenisTicker = null;
    lenis?.destroy();
    lenis = null;
    root.dataset.motion = 'off';
  });
}

initMenu();
initDialogScrollLock();

if (reduceMotion.matches) {
  root.dataset.motion = 'off';
  initAnchors();
  initNavState();
  initContactBar();
} else {
  enhance();
}
