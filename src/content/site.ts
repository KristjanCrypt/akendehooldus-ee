/**
 * Single typed source of truth for all page copy.
 *
 * Content policy (see spec/SPEC.md): only facts supplied by the client are
 * allowed here. Anything else is either omitted or an explicit, searchable
 * `[PLACEHOLDER: …]` marker.
 *
 * Three locales are populated: ET (client language), EN and FI (translations
 * of the same supplied facts — no new claims were introduced).
 */

export const SITE_URL = 'https://akendehooldus.ee';
export const BRAND = 'akendehooldus.ee';

/** Only contact detail the client supplied. Keep it in one place. */
const PHONE_DISPLAY = '+372 5633 4505';

export const PHONE = {
  display: PHONE_DISPLAY,
  /** Built from the display value so the dial string can never drift. */
  href: `tel:${PHONE_DISPLAY.replace(/\s/g, '')}`,
} as const;

export const TRANSLATION_PENDING = '[TRANSLATION PENDING]';

export type Locale = 'et' | 'en' | 'fi';

export interface LocaleLink {
  code: Locale;
  label: string;
  href: string;
}

export const LOCALES: readonly LocaleLink[] = [
  { code: 'et', label: 'ET', href: '/' },
  { code: 'en', label: 'EN', href: '/en/' },
  { code: 'fi', label: 'FI', href: '/fi/' },
] as const;

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  /** Service name exactly as supplied by the client. */
  name: string;
  image: string;
  alt: string;
}

export interface WorkItem {
  caption: string;
  image: string;
  alt: string;
  /** Vertical offset class for the staggered editorial grid. */
  offset?: boolean;
}

export interface FooterDetail {
  label: string;
  value: string;
}

export interface SiteContent {
  meta: { title: string; description: string };
  skipLink: string;
  nav: { menu: string; close: string; langLabel: string; links: NavLink[] };
  menu: { title: string; note: string };
  hero: {
    headline: string;
    headlineAccent?: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    poster: string;
    posterAlt: string;
    video: string;
  };
  brand: { line: string; caption: string; image: string; alt: string };
  services: { kicker: string; heading: string; items: ServiceItem[] };
  fenestra: { kicker: string; line: string };
  work: { kicker: string; heading: string; items: WorkItem[] };
  cta: { kicker: string; heading: string; button: string; note: string };
  footer: {
    contactLabel: string;
    menuLabel: string;
    langLabel: string;
    detailsLabel: string;
    details: FooterDetail[];
    copyright: string;
  };
}

/* --------------------------------------------------------------- images */

const IMG = {
  hero: '/media/hero-poster.jpg',
  video: '/media/hero-loop.mp4',
  brand: '/media/brand-glass.jpg',
  services: [
    '/media/service-01.jpg',
    '/media/service-02.jpg',
    '/media/service-03.jpg',
    '/media/service-04.jpg',
    '/media/service-05.jpg',
  ],
  work: [
    '/media/work-01.jpg',
    '/media/work-02.jpg',
    '/media/work-03.jpg',
    '/media/work-04.jpg',
  ],
} as const;

/* ------------------------------------------------------------------- et */

