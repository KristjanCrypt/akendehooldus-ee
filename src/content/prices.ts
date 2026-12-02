/**
 * Service price list — numbers and conditions come from akendehooldus.ee/hinnakiri.
 *
 * One row = one line of the client's published price list. Amounts are stored
 * once as strings and formatted for display; every price is exclusive of VAT,
 * which the page states once above the table instead of repeating "+ km".
 */

import type { Locale } from './site';

export type PriceValue =
  | { kind: 'amount'; amount: string; unit?: PriceUnit }
  | { kind: 'from'; amount: string; unit?: PriceUnit }
  | { kind: 'range'; amount: string; unit?: PriceUnit }
  | { kind: 'negotiable' };

export type PriceUnit = 'sash' | 'linear' | 'hour';

export interface PriceRow {
  id: string;
  name: Record<Locale, string>;
  condition: Record<Locale, string>;
  price: PriceValue;
}

export const VAT_NOTE: Record<Locale, string> = {
  et: 'Kõikidele hindadele lisandub käibemaks.',
  en: 'VAT is added to all prices.',
  fi: 'Kaikkiin hintoihin lisätään arvonlisävero.',
};

export const PRICE_LABELS: Record<
  Locale,
  { negotiable: string; from: string; unit: Record<PriceUnit, string> }
> = {
  et: {
    negotiable: 'Kokkuleppel',
    from: 'Alates',
    unit: { sash: 'avatav pool', linear: 'jm', hour: 'tund' },
  },
  en: {
    negotiable: 'On request',
    from: 'From',
    unit: { sash: 'sash', linear: 'linear m', hour: 'hour' },
  },
  fi: {
    negotiable: 'Sopimuksen mukaan',
    from: 'Alkaen',
    unit: { sash: 'puolisko', linear: 'jm', hour: 'tunti' },
  },
};

