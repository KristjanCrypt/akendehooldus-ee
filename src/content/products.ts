/**
 * Spare parts catalogue — one entry per product group on akendehooldus.ee/muuk.
 *
 * Names, variants, units and prices are copied from the corresponding product
 * page. Photos are the original product shots, downloaded and cropped locally.
 * Catalogue has no cart: every product asks for fit via the quote dialog.
 */

import type { Locale } from './site';

export interface ProductVariant {
  label: Record<Locale, string>;
  /** Stored without currency; formatted once at render time. */
  amount: string;
}

export interface Product {
  slug: string;
  image: string;
  alt: Record<Locale, string>;
  name: Record<Locale, string>;
  desc: Record<Locale, string>;
  unit: 'tk' | 'linear';
  /** Product with a single price. */
  amount?: string;
  /** Product sold in colour/part variants. */
  variants?: ProductVariant[];
}

export const PART_NOTES: Record<
  Locale,
  { vat: string; hint: string; ask: string; priceOnRequest: string; unit: Record<'tk' | 'linear', string> }
> = {
  et: {
    vat: 'Hinnad ei sisalda käibemaksu.',
    hint: 'Lisa foto olemasolevast detailist, et saaksime sobivust täpsustada.',
    ask: 'Küsi sobivust',
    priceOnRequest: 'Küsi hinda',
    unit: { tk: 'tk', linear: 'jm' },
  },
  en: {
    vat: 'Prices exclude VAT.',
    hint: 'Attach a photo of the existing part so we can confirm the fit.',
    ask: 'Ask about fit',
    priceOnRequest: 'Ask for price',
    unit: { tk: 'pc', linear: 'linear m' },
  },
  fi: {
    vat: 'Hinnat eivät sisällä arvonlisäveroa.',
    hint: 'Lisää kuva olemassa olevasta osasta, jotta voimme varmistaa sopivuuden.',
    ask: 'Kysy sopivuutta',
    priceOnRequest: 'Kysy hintaa',
    unit: { tk: 'kpl', linear: 'jm' },
  },
};