const et: SiteContent = {
  meta: {
    title: 'akendehooldus.ee — akende remont, hooldus ja reguleerimine',
    description:
      'Akende remont ja hooldus, akende reguleerimine, tihendite vahetus, klaaspakettide vahetus ja silikoonimistööd. Fenestra akende ainuhooldaja.',
  },
  skipLink: 'Sisu juurde',
  nav: {
    menu: 'Menüü',
    close: 'Sulge',
    langLabel: 'Keel',
    links: [
      { label: 'Teenused', href: '#services' },
      { label: 'Fenestra', href: '#fenestra' },
      { label: 'Töö detailid', href: '#work' },
      { label: 'Kontakt', href: '#contact' },
    ],
  },
  menu: {
    title: 'Menüü',
    note: 'Akende remont, hooldus ja reguleerimine.',
  },
  hero: {
    headline: 'AKNAD, MIS TÖÖTAVAD',
    headlineAccent: 'NAGU PEAVAD.',
    support: 'Akende remont, hooldus ja reguleerimine.',
    primaryCta: 'KÜSI PAKKUMIST',
    secondaryCta: 'VAATA TEENUSEID',
    scrollHint: 'Keri edasi',
    poster: IMG.hero,
    posterAlt:
      'Hämaras kaubik klaasmaja ees, märg kivitänav peegeldab akendest tulevat sooja valgust.',
    video: IMG.video,
  },
  brand: {
    line: 'Valgus läbi klaasi.',
    caption: 'akendehooldus.ee',
    image: IMG.brand,
    alt: 'Vihmapiisad aknaklaasil, taga paistab soe toavalgus.',
  },
  services: {
    kicker: 'Teenused',
    heading: 'Mida me akende juures teeme.',
    items: [
      {
        name: 'Akende remont ja hooldus',
        image: IMG.services[0],
        alt: 'Käsitööline reguleerib akna hinge kruvikeerajaga, väljas sinine hämarus.',
      },
      {
        name: 'Akende reguleerimine',
        image: IMG.services[1],
        alt: 'Akna sulgumismehhanism ja liigendid lähivõttes.',
      },
      {
        name: 'Tihendite vahetus',
        image: IMG.services[2],
        alt: 'Vana tihend asendatakse uue musta profiiliga, käed ja tööriist fookuses.',
      },
      {
        name: 'Klaaspakettide vahetus',
        image: IMG.services[3],
        alt: 'Uus klaaspakett tõstetakse raami, klaasis peegeldub sinine taevas.',
      },
      {
        name: 'Silikoonimistööd',
        image: IMG.services[4],
        alt: 'Silikoonipüstoliga tõmmatakse aknaraami serva ühtlane vuuk.',
      },
    ],
  },
  fenestra: {
    kicker: 'Fenestra',
    line: 'Fenestra akende ainuhooldaja',
  },
  work: {
    kicker: 'Töö detailid',
    heading: 'Lähemalt.',
    items: [
      {
        caption: 'Mehhanism',
        image: IMG.work[0],
        alt: 'Akna käepide ja alumiiniumraam hämaras, soe valgus seest.',
      },
      {
        caption: 'Tihend',
        image: IMG.work[1],
        alt: 'Vihmapiisad aknaklaasil, taga terav soe valgus.',
        offset: true,
      },
      {
        caption: 'Reguleerimine',
        image: IMG.work[2],
        alt: 'Aknaraami ja -laua detail värskelt tihendatud servaga.',
      },
      {
        caption: 'Klaas',
        image: IMG.work[3],
        alt: 'Klaasfassaad märjal terrassil, peegeldused ja udu.',
        offset: true,
      },
    ],
  },
  cta: {
    kicker: 'Kontakt',
    heading: 'Teeme teie aknad korda.',
    button: 'VÕTA ÜHENDUST',
    note: 'Helista',
  },
  footer: {
    contactLabel: 'Kontakt',
    menuLabel: 'Menüü',
    langLabel: 'Keel',
    detailsLabel: 'Ettevõtte andmed',
    details: [
      { label: 'Juriidiline nimi', value: '[PLACEHOLDER: juriidiline nimi]' },
      { label: 'Registrikood', value: '[PLACEHOLDER: registrikood]' },
      { label: 'Aadress', value: '[PLACEHOLDER: aadress]' },
      { label: 'E-post', value: '[PLACEHOLDER: e-post]' },
    ],
    copyright: '© akendehooldus.ee',
  },
};

/* ------------------------------------------------------------------- en */