export const PRICES: PriceRow[] = [
  {
    id: 'callout',
    name: {
      et: 'Kohaletulek Tallinnas ja lähiümbruses',
      en: 'Call-out in Tallinn and the surrounding area',
      fi: 'Käynti Tallinnassa ja lähialueella',
    },
    condition: {
      et: 'Kuni 35 km. Sisaldab esimese akna hooldust; kaugemale kokkuleppel.',
      en: 'Up to 35 km. Includes servicing of the first window; further afield by agreement.',
      fi: 'Enintään 35 km. Sisältää ensimmäisen ikkunan huollon; kauemmas sopimuksen mukaan.',
    },
    price: { kind: 'amount', amount: '40' },
  },
  {
    id: 'service',
    name: {
      et: 'Akende hooldus',
      en: 'Window servicing',
      fi: 'Ikkunoiden huolto',
    },
    condition: {
      et: 'Hind alates teisest avatavast aknapoolest.',
      en: 'Price applies from the second openable sash.',
      fi: 'Hinta toisesta avattavasta ikkunapuoliskosta alkaen.',
    },
    price: { kind: 'amount', amount: '10', unit: 'sash' },
  },
  {
    id: 'finnish',
    name: {
      et: 'Soome tüüpi kaheraamiliste akende hooldus',
      en: 'Servicing Finnish-type double-frame windows',
      fi: 'Suomalaistyyppisten kaksipuitteisten ikkunoiden huolto',
    },
    condition: {
      et: 'Sõltub vajalikest töödest — täishooldusel vahetame tihendid mõlemal raamil, õlitame lukud, asendame rabedad plastdetailid ja reguleerime mõlemad raamid.',
      en: 'Depends on the work needed — a full service replaces seals on both frames, oils the locks, renews brittle plastic parts and adjusts both frames.',
      fi: 'Riippuu tarvittavista töistä — täyshuollossa vaihdamme tiivisteet molempiin puitteisiin, öljyämme lukot, uusimme hauraat muoviosat ja säädämme molemmat puitteet.',
    },
    price: { kind: 'negotiable' },
  },
  {
    id: 'seal-pvc',
    name: {
      et: 'PVC-akna tihendivahetuse töö',
      en: 'PVC window seal replacement, labour',
      fi: 'PVC-ikkunan tiivisteen vaihto, työ',
    },
    condition: {
      et: 'Tihendimaterjal lisandub.',
      en: 'Seal material is extra.',
      fi: 'Tiivistemateriaali lisätään hintaan.',
    },
    price: { kind: 'amount', amount: '30', unit: 'sash' },
  },
  {
    id: 'seal-wood',
    name: {
      et: 'Puitakna või ukse tihendivahetuse töö',
      en: 'Wooden window or door seal replacement, labour',
      fi: 'Puisen ikkunan tai oven tiivisteen vaihto, työ',
    },
    condition: {
      et: 'Tihendimaterjal lisandub vastavalt tihendi tüübile.',
      en: 'Seal material is extra, depending on the seal type.',
      fi: 'Tiivistemateriaali lisätään tiivistetyypin mukaan.',
    },
    price: { kind: 'amount', amount: '20', unit: 'sash' },
  },
  {
    id: 'handles',
    name: {
      et: 'Linkide vahetus',
      en: 'Handle replacement',
      fi: 'Kahvojen vaihto',
    },
    condition: {
      et: 'Sõltub lingi mudelist.',
      en: 'Depends on the handle model.',
      fi: 'Riippuu kahvamallista.',
    },
    price: { kind: 'from', amount: '10' },
  },
  {
    id: 'glass',
    name: {
      et: 'Klaaspakettide vahetus',
      en: 'Glazing unit replacement',
      fi: 'Lasipaketin vaihto',
    },
    condition: {
      et: 'Sõltub klaaspaketi suurusest ja tüübist. Mõõdistame kohapeal.',
      en: 'Depends on the size and type of the unit. We measure on site.',
      fi: 'Riippuu lasipaketin koosta ja tyypistä. Mittaamme paikan päällä.',
    },
    price: { kind: 'negotiable' },
  },
  {
    id: 'silicone',
    name: {
      et: 'Silikoonimistööd',
      en: 'Silicone sealing',
      fi: 'Silikonointityöt',
    },
    condition: {
      et: 'Vana hallitanud silikooni eemaldus ja uue paigaldus. Tunnitasu alusel või kokkuleppel.',
      en: 'Removing old mouldy silicone and installing new. Hourly rate or by agreement.',
      fi: 'Vanhan homehtuneen silikonin poisto ja uuden asennus. Tuntihinnalla tai sopimuksen mukaan.',
    },
    price: { kind: 'amount', amount: '40', unit: 'hour' },
  },
  {
    id: 'locks',
    name: {
      et: 'Suluste remont ja vahetus',
      en: 'Lock and mechanism repair or replacement',
      fi: 'Lukkojen korjaus ja vaihto',
    },
    condition: {
      et: 'Sõltub detailist ja suluse tootjast.',
      en: 'Depends on the part and the lock manufacturer.',
      fi: 'Riippuu osasta ja lukon valmistajasta.',
    },
    price: { kind: 'negotiable' },
  },
  {
    id: 'seal-pvc-material',
    name: {
      et: 'PVC-akende tihend',
      en: 'PVC window seal',
      fi: 'PVC-ikkunan tiiviste',
    },
    condition: {
      et: 'Lisandub tihendi vahetuse töörahale.',
      en: 'Added to the seal replacement labour charge.',
      fi: 'Lisätään tiivisteen vaihdon työpalkkaan.',
    },
    price: { kind: 'amount', amount: '2.80', unit: 'linear' },
  },
  {
    id: 'seal-wood-material',
    name: {
      et: 'Puitakende tihend',
      en: 'Wooden window seal',
      fi: 'Puisten ikkunoiden tiiviste',
    },
    condition: {
      et: 'Üldjuhul 2,50–5 €/jm. Täpne tihend ja hind täpsustatakse enne tööd.',
      en: 'Usually €2.50–5 per linear metre. The exact seal and price are confirmed before the work.',
      fi: 'Yleensä 2,50–5 €/jm. Tarkka tiiviste ja hinta vahvistetaan ennen työtä.',
    },
    price: { kind: 'range', amount: '2.50-5.00', unit: 'linear' },
  },
];

/** Home page shows only the first rows; the full table lives on /hinnakiri. */
export const PRICE_PREVIEW_IDS = ['callout', 'service', 'seal-pvc'] as const;

export function formatAmount(amount: string): string {
  return amount.replace(/\./g, ',').replace(/-/g, '–');
}

export interface RenderedPrice {
  value: string;
  unit?: string;
}

/** Renders one price row for a locale; numbers stay in the data, wording here. */
export function formatPrice(price: PriceValue, locale: Locale): RenderedPrice {
  const labels = PRICE_LABELS[locale];

  if (price.kind === 'negotiable') return { value: labels.negotiable };

  const amount = `${formatAmount(price.amount)} €`;
  const unit = price.unit ? labels.unit[price.unit] : undefined;

  if (price.kind === 'from') {
    return { value: locale === 'en' ? `${labels.from} €${formatAmount(price.amount)}` : `${labels.from} ${amount}`, unit };
  }

  return { value: amount, unit };
}