export const PRODUCTS: Product[] = [
  {
    slug: 'siseraami-lukud',
    image: '/media/tarvikud/siseraami-lukud.webp',
    alt: {
      et: 'Fenestra siseraami lukk nelja kinnitusauguga, metallist detail valgel taustal.',
      en: 'Fenestra inner-frame lock with four mounting holes, metal part on a light background.',
      fi: 'Fenestra-sisäkehyslukko neljällä kiinnitysreiällä, metalliosa vaalealla taustalla.',
    },
    name: {
      et: 'Fenestra siseraami lukud',
      en: 'Fenestra inner-frame locks',
      fi: 'Fenestra-sisäkehyslukot',
    },
    desc: {
      et: 'Vana Soome tüüpi akna siseraami lukk nelja kinnitusauguga. Võrdle tootefotot oma akna lukuga.',
      en: 'Inner-frame lock for old Finnish-type windows, with four mounting holes. Compare the photo with the lock on your window.',
      fi: 'Vanhan suomalaistyyppisen ikkunan sisäkehyslukko neljällä kiinnitysreiällä. Vertaa tuotekuvaa ikkunasi lukkoon.',
    },
    unit: 'tk',
    amount: '3.50',
  },
  {
    slug: 'lengi-raamitihendid',
    image: '/media/tarvikud/lengi-raamitihendid.webp',
    alt: {
      et: 'Fenestra lengi- ja raamitihend, hall tihendiprofiil valgel taustal.',
      en: 'Fenestra frame and sash seals, grey seal profile on a light background.',
      fi: 'Fenestra-karmin ja puitteen tiiviste, harmaa tiivisteprofiili vaalealla taustalla.',
    },
    name: {
      et: 'Fenestra lengi- ja raamitihendid',
      en: 'Fenestra frame and sash seals',
      fi: 'Fenestra-karmin ja puitteen tiivisteet',
    },
    desc: {
      et: 'Kaheraamiliste Soome tüüpi akende tihendid. Lengitihendi ja raamitihendi kasutuskohad on erinevad — võrdle fotosid oma akna tihendiga.',
      en: 'Seals for Finnish-type double-frame windows. The frame seal and the sash seal sit in different places — compare the photos with your window.',
      fi: 'Kaksipuitteisten suomalaistyyppisten ikkunoiden tiivisteet. Karmin ja puitteen tiivisteet ovat eri kohdissa — vertaa kuvia ikkunasi tiivisteeseen.',
    },
    unit: 'linear',
    variants: [
      {
        label: { et: 'Lengitihend', en: 'Frame seal', fi: 'Karmin tiiviste' },
        amount: '2.20',
      },
      {
        label: { et: 'Raamitihend', en: 'Sash seal', fi: 'Puitteen tiiviste' },
        amount: '2.20',
      },
    ],
  },
  {
    slug: 'parmek-pinnakilbid',
    image: '/media/tarvikud/parmek-pinnakilbid.webp',
    alt: {
      et: 'Fenestra/Parmek plastikust pinnakilbid, valge ja must detail.',
      en: 'Fenestra/Parmek plastic cover caps, white and black parts.',
      fi: 'Fenestra/Parmek-muoviset peitelevyt, valkoinen ja musta osa.',
    },
    name: {
      et: 'Fenestra/Parmek plastikust pinnakilbid',
      en: 'Fenestra/Parmek plastic cover caps',
      fi: 'Fenestra/Parmek-muoviset peitelevyt',
    },
    desc: {
      et: 'Plastikust pinnakilbid Fenestra/Parmek akendele. Saadaval valge ja must variant.',
      en: 'Plastic cover caps for Fenestra/Parmek windows, available in white and black.',
      fi: 'Muoviset peitelevyt Fenestra/Parmek-ikkunoihin, saatavana valkoisena ja mustana.',
    },
    unit: 'tk',
    variants: [
      { label: { et: 'Valge', en: 'White', fi: 'Valkoinen' }, amount: '3.10' },
      { label: { et: 'Must', en: 'Black', fi: 'Musta' }, amount: '3.10' },
    ],
  },
  {
    slug: 'valisraami-lukud',
    image: '/media/tarvikud/valisraami-lukud.webp',
    alt: {
      et: 'Fenestra välisraami lukud, metallist lukudetail valgel taustal.',
      en: 'Fenestra outer-frame locks, metal lock parts on a light background.',
      fi: 'Fenestra-ulkokehyksen lukot, metalliset lukko-osat vaalealla taustalla.',
    },
    name: {
      et: 'Fenestra välisraami lukud',
      en: 'Fenestra outer-frame locks',
      fi: 'Fenestra-ulkokehyksen lukot',
    },
    desc: {
      et: 'Soome tüüpi akende välisraamide lukud. Võrdle tootefotot ja kasutuskohta olemasoleva lukuga.',
      en: 'Locks for the outer frames of Finnish-type windows. Compare the product and usage photos with the existing lock.',
      fi: 'Suomalaistyyppisten ikkunoiden ulkokehysten lukot. Vertaa tuote- ja käyttökuvaa nykyiseen lukkoon.',
    },
    unit: 'tk',
    amount: '3.30',
  },
  {
    slug: 'siseraami-pinnakilbid',
    image: '/media/tarvikud/siseraami-pinnakilbid.webp',
    alt: {
      et: 'Fenestra siseraami pinnakilbid, valge, kroom ja kuldne variant.',
      en: 'Fenestra inner-frame cover caps in white, chrome and gold.',
      fi: 'Fenestra-sisäkehyksen peitelevyt valkoisena, kromattuna ja kultaisena.',
    },
    name: {
      et: 'Fenestra siseraami pinnakilbid',
      en: 'Fenestra inner-frame cover caps',
      fi: 'Fenestra-sisäkehyksen peitelevyt',
    },
    desc: {
      et: 'Vanade Soome tüüpi akende siseraamide pinnakilbid. Saadaval valge, kroomitud ja kuldne variant.',
      en: 'Cover caps for the inner frames of old Finnish-type windows, in white, chrome and gold.',
      fi: 'Vanhojen suomalaistyyppisten ikkunoiden sisäkehysten peitelevyt valkoisena, kromattuna ja kultaisena.',
    },
    unit: 'tk',
    variants: [
      { label: { et: 'Valge', en: 'White', fi: 'Valkoinen' }, amount: '2.85' },
      { label: { et: 'Kroom', en: 'Chrome', fi: 'Kromi' }, amount: '2.85' },
      { label: { et: 'Kuldne', en: 'Gold', fi: 'Kulta' }, amount: '3.90' },
    ],
  },
  {
    slug: 'lukuaukude-katted',
    image: '/media/tarvikud/lukuaukude-katted.webp',
    alt: {
      et: 'Fenestra välisraami lukuaukude katted, valge ja tumehall plastdetail.',
      en: 'Fenestra outer-frame lock hole covers, white and dark grey plastic parts.',
      fi: 'Fenestra-ulkokehyksen lukkoreikien peitteet, valkoinen ja tummanharmaa muoviosa.',
    },
    name: {
      et: 'Fenestra välisraami lukuaukude katted',
      en: 'Fenestra outer-frame lock hole covers',
      fi: 'Fenestra-ulkokehyksen lukkoreikien peitteet',
    },
    desc: {
      et: 'Plastist katted Soome tüüpi akende välisraami lukuaukudele. Saadaval valge ja tumehall.',
      en: 'Plastic covers for the lock holes on outer frames of Finnish-type windows, in white and dark grey.',
      fi: 'Muoviset peitteet suomalaistyyppisten ikkunoiden ulkokehyksen lukkoreikiin, valkoisena ja tummanharmaana.',
    },
    unit: 'tk',
    variants: [
      { label: { et: 'Valge', en: 'White', fi: 'Valkoinen' }, amount: '1.00' },
      { label: { et: 'Tumehall', en: 'Dark grey', fi: 'Tummanharmaa' }, amount: '1.00' },
    ],
  },
  {
    slug: 'sissepressitavad-lingid',
    image: '/media/tarvikud/sissepressitavad-lingid.webp',
    alt: {
      et: 'Fenestra sissepressitavad lingid, valge ja kroomitud link.',
      en: 'Fenestra press-in handles, white and chrome.',
      fi: 'Fenestra-painettavat kahvat, valkoinen ja kromattu.',
    },
    name: {
      et: 'Fenestra sissepressitavad lingid',
      en: 'Fenestra press-in handles',
      fi: 'Fenestra-painettavat kahvat',
    },
    desc: {
      et: 'Vanade Soome tüüpi akende sissepressitavad lingid. Saadaval valge ja kroomitud variant.',
      en: 'Press-in handles for old Finnish-type windows, in white and chrome.',
      fi: 'Vanhojen suomalaistyyppisten ikkunoiden painettavat kahvat valkoisena ja kromattuna.',
    },
    unit: 'tk',
    variants: [
      { label: { et: 'Valge', en: 'White', fi: 'Valkoinen' }, amount: '6.50' },
      { label: { et: 'Kroom', en: 'Chrome', fi: 'Kromi' }, amount: '7.80' },
    ],
  },
  {
    slug: 'valisraami-tihendid',
    image: '/media/tarvikud/valisraami-tihendid.webp',
    alt: {
      et: 'Fenestra välisraami tihend, hele tihendiprofiil valgel taustal.',
      en: 'Fenestra outer-frame seal, light seal profile on a light background.',
      fi: 'Fenestra-ulkokehyksen tiiviste, vaalea tiivisteprofiili vaalealla taustalla.',
    },
    name: {
      et: 'Fenestra välisraami tihendid',
      en: 'Fenestra outer-frame seals',
      fi: 'Fenestra-ulkokehyksen tiivisteet',
    },
    desc: {
      et: 'Soome tüüpi akende välisraami tihend. Täpsusta sobivus ja vajalik kogus enne tellimist.',
      en: 'Outer-frame seal for Finnish-type windows. Confirm fit and quantity before ordering.',
      fi: 'Suomalaistyyppisten ikkunoiden ulkokehyksen tiiviste. Varmista sopivuus ja määrä ennen tilausta.',
    },
    unit: 'linear',
    amount: '3.20',
  },
];