const en: SiteContent = {
  meta: {
    title: 'akendehooldus.ee — window repair, maintenance and adjustment',
    description:
      'Window repair and maintenance, window adjustment, seal replacement, glazing unit replacement and silicone sealing works. The sole maintenance partner for Fenestra windows.',
  },
  skipLink: 'Skip to content',
  nav: {
    menu: 'Menu',
    close: 'Close',
    langLabel: 'Language',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Fenestra', href: '#fenestra' },
      { label: 'Work details', href: '#work' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  menu: {
    title: 'Menu',
    note: 'Window repair, maintenance and adjustment.',
  },
  hero: {
    headline: 'WINDOWS THAT WORK',
    headlineAccent: 'THE WAY THEY SHOULD.',
    support: 'Repair. Maintenance. Adjustment.',
    primaryCta: 'REQUEST A QUOTE',
    secondaryCta: 'VIEW SERVICES',
    scrollHint: 'Scroll',
    poster: IMG.hero,
    posterAlt:
      'A van in front of a glass house at dusk, the wet stone driveway reflecting warm light from the windows.',
    video: IMG.video,
  },
  brand: {
    line: 'Light through glass.',
    caption: 'akendehooldus.ee',
    image: IMG.brand,
    alt: 'Rain droplets on a window pane with warm interior light behind.',
  },
  services: {
    kicker: 'Services',
    heading: 'What we do to windows.',
    items: [
      {
        name: 'Window repair and maintenance',
        image: IMG.services[0],
        alt: 'A craftsman adjusting a window hinge with a screwdriver, blue dusk outside.',
      },
      {
        name: 'Window adjustment',
        image: IMG.services[1],
        alt: 'Close-up of a window closing mechanism and its fittings.',
      },
      {
        name: 'Seal replacement',
        image: IMG.services[2],
        alt: 'An old seal being replaced with a new black profile, hands and tool in focus.',
      },
      {
        name: 'Glazing unit replacement',
        image: IMG.services[3],
        alt: 'A new glazing unit lifted into the frame, blue sky reflected in the glass.',
      },
      {
        name: 'Silicone sealing works',
        image: IMG.services[4],
        alt: 'A silicone gun laying an even bead along the edge of a window frame.',
      },
    ],
  },
  fenestra: {
    kicker: 'Fenestra',
    line: 'The sole maintenance partner for Fenestra windows',
  },
  work: {
    kicker: 'Work details',
    heading: 'Closer.',
    items: [
      {
        caption: 'Mechanism',
        image: IMG.work[0],
        alt: 'Window handle and aluminium frame at dusk, warm light from inside.',
      },
      {
        caption: 'Seal',
        image: IMG.work[1],
        alt: 'Rain droplets on window glass with a sharp warm light behind.',
        offset: true,
      },
      {
        caption: 'Adjustment',
        image: IMG.work[2],
        alt: 'Detail of a window frame and sill with a freshly sealed edge.',
      },
      {
        caption: 'Glass',
        image: IMG.work[3],
        alt: 'Glass facade on a wet terrace, reflections and mist.',
        offset: true,
      },
    ],
  },
  cta: {
    kicker: 'Contact',
    heading: "Let's put your windows right.",
    button: 'GET IN TOUCH',
    note: 'Call',
  },
  footer: {
    contactLabel: 'Contact',
    menuLabel: 'Menu',
    langLabel: 'Language',
    detailsLabel: 'Company details',
    details: [
      { label: 'Legal name', value: '[PLACEHOLDER: legal name]' },
      { label: 'Registration code', value: '[PLACEHOLDER: registration code]' },
      { label: 'Address', value: '[PLACEHOLDER: address]' },
      { label: 'E-mail', value: '[PLACEHOLDER: e-mail]' },
    ],
    copyright: '© akendehooldus.ee',
  },
};

/* ------------------------------------------------------------------- fi */

const fi: SiteContent = {
  meta: {
    title: 'akendehooldus.ee — ikkunoiden korjaus, huolto ja säätö',
    description:
      'Ikkunoiden korjaus ja huolto, ikkunoiden säätö, tiivisteiden vaihto, eristyslasien vaihto ja silikonointityöt. Fenestra-ikkunoiden ainoa huoltaja.',
  },
  skipLink: 'Siirry sisältöön',
  nav: {
    menu: 'Valikko',
    close: 'Sulje',
    langLabel: 'Kieli',
    links: [
      { label: 'Palvelut', href: '#services' },
      { label: 'Fenestra', href: '#fenestra' },
      { label: 'Työn yksityiskohdat', href: '#work' },
      { label: 'Yhteystiedot', href: '#contact' },
    ],
  },
  menu: {
    title: 'Valikko',
    note: 'Ikkunoiden korjaus, huolto ja säätö.',
  },
  hero: {
    headline: 'IKKUNAT, JOTKA TOIMIVAT',
    headlineAccent: 'NIIN KUIN PITÄÄ.',
    support: 'Korjaus. Huolto. Säätö.',
    primaryCta: 'PYYDÄ TARJOUS',
    secondaryCta: 'KATSO PALVELUT',
    scrollHint: 'Vieritä',
    poster: IMG.hero,
    posterAlt:
      'Pakettiauto lasitalon edessä hämärässä, märkä kivipiha heijastaa ikkunoista tulevaa lämmintä valoa.',
    video: IMG.video,
  },
  brand: {
    line: 'Valoa lasin läpi.',
    caption: 'akendehooldus.ee',
    image: IMG.brand,
    alt: 'Sadepisaroita ikkunalasilla, takana lämmin sisävalo.',
  },
  services: {
    kicker: 'Palvelut',
    heading: 'Mitä teemme ikkunoille.',
    items: [
      {
        name: 'Ikkunoiden korjaus ja huolto',
        image: IMG.services[0],
        alt: 'Käsityöläinen säätää ikkunan saranaa ruuvimeisselillä, ulkona sininen hämärä.',
      },
      {
        name: 'Ikkunoiden säätö',
        image: IMG.services[1],
        alt: 'Lähikuva ikkunan sulkemismekanismista ja heloista.',
      },
      {
        name: 'Tiivisteiden vaihto',
        image: IMG.services[2],
        alt: 'Vanha tiiviste vaihdetaan uuteen mustaan profiiliin, kädet ja työkalu tarkennuksessa.',
      },
      {
        name: 'Eristyslasien vaihto',
        image: IMG.services[3],
        alt: 'Uusi lasielementti nostetaan karmiin, lasissa heijastuu sininen taivas.',
      },
      {
        name: 'Silikonointityöt',
        image: IMG.services[4],
        alt: 'Silikonipistoolilla vedetään tasainen sauma ikkunakehyksen reunaan.',
      },
    ],
  },
  fenestra: {
    kicker: 'Fenestra',
    line: 'Fenestra-ikkunoiden ainoa huoltaja',
  },
  work: {
    kicker: 'Työn yksityiskohdat',
    heading: 'Tarkemmin.',
    items: [
      {
        caption: 'Mekanismi',
        image: IMG.work[0],
        alt: 'Ikkunan kahva ja alumiinikehys hämärässä, lämmin valo sisältä.',
      },
      {
        caption: 'Tiiviste',
        image: IMG.work[1],
        alt: 'Sadepisaroita ikkunalasilla, takana terävä lämmin valo.',
        offset: true,
      },
      {
        caption: 'Säätö',
        image: IMG.work[2],
        alt: 'Yksityiskohta ikkunakehyksestä ja -laudasta vastatiivistettynä.',
      },
      {
        caption: 'Lasi',
        image: IMG.work[3],
        alt: 'Lasijulkisivu märällä terassilla, heijastuksia ja utua.',
        offset: true,
      },
    ],
  },
  cta: {
    kicker: 'Yhteystiedot',
    heading: 'Laitetaan ikkunasi kuntoon.',
    button: 'OTA YHTEYTTÄ',
    note: 'Soita',
  },
  footer: {
    contactLabel: 'Yhteystiedot',
    menuLabel: 'Valikko',
    langLabel: 'Kieli',
    detailsLabel: 'Yritystiedot',
    details: [
      { label: 'Virallinen nimi', value: '[PLACEHOLDER: virallinen nimi]' },
      { label: 'Y-tunnus', value: '[PLACEHOLDER: Y-tunnus]' },
      { label: 'Osoite', value: '[PLACEHOLDER: osoite]' },
      { label: 'Sähköposti', value: '[PLACEHOLDER: sähköposti]' },
    ],
    copyright: '© akendehooldus.ee',
  },
};

export const content: Record<Locale, SiteContent> = { et, en, fi };
