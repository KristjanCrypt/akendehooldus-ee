/**
 * Single typed source of truth for page copy (ET/EN/FI).
 *
 * Content policy: only facts published by the company are used here — brand,
 * services, company details (WINFIX OÜ, registry code, VAT number, contact
 * person), prices and spare parts. No testimonials, customer counts, guarantee
 * years, service areas or official partnership claims. The legal address is
 * deliberately not rendered: the sources disagree on it (see PROGRESS_REPORT).
 */

export const SITE_URL = 'https://akendehooldus.ee';
export const BRAND = 'akendehooldus.ee';

const PHONE_DISPLAY = '+372 5633 4505';

export const PHONE = {
  display: PHONE_DISPLAY,
  /** Built from the display value so the dial string can never drift. */
  href: `tel:${PHONE_DISPLAY.replace(/\s/g, '')}`,
} as const;

export const EMAIL = {
  display: 'info@akendehooldus.ee',
  href: 'mailto:info@akendehooldus.ee',
} as const;

export const COMPANY = {
  legalName: 'WINFIX OÜ',
  registryCode: '14297825',
  vat: 'EE102031537',
  contactName: 'Mihkel Tuisk',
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

/** Internal page paths, identical for every locale. */
export const PATHS = {
  home: { et: '/', en: '/en/', fi: '/fi/' },
  prices: { et: '/hinnakiri/', en: '/en/hinnakiri/', fi: '/fi/hinnakiri/' },
  parts: { et: '/tarvikud/', en: '/en/tarvikud/', fi: '/fi/tarvikud/' },
} as const;

export type NavKey = 'services' | 'prices' | 'parts' | 'contact';

export interface NavLink {
  key: NavKey;
  label: string;
}

export interface ServiceItem {
  /** Service name as the company publishes it. */
  name: string;
  /** The symptom the customer recognises. */
  problem: string;
  /** What we do about it. */
  description: string;
  /** Concrete jobs grouped under this service. */
  points: string[];
  image: string;
  alt: string;
}

interface PageIntro {
  meta: { title: string; description: string };
  kicker: string;
  heading: string;
  intro: string;
  note?: string;
}

export interface SiteContent {
  meta: { title: string; description: string };
  skipLink: string;
  nav: { langLabel: string; sectionLabel: string; links: NavLink[] };
  hero: {
    headline: string;
    headlineAccent?: string;
    support: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    poster: string;
    posterAlt: string;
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
  about: {
    kicker: string;
    heading: string;
    text: string;
    labels: { company: string; registry: string; vat: string; person: string; email: string };
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    types: string[];
    items: ServiceItem[];
  };
  fenestra: { kicker: string; heading: string; text: string };
  pricesPreview: { kicker: string; heading: string; text: string; cta: string };
  partsPreview: { kicker: string; heading: string; text: string; cta: string };
  cta: {
    kicker: string;
    heading: string;
    text: string;
    response: string;
    button: string;
    note: string;
    detailsLabel: string;
  };
  contactBar: { call: string; quote: string; label: string };
  footer: {
    contactLabel: string;
    menuLabel: string;
    langLabel: string;
    copyright: string;
    tagline: string;
    companyLine: string;
  };
  pages: {
    prices: PageIntro & {
      tableLabels: { service: string; price: string; condition: string };
      cta: string;
    };
    parts: PageIntro & {
      hint: string;
      backHome: string;
      work: {
        kicker: string;
        heading: string;
        text: string;
        alts: [string, string, string];
      };
    };
  };
}

/* --------------------------------------------------------------- images */

const IMG = {
  hero: '/media/hero-poster.jpg',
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
      'Puit-, puitalumiinium- ja plastikakende hooldus ja remont. Reguleerimine, tihendite ja klaaspakettide vahetus, sulused, lingid, silikoonimistööd. Hinnakiri ja Fenestra varuosad.',
  },
  skipLink: 'Sisu juurde',
  nav: {
    langLabel: 'Keel',
    sectionLabel: 'Sisulehed',
    links: [
      { key: 'services', label: 'Teenused' },
      { key: 'prices', label: 'Hinnakiri' },
      { key: 'parts', label: 'Tarvikud' },
      { key: 'contact', label: 'Kontakt' },
    ],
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
  about: {
    kicker: 'Meist',
    heading: 'WINFIX OÜ',
    text: 'Oleme ligi kümme aastat olnud seotud ettevõttega Fenestra AS ning teinud pidevalt hooldus- ja garantiitöid nii uutele kui ka üle 20 aasta vanustele Fenestra ja teiste tuntud puit- ning plastikaknatootjate akendele.',
    labels: {
      company: 'Ettevõte',
      registry: 'Registrikood',
      vat: 'KMKR',
      person: 'Hooldustehnik',
      email: 'E-post',
    },
  },
  services: {
    kicker: 'Teenused',
    heading: 'Mida me akende juures teeme.',
    intro:
      'Hooldame ja remondime puit-, puitalumiinium- ja plastikaknaid. Räägi, mis aknaga valesti on — leiame põhjuse ja teeme korda.',
    types: ['Puitaknad', 'Puitalumiiniumaknad', 'Plastikaknad'],
    items: [
      {
        name: 'Akende remont ja hooldus',
        problem: 'Aken käib raskelt, sulused on kuivad või link ei liigu korralikult.',
        description:
          'Õlitame sulused, vahetame kulunud mehhanismid ja tarvikud ning parandame puitraamide väiksemad kahjustused. Nii väldime olukorda, kus hooldamata aken lõpetab purunemisega.',
        points: [
          'suluste õlitamine',
          'suluste ja mehhanismide remont ning vahetus',
          'linkide ja tarvikute vahetus',
          'lükanduste rullikute vahetus',
          'puitraamide mõrade ja väiksemate kahjustuste parandamine',
        ],
        image: IMG.services[0],
        alt: 'Käsitööline reguleerib akna hinge kruvikeerajaga, väljas sinine hämarus.',
      },
      {
        name: 'Akende reguleerimine',
        problem: 'Aken või rõduuks ei sulgu tihedalt ja vajab sulgemisel jõudu.',
        description:
          'Reguleerime aknad ja rõduuksed uuesti paika, kuni need käivad kergelt ja sulguvad ühtlaselt. Longanud aken hakkab tihendit ja sulust koormama, seega tasub reguleerida enne, kui midagi katki läheb.',
        points: ['akende reguleerimine', 'rõduuste reguleerimine', 'sulgumise ja tiheduse kontroll'],
        image: IMG.services[1],
        alt: 'Käed reguleerivad akna hinge kuuskantvõtmega, soe pärastlõunavalgus.',
      },
      {
        name: 'Tihendite vahetus',
        problem: 'Tuul puhub sisse ja külm pääseb tihendite vahelt tuppa.',
        description:
          'Vahetame kulunud tihendid PVC-, puit- ja puitalumiiniumakendel. Tihendi tüüp ja hind täpsustatakse enne tööd, sest profiile on erinevaid.',
        points: ['PVC-akende tihendid', 'puitakende ja -uste tihendid', 'Fenestra akende tihendid'],
        image: IMG.services[2],
        alt: 'Käsitööline surub uut musta tihendit aknaraami soonde, loomulik päevavalgus.',
      },
      {
        name: 'Klaaspakettide vahetus',
        problem: 'Klaaspakett on udune, purunenud või ei hoia enam sooja.',
        description:
          'Vahetame klaaspaketi, raam jääb alles. Vajadusel mõõdistame klaasi kohapeal ning koostame kindlustusele defekteerimisakti ja hinnapakkumise. Kindlustushüvitise otsustab kindlustusselts.',
        points: ['mõõdistamine kohapeal', 'defekteerimisakt kindlustusele', 'hinnapakkumine kindlustusele'],
        image: IMG.services[3],
        alt: 'Uus klaaspakett tõstetakse raami, klaasis peegeldub sinine taevas.',
      },
      {
        name: 'Silikoonimistööd',
        problem: 'Vana silikoon on hallitanud ja vuuk laseb vett läbi.',
        description:
          'Eemaldame vana hallitanud silikooni ja paigaldame uue. Töötame tunnitasu alusel või kokkuleppel.',
        points: ['vana silikooni eemaldamine', 'uue vuugi paigaldamine'],
        image: IMG.services[4],
        alt: 'Silikoonipüstoliga tõmmatakse aknaraami serva ühtlane vuuk.',
      },
    ],
  },
  fenestra: {
    kicker: 'Teenus',
    heading: 'Fenestra akende hooldus ja remont',
    text: 'Hooldame ja reguleerime Fenestra aknaid ning vahetame kulunud tihendeid.',
  },
  pricesPreview: {
    kicker: 'Hinnakiri',
    heading: 'Hinnad, mis on enne tööd teada.',
    text: 'Kohaletulek Tallinnas ja lähiümbruses 40 €, esimese akna hooldus sisaldub. Iga järgmine avatav aknapool 10 €.',
    cta: 'VAATA HINNAKIRJA',
  },
  partsPreview: {
    kicker: 'Tarvikud',
    heading: 'Fenestra akende varuosad.',
    text: 'Tihendid, lingid, lukud ja pinnakilbid. Võrdle fotot oma akna detailiga ja küsi sobivust.',
    cta: 'VAATA KATALOOGI',
  },
  cta: {
    kicker: 'Kontakt',
    heading: 'Kas aken ei tööta nagu peab?',
    text: 'Kirjelda lühidalt probleemi ja lisa võimalusel foto.',
    response:
      'Kiire küsimuse korral helista. Tööpäeva jooksul ei pruugi me e-kirjadele kohe vastata.',
    button: 'KÜSI PAKKUMIST',
    note: 'või helista',
    detailsLabel: 'Ettevõtte andmed',
  },
  contactBar: { call: 'Helista', quote: 'Küsi pakkumist', label: 'Kiirkontakt' },
  footer: {
    contactLabel: 'Kontakt',
    menuLabel: 'Menüü',
    langLabel: 'Keel',
    copyright: '© akendehooldus.ee',
    tagline: 'Akende remont, hooldus ja reguleerimine.',
    companyLine: 'WINFIX OÜ · Registrikood 14297825 · KMKR EE102031537',
  },
  pages: {
    prices: {
      meta: {
        title: 'Hinnakiri — akendehooldus.ee',
        description:
          'Akende hoolduse, reguleerimise, tihendite ja klaaspakettide vahetuse hinnakiri. Kohaletulek Tallinnas ja lähiümbruses, kõikidele hindadele lisandub käibemaks.',
      },
      kicker: 'Hinnakiri',
      heading: 'Hinnakiri',
      intro: 'Teenuste ja tarvikute üldine hinnastus. Kõikidele hindadele lisandub käibemaks.',
      note: 'Kohaletuleku hind sisaldab esimese akna hooldust. Lõplik hind sõltub akna tüübist ja töö mahust.',
      tableLabels: { service: 'Teenus', price: 'Hind', condition: 'Tingimus' },
      cta: 'KÜSI PAKKUMIST',
    },
    parts: {
      meta: {
        title: 'Tarvikud — akendehooldus.ee',
        description:
          'Fenestra akende tihendid, lingid, lukud ja pinnakilbid. Võrdle tootefotot oma akna detailiga ja küsi sobivust.',
      },
      kicker: 'Tarvikud',
      heading: 'Akende tarvikud',
      intro:
        'Fenestra akende tihendid, lingid, lukud ja pinnakilbid. Võrdle tootefotot oma akna detailiga ja küsi sobivust.',
      hint: 'Lisa foto olemasolevast detailist, et saaksime sobivust täpsustada.',
      backHome: 'Avaleht',
      work: {
        kicker: 'Päris töölt',
        heading: 'Klaaspaketi vahetus',
        text: 'Raam tuleb lengist välja ja läheb trellidele. Uus pakett istub vana asemele, klaasi hoiavad vaakumtõstukid, ja raam läheb tagasi avasse.',
        alts: [
          'Klaaspakett paigaldatakse vanasse puitraami, klaasi hoiavad vaakumtõstukid.',
          'Töömees kannab klaaspaketiga raami paigalduskohani.',
          'Valmis klaaspakett seisab lengi kõrval enne paigaldamist.',
        ],
      },
    },
  },
};

/* ------------------------------------------------------------------- en */

const en: SiteContent = {
  meta: {
    title: 'akendehooldus.ee — window repair, maintenance and adjustment',
    description:
      'Maintenance and repair for wood, wood-aluminium and plastic windows. Adjustment, seals, glazing units, locks, handles and silicone works. Price list and Fenestra spare parts.',
  },
  skipLink: 'Skip to content',
  nav: {
    langLabel: 'Language',
    sectionLabel: 'Sections',
    links: [
      { key: 'services', label: 'Services' },
      { key: 'prices', label: 'Prices' },
      { key: 'parts', label: 'Parts' },
      { key: 'contact', label: 'Contact' },
    ],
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
  about: {
    kicker: 'About',
    heading: 'WINFIX OÜ',
    text: 'We have worked with Fenestra AS for nearly ten years, carrying out maintenance and warranty work on Fenestra windows — both new and over 20 years old — as well as on windows from other well-known wood and plastic window manufacturers.',
    labels: {
      company: 'Company',
      registry: 'Registry code',
      vat: 'VAT no.',
      person: 'Service technician',
      email: 'E-mail',
    },
  },
  services: {
    kicker: 'Services',
    heading: 'What we do to windows.',
    intro:
      'We service and repair wood, wood-aluminium and plastic windows. Tell us what the window does wrong — we find the cause and fix it.',
    types: ['Wooden windows', 'Wood-aluminium windows', 'Plastic windows'],
    items: [
      {
        name: 'Window repair and maintenance',
        problem: 'The window moves heavily, the locks are dry or the handle no longer turns properly.',
        description:
          'We oil the locks, replace worn mechanisms and parts, and repair minor damage in wooden frames — before an unserviced window ends up breaking.',
        points: [
          'oiling locks',
          'repair and replacement of locks and mechanisms',
          'replacing handles and hardware',
          'replacing sliding door rollers',
          'repairing cracks and minor damage in wooden frames',
        ],
        image: IMG.services[0],
        alt: 'A craftsman adjusting a window hinge with a screwdriver, blue dusk outside.',
      },
      {
        name: 'Window adjustment',
        problem: 'The window or balcony door no longer closes tightly and needs force to shut.',
        description:
          'We adjust windows and balcony doors until they move freely and close evenly. A dropped window strains the seal and the lock, so adjusting it early prevents bigger damage.',
        points: ['adjusting windows', 'adjusting balcony doors', 'checking closure and tightness'],
        image: IMG.services[1],
        alt: 'Hands adjusting a window hinge with a hex key in warm afternoon light.',
      },
      {
        name: 'Seal replacement',
        problem: 'Draughts come in and cold air gets through the seals.',
        description:
          'We replace worn seals on PVC, wooden and wood-aluminium windows. The seal type and price are confirmed before the work, because profiles differ.',
        points: ['PVC window seals', 'wooden window and door seals', 'Fenestra window seals'],
        image: IMG.services[2],
        alt: 'A craftsman pressing a new black gasket into the frame groove in daylight.',
      },
      {
        name: 'Glazing unit replacement',
        problem: 'The glazing unit is foggy, broken or no longer keeps the heat in.',
        description:
          'We replace the glazing unit and keep the frame. When needed we measure on site and prepare a defect report and a quote for the insurer. The insurance decision is made by the insurer.',
        points: ['measuring on site', 'defect report for the insurer', 'quote for the insurer'],
        image: IMG.services[3],
        alt: 'A new glazing unit lifted into the frame, blue sky reflected in the glass.',
      },
      {
        name: 'Silicone sealing works',
        problem: 'The old silicone has gone mouldy and the joint lets water through.',
        description:
          'We remove the old mouldy silicone and install new. Work is charged hourly or by agreement.',
        points: ['removing old silicone', 'installing the new joint'],
        image: IMG.services[4],
        alt: 'A silicone gun laying an even bead along the edge of a window frame.',
      },
    ],
  },
  fenestra: {
    kicker: 'Service',
    heading: 'Fenestra window maintenance and repair',
    text: 'We service and adjust Fenestra windows and replace worn seals.',
  },
  pricesPreview: {
    kicker: 'Prices',
    heading: 'Prices you know before the work starts.',
    text: 'Call-out in Tallinn and the surrounding area is €40 and includes the first window. Each further openable sash is €10.',
    cta: 'VIEW THE PRICE LIST',
  },
  partsPreview: {
    kicker: 'Parts',
    heading: 'Spare parts for Fenestra windows.',
    text: 'Seals, handles, locks and cover caps. Compare the photo with the part on your window and ask about fit.',
    cta: 'VIEW THE CATALOGUE',
  },
  cta: {
    kicker: 'Contact',
    heading: 'Is a window not working as it should?',
    text: 'Describe the problem briefly and attach a photo if you can.',
    response:
      'For a quick question, call. During the working day we may not answer e-mails straight away.',
    button: 'REQUEST A QUOTE',
    note: 'or call',
    detailsLabel: 'Company details',
  },
  contactBar: { call: 'Call', quote: 'Get a quote', label: 'Quick contact' },
  footer: {
    contactLabel: 'Contact',
    menuLabel: 'Menu',
    langLabel: 'Language',
    copyright: '© akendehooldus.ee',
    tagline: 'Window repair, maintenance and adjustment.',
    companyLine: 'WINFIX OÜ · Registry code 14297825 · VAT EE102031537',
  },
  pages: {
    prices: {
      meta: {
        title: 'Price list — akendehooldus.ee',
        description:
          'Prices for window servicing, adjustment, seals and glazing unit replacement. Call-out in Tallinn and the surrounding area; VAT is added to all prices.',
      },
      kicker: 'Prices',
      heading: 'Price list',
      intro: 'General pricing for services and parts. VAT is added to all prices.',
      note: 'The call-out includes servicing of the first window. The final price depends on the window type and the work needed.',
      tableLabels: { service: 'Service', price: 'Price', condition: 'Condition' },
      cta: 'REQUEST A QUOTE',
    },
    parts: {
      meta: {
        title: 'Parts — akendehooldus.ee',
        description:
          'Seals, handles, locks and cover caps for Fenestra windows. Compare the product photo with the part on your window and ask about fit.',
      },
      kicker: 'Parts',
      heading: 'Window parts',
      intro:
        'Seals, handles, locks and cover caps for Fenestra windows. Compare the product photo with the part on your window and ask about fit.',
      hint: 'Attach a photo of the existing part so we can confirm the fit.',
      backHome: 'Home',
      work: {
        kicker: 'From the job',
        heading: 'Glass unit replacement',
        text: 'The sash comes out of the frame and onto trestles. The new unit takes the old one’s place, lifted with suction cups, and the frame goes back into the opening.',
        alts: [
          'A new glass unit being fitted into the old timber sash, held by suction cups.',
          'A technician carrying a sash with a new glass unit to the opening.',
          'The finished glass unit standing next to the frame before fitting.',
        ],
      },
    },
  },
};

/* ------------------------------------------------------------------- fi */

const fi: SiteContent = {
  meta: {
    title: 'akendehooldus.ee — ikkunoiden korjaus, huolto ja säätö',
    description:
      'Puiset, puu-alumiiniset ja muoviset ikkunat: huolto ja korjaus. Säätö, tiivisteet, lasipaketit, lukot, kahvat ja silikonointityöt. Hinnasto ja Fenestra-varaosat.',
  },
  skipLink: 'Siirry sisältöön',
  nav: {
    langLabel: 'Kieli',
    sectionLabel: 'Osiot',
    links: [
      { key: 'services', label: 'Palvelut' },
      { key: 'prices', label: 'Hinnasto' },
      { key: 'parts', label: 'Osat' },
      { key: 'contact', label: 'Yhteystiedot' },
    ],
  },
  hero: {
    headline: 'IKKUNAT, JOTKA TOIMIVAT',
    headlineAccent: 'NIIN KUIN PITÄÄ.',
    support: 'Ikkunoiden korjaus, huolto ja säätö.',
    primaryCta: 'PYYDÄ TARJOUS',
    secondaryCta: 'KATSO PALVELUT',
    scrollHint: 'Vieritä',
    poster: IMG.hero,
    posterAlt:
      'Pakettiauto lasitalon edessä hämärässä, märkä kivipiha heijastaa ikkunoista tulevaa lämmintä valoa.',
  },
  trust: {
    kicker: 'akendehooldus.ee',
    heading: 'Oikeaa työtä. Paikallista palvelua.',
    text: 'Ikkunoiden korjaus, huolto ja säätö. Pyydä tarjous, niin sovimme ajan.',
    cta: 'Pyydä tarjous',
    phoneNote: 'tai soita',
    image: IMG.van,
    alt: 'Akendehooldus.ee:n työpakettiauto pysäköintialueella: tumma Volkswagen Transporter, jossa oranssit tekstit ja puhelinnumero.',
  },
  about: {
    kicker: 'Meistä',
    heading: 'WINFIX OÜ',
    text: 'Olemme olleet lähes kymmenen vuotta tekemisissä Fenestra AS:n kanssa ja tehneet jatkuvasti huolto- ja takuutöitä sekä uusille että yli 20 vuotta vanhoille Fenestra-ikkunoille ja muiden tunnettujen puu- ja muovi-ikkunavalmistajien ikkunoille.',
    labels: {
      company: 'Yritys',
      registry: 'Y-tunnus',
      vat: 'ALV-numero',
      person: 'Huoltoteknikko',
      email: 'Sähköposti',
    },
  },
  services: {
    kicker: 'Palvelut',
    heading: 'Mitä ikkunoille tehdään.',
    intro:
      'Huollamme ja korjaamme puisia, puu-alumiinisia ja muovisia ikkunoita. Kerro, mikä ikkunassa on vialla — etsimme syyn ja korjaamme sen.',
    types: ['Puiset ikkunat', 'Puu-alumiiniset ikkunat', 'Muovi-ikkunat'],
    items: [
      {
        name: 'Ikkunoiden korjaus ja huolto',
        problem: 'Ikkuna liikkuu raskaasti, lukot ovat kuivia tai kahva ei enää käänny kunnolla.',
        description:
          'Öljyämme lukot, vaihdamme kuluneet mekanismit ja osat sekä korjaamme puisten puitteiden pienet vauriot — ennen kuin huoltamaton ikkuna hajoaa.',
        points: [
          'lukkojen öljyäminen',
          'lukkojen ja mekanismien korjaus sekä vaihto',
          'kahvojen ja helojen vaihto',
          'liukuovien rullien vaihto',
          'puisten puitteiden halkeamien ja pienvaurioiden korjaus',
        ],
        image: IMG.services[0],
        alt: 'Käsityöläinen säätää ikkunan saranaa ruuvimeisselillä, ulkona sininen hämärä.',
      },
      {
        name: 'Ikkunoiden säätö',
        problem: 'Ikkuna tai parvekeovi ei sulkeudu tiiviisti ja vaatii voimaa.',
        description:
          'Säädämme ikkunat ja parvekeovet kohdalleen niin, että ne liikkuvat kevyesti ja sulkeutuvat tasaisesti. Painunut ikkuna rasittaa tiivistettä ja lukkoa, joten säätö ajoissa estää isomman vaurion.',
        points: ['ikkunoiden säätö', 'parvekeovien säätö', 'sulkeutumisen ja tiiviyden tarkistus'],
        image: IMG.services[1],
        alt: 'Kädet säätävät ikkunan saranaa kuusiokoloavaimella lämpimässä iltapäivänvalossa.',
      },
      {
        name: 'Tiivisteiden vaihto',
        problem: 'Veto käy sisään ja kylmä ilma tulee tiivisteiden välistä.',
        description:
          'Vaihdamme kuluneet tiivisteet PVC-, puu- ja puu-alumiini-ikkunoihin. Tiivisteen tyyppi ja hinta vahvistetaan ennen työtä, koska profiileja on erilaisia.',
        points: [
          'PVC-ikkunoiden tiivisteet',
          'puu-ikkunoiden ja -ovien tiivisteet',
          'Fenestra-ikkunoiden tiivisteet',
        ],
        image: IMG.services[2],
        alt: 'Käsityöläinen painaa uutta mustaa tiivistettä karmin uraan luonnonvalossa.',
      },
      {
        name: 'Lasipakettien vaihto',
        problem: 'Lasipaketti on huuruinen, rikki tai ei pidä enää lämpöä.',
        description:
          'Vaihdamme lasipaketin, kehys jää paikalleen. Tarvittaessa mittaamme paikan päällä ja laadimme vakuutusyhtiölle vauriokartoituksen ja tarjouksen. Korvauksesta päättää vakuutusyhtiö.',
        points: ['mittaus paikan päällä', 'vauriokartoitus vakuutusyhtiölle', 'tarjous vakuutusyhtiölle'],
        image: IMG.services[3],
        alt: 'Uusi lasipaketti nostetaan kehykseen, lasissa heijastuu sininen taivas.',
      },
      {
        name: 'Silikonointityöt',
        problem: 'Vanha silikoni on homehtunut ja sauma vuotaa vettä.',
        description:
          'Poistamme vanhan homehtuneen silikonin ja asennamme uuden. Työ tehdään tuntihinnalla tai sopimuksen mukaan.',
        points: ['vanhan silikonin poisto', 'uuden sauman asennus'],
        image: IMG.services[4],
        alt: 'Silikonipistoolilla vedetään tasainen sauma ikkunakehyksen reunaan.',
      },
    ],
  },
  fenestra: {
    kicker: 'Palvelu',
    heading: 'Fenestra-ikkunoiden huolto ja korjaus',
    text: 'Huollamme ja säädämme Fenestra-ikkunoita sekä vaihdamme kuluneet tiivisteet.',
  },
  pricesPreview: {
    kicker: 'Hinnasto',
    heading: 'Hinnat, jotka tiedät ennen työtä.',
    text: 'Käynti Tallinnassa ja lähialueella 40 €, ensimmäisen ikkunan huolto sisältyy. Jokainen seuraava avattava ikkunapuolisko 10 €.',
    cta: 'KATSO HINNASTO',
  },
  partsPreview: {
    kicker: 'Osat',
    heading: 'Fenestra-ikkunoiden varaosat.',
    text: 'Tiivisteet, kahvat, lukot ja peitelevyt. Vertaa kuvaa ikkunasi osaan ja kysy sopivuutta.',
    cta: 'KATSO LUETTELO',
  },
  cta: {
    kicker: 'Yhteystiedot',
    heading: 'Eikö ikkuna toimi niin kuin pitää?',
    text: 'Kuvaile ongelma lyhyesti ja lisää halutessasi kuva.',
    response:
      'Nopeassa kysymyksessä soita. Työpäivän aikana emme välttämättä vastaa sähköposteihin heti.',
    button: 'PYYDÄ TARJOUS',
    note: 'tai soita',
    detailsLabel: 'Yrityksen tiedot',
  },
  contactBar: { call: 'Soita', quote: 'Pyydä tarjous', label: 'Pikayhteys' },
  footer: {
    contactLabel: 'Yhteystiedot',
    menuLabel: 'Valikko',
    langLabel: 'Kieli',
    copyright: '© akendehooldus.ee',
    tagline: 'Ikkunoiden korjaus, huolto ja säätö.',
    companyLine: 'WINFIX OÜ · Y-tunnus 14297825 · ALV EE102031537',
  },
  pages: {
    prices: {
      meta: {
        title: 'Hinnasto — akendehooldus.ee',
        description:
          'Ikkunoiden huollon, säädön, tiivisteiden ja lasipakettien vaihdon hinnasto. Käynti Tallinnassa ja lähialueella, kaikkiin hintoihin lisätään arvonlisävero.',
      },
      kicker: 'Hinnasto',
      heading: 'Hinnasto',
      intro: 'Palveluiden ja osien yleishinnasto. Kaikkiin hintoihin lisätään arvonlisävero.',
      note: 'Käynnin hinta sisältää ensimmäisen ikkunan huollon. Lopullinen hinta riippuu ikkunatyypistä ja työn laajuudesta.',
      tableLabels: { service: 'Palvelu', price: 'Hinta', condition: 'Ehdot' },
      cta: 'PYYDÄ TARJOUS',
    },
    parts: {
      meta: {
        title: 'Osat — akendehooldus.ee',
        description:
          'Fenestra-ikkunoiden tiivisteet, kahvat, lukot ja peitelevyt. Vertaa tuotekuvaa ikkunasi osaan ja kysy sopivuutta.',
      },
      kicker: 'Osat',
      heading: 'Ikkunoiden osat',
      intro:
        'Fenestra-ikkunoiden tiivisteet, kahvat, lukot ja peitelevyt. Vertaa tuotekuvaa ikkunasi osaan ja kysy sopivuutta.',
      hint: 'Lisää kuva olemassa olevasta osasta, jotta voimme varmistaa sopivuuden.',
      backHome: 'Etusivu',
      work: {
        kicker: 'Suoraan työmaalta',
        heading: 'Lasielementin vaihto',
        text: 'Puite irtoaa karmista ja nostetaan pukkien päälle. Uusi elementti asettuu vanhan tilalle imukuppien varassa, ja puite palaa aukkoon.',
        alts: [
          'Uusi lasielementti asennetaan vanhaan puitekehykseen imukuppien varassa.',
          'Asentaja kantaa lasielementillä varustettua puitekehystä asennuspaikalle.',
          'Valmis lasielementti seisoo karmin vieressä ennen asennusta.',
        ],
      },
    },
  },
};

export const content: Record<Locale, SiteContent> = { et, en, fi };
