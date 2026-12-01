/**
 * Single typed source of truth for all page copy.
 *
 * Content policy: only facts supplied by the client are allowed here. Unknown
 * company details (legal name, registry code, address, e-mail) are not rendered
 * at all — see Footer.astro. No testimonials, years, prices or guarantees.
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
  /** One sentence: which problem the service solves. */
  description: string;
  image: string;
  alt: string;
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
  trust: {
    kicker: string;
    heading: string;
    text: string;
    cta: string;
    phoneNote: string;
    image: string;
    alt: string;
  };
  services: { kicker: string; heading: string; items: ServiceItem[] };
  fenestra: { kicker: string; line: string };
  cta: { kicker: string; heading: string; text: string; button: string; note: string };
  contactBar: { call: string; quote: string; label: string };
  footer: {
    contactLabel: string;
    menuLabel: string;
    langLabel: string;
    copyright: string;
    fenestraLine: string;
  };
}

/* --------------------------------------------------------------- images */

const IMG = {
  hero: '/media/hero-poster.jpg',
  video: '/media/hero-loop.mp4',
  van: '/media/van-real.jpg',
  services: [
    '/media/service-01.jpg',
    '/media/service-02.jpg',
    '/media/service-03.jpg',
    '/media/service-04.jpg',
    '/media/service-05.jpg',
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
  trust: {
    kicker: 'akendehooldus.ee',
    heading: 'Päris töö. Kohalik teenus.',
    text: 'Akende remont, hooldus ja reguleerimine. Küsi pakkumist ja lepime aja kokku.',
    cta: 'Küsi pakkumist',
    phoneNote: 'või helista',
    image: IMG.van,
    alt: 'Akendehooldus.ee tööbuss parklas: tume Volkswagen Transporter oranžide kirjadega „AKENDEHOOLDUS.EE“ ja telefoninumbriga.',
  },
  services: {
    kicker: 'Teenused',
    heading: 'Mida me akende juures teeme.',
    items: [
      {
        name: 'Akende remont ja hooldus',
        description: 'Kui aken ei sulgu, ei avane või jääb kinni, remondime ja hooldame selle.',
        image: IMG.services[0],
        alt: 'Käsitööline reguleerib akna hinge kruvikeerajaga, väljas sinine hämarus.',
      },
      {
        name: 'Akende reguleerimine',
        description:
          'Longanud aken ei sulgu enam tihedalt — reguleerime, kuni käib kergelt ja sulgub.',
        image: IMG.services[1],
        alt: 'Akna sulgumismehhanism ja liigendid lähivõttes.',
      },
      {
        name: 'Tihendite vahetus',
        description: 'Kulunud tihend laseb tuult ja vett sisse. Vahetame selle uue vastu.',
        image: IMG.services[2],
        alt: 'Vana tihend asendatakse uue musta profiiliga, käed ja tööriist fookuses.',
      },
      {
        name: 'Klaaspakettide vahetus',
        description: 'Udune või katkine klaas vahetatakse — raam jääb alles.',
        image: IMG.services[3],
        alt: 'Uus klaaspakett tõstetakse raami, klaasis peegeldub sinine taevas.',
      },
      {
        name: 'Silikoonimistööd',
        description: 'Prahindunud vuugid lasevad vett läbi. Teeme uued ja puhtad.',
        image: IMG.services[4],
        alt: 'Silikoonipüstoliga tõmmatakse aknaraami serva ühtlane vuuk.',
      },
    ],
  },
  fenestra: {
    kicker: 'Fenestra',
    line: 'Fenestra akende ainuhooldaja',
  },
  cta: {
    kicker: 'Kontakt',
    heading: 'Kas aken ei tööta nagu peab?',
    text: 'Helista või küsi pakkumist.',
    button: 'KÜSI PAKKUMIST',
    note: 'või helista',
  },
  contactBar: { call: 'Helista', quote: 'Küsi pakkumist', label: 'Kiirkontakt' },
  footer: {
    contactLabel: 'Kontakt',
    menuLabel: 'Menüü',
    langLabel: 'Keel',
    copyright: '© akendehooldus.ee',
    fenestraLine: 'Fenestra akende ainuhooldaja',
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
  trust: {
    kicker: 'akendehooldus.ee',
    heading: 'Real work. Local service.',
    text: 'Window repair, maintenance and adjustment. Ask for a quote and we will agree on a time.',
    cta: 'Request a quote',
    phoneNote: 'or call',
    image: IMG.van,
    alt: 'The akendehooldus.ee work van in a car park: a dark Volkswagen Transporter with orange lettering and a phone number.',
  },
  services: {
    kicker: 'Services',
    heading: 'What we do to windows.',
    items: [
      {
        name: 'Window repair and maintenance',
        description: 'If a window will not close, open or keeps sticking, we repair and maintain it.',
        image: IMG.services[0],
        alt: 'A craftsman adjusting a window hinge with a screwdriver, blue dusk outside.',
      },
      {
        name: 'Window adjustment',
        description: 'A window that has dropped no longer seals — we adjust it until it moves freely.',
        image: IMG.services[1],
        alt: 'Close-up of a window closing mechanism and its fittings.',
      },
      {
        name: 'Seal replacement',
        description: 'A worn seal lets in draughts and water. We replace it.',
        image: IMG.services[2],
        alt: 'An old seal being replaced with a new black profile, hands and tool in focus.',
      },
      {
        name: 'Glazing unit replacement',
        description: 'Fogged or broken glass is replaced; the frame stays.',
        image: IMG.services[3],
        alt: 'A new glazing unit lifted into the frame, blue sky reflected in the glass.',
      },
      {
        name: 'Silicone sealing works',
        description: 'Old joints let water through. We renew them.',
        image: IMG.services[4],
        alt: 'A silicone gun laying an even bead along the edge of a window frame.',
      },
    ],
  },
  fenestra: {
    kicker: 'Fenestra',
    line: 'The sole maintenance partner for Fenestra windows',
  },
  cta: {
    kicker: 'Contact',
    heading: 'Is a window not working as it should?',
    text: 'Call or ask for a quote.',
    button: 'REQUEST A QUOTE',
    note: 'or call',
  },
  contactBar: { call: 'Call', quote: 'Get a quote', label: 'Quick contact' },
  footer: {
    contactLabel: 'Contact',
    menuLabel: 'Menu',
    langLabel: 'Language',
    copyright: '© akendehooldus.ee',
    fenestraLine: 'The sole maintenance partner for Fenestra windows',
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
  trust: {
    kicker: 'akendehooldus.ee',
    heading: 'Oikeaa työtä. Paikallista palvelua.',
    text: 'Ikkunoiden korjaus, huolto ja säätö. Pyydä tarjous ja sovitaan aika.',
    cta: 'Pyydä tarjous',
    phoneNote: 'tai soita',
    image: IMG.van,
    alt: 'Akendehooldus.ee:n työpakettiauto parkkipaikalla: tumma Volkswagen Transporter, jossa on oranssit tekstit ja puhelinnumero.',
  },
  services: {
    kicker: 'Palvelut',
    heading: 'Mitä teemme ikkunoille.',
    items: [
      {
        name: 'Ikkunoiden korjaus ja huolto',
        description: 'Jos ikkuna ei sulkeudu, aukea tai jumittuu, korjaamme ja huollamme sen.',
        image: IMG.services[0],
        alt: 'Käsityöläinen säätää ikkunan saranaa ruuvimeisselillä, ulkona sininen hämärä.',
      },
      {
        name: 'Ikkunoiden säätö',
        description:
          'Painunut ikkuna ei enää sulkeudu tiiviisti — säädämme, kunnes se liikkuu kevyesti.',
        image: IMG.services[1],
        alt: 'Lähikuva ikkunan sulkemismekanismista ja heloista.',
      },
      {
        name: 'Tiivisteiden vaihto',
        description: 'Kulunut tiiviste päästää vetoa ja vettä sisään. Vaihdamme sen.',
        image: IMG.services[2],
        alt: 'Vanha tiiviste vaihdetaan uuteen mustaan profiiliin, kädet ja työkalu tarkennuksessa.',
      },
      {
        name: 'Eristyslasien vaihto',
        description: 'Huurtunut tai rikkoutunut lasi vaihdetaan — karmi jää paikalleen.',
        image: IMG.services[3],
        alt: 'Uusi lasielementti nostetaan karmiin, lasissa heijastuu sininen taivas.',
      },
      {
        name: 'Silikonointityöt',
        description: 'Vanhat saumat päästävät vettä läpi. Uusimme ne.',
        image: IMG.services[4],
        alt: 'Silikonipistoolilla vedetään tasainen sauma ikkunakehyksen reunaan.',
      },
    ],
  },
  fenestra: {
    kicker: 'Fenestra',
    line: 'Fenestra-ikkunoiden ainoa huoltaja',
  },
  cta: {
    kicker: 'Yhteystiedot',
    heading: 'Eikö ikkuna toimi niin kuin pitää?',
    text: 'Soita tai pyydä tarjous.',
    button: 'PYYDÄ TARJOUS',
    note: 'tai soita',
  },
  contactBar: { call: 'Soita', quote: 'Pyydä tarjous', label: 'Pikayhteys' },
  footer: {
    contactLabel: 'Yhteystiedot',
    menuLabel: 'Valikko',
    langLabel: 'Kieli',
    copyright: '© akendehooldus.ee',
    fenestraLine: 'Fenestra-ikkunoiden ainoa huoltaja',
  },
};

export const content: Record<Locale, SiteContent> = { et, en, fi };
