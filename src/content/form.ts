import type { Locale } from './site';

export interface FormContent {
  title: string;
  close: string;
  noscript: string;
  productAsk: string;
  closeDialog: string;
  eyebrow: string;
  intro: string;
  requiredNote: string;
  name: { label: string; placeholder: string; error: string };
  email: { label: string; placeholder: string; error: string };
  phone: { label: string; placeholder: string; error: string };
  location: { label: string; placeholder: string; hint: string };
  message: {
    label: string;
    placeholder: string;
    hint: string;
    error: string;
    counter: (n: number, max: number) => string;
  };
  files: {
    label: string;
    optional: string;
    hint: string;
    button: string;
    remove: string;
    tooMany: string;
    tooBig: string;
    badType: string;
    total: string;
  };
  optional: string;
  submit: string;
  sending: string;
  success: { title: string; text: string; again: string };
  error: {
    generic: string;
    notConfigured: string;
    rate: string;
    network: string;
    validation: string;
    retry: string;
  };
  phoneAlt: string;
  privacy: string;
}

const et: FormContent = {
  title: 'Küsi pakkumist',
  close: 'Sulge',
  noscript: 'Vorm vajab JavaScripti. Helista meile: +372 5633 4505.',
  productAsk: 'Soovin täpsustada toote „{product}“ sobivust oma aknale.',
  closeDialog: 'Sulge aken',
  eyebrow: 'Pakkumispäring',
  intro: 'Kirjuta, mis aknaga on tegu — vastame esimesel võimalusel.',
  requiredNote: 'Tärniga väljad on kohustuslikud.',
  name: { label: 'Eesnimi ja perekonnanimi', placeholder: 'Mari Maasikas', error: 'Palun kirjuta oma nimi.' },
  email: { label: 'E-post', placeholder: 'mari@näide.ee', error: 'Palun kontrolli e-posti aadressi.' },
  phone: { label: 'Telefon', placeholder: '+372 5xxx xxxx', error: 'Palun kontrolli telefoninumbrit.' },
  location: { label: 'Objekti asukoht', placeholder: 'Tallinn', hint: 'Linn või vald' },
  message: {
    label: 'Sõnum',
    placeholder: 'Kirjelda, mis aknaga juhtus — kas ei sulgu, on udune või lasi tuult läbi. Kui tead, ütle ka akende arv.',
    hint: 'Kirjelda akna probleemi ja võimalusel akende arvu.',
    error: 'Palun kirjuta lühike kirjeldus.',
    counter: (n, max) => `${n} / ${max}`,
  },
  files: {
    label: 'Lisa foto',
    optional: 'valikuline',
    hint: 'Kuni 3 faili: JPEG, PNG või WebP, kuni 5 MB igaüks.',
    button: 'Vali fotod',
    remove: 'Eemalda',
    tooMany: 'Lisada saab kuni kolm fotot.',
    tooBig: 'Üks fail on suurem kui 5 MB.',
    badType: 'Lubatud on JPEG, PNG ja WebP.',
    total: 'Fotod kokku ei tohi ületada 12 MB.',
  },
  optional: 'valikuline',
  submit: 'Saada päring',
  sending: 'Saadan…',
  success: {
    title: 'Aitäh! Sinu päring on saadetud.',
    text: 'Vaatame selle üle ja võtame sinuga ühendust.',
    again: 'Saada uus päring',
  },
  error: {
    generic: 'Päringut ei õnnestunud saata. Proovi uuesti või helista meile.',
    notConfigured: 'Vormi saatmine ei ole veel seadistatud. Palun helista meile.',
    rate: 'Liiga palju päringuid. Proovi mõne minuti pärast uuesti.',
    network: 'Ühendus katkes. Kontrolli võrku ja proovi uuesti.',
    validation: 'Palun kontrolli märgitud välju.',
    retry: 'Proovi uuesti',
  },
  phoneAlt: 'Või helista',
  privacy: 'Sisestatud andmeid kasutame ainult sinu päringule vastamiseks.',
};

const en: FormContent = {
  title: 'Request a quote',
  close: 'Close',
  noscript: 'The form needs JavaScript. Call us: +372 5633 4505.',
  productAsk: 'I would like to confirm that “{product}” fits my window.',
  closeDialog: 'Close',
  eyebrow: 'Quote request',
  intro: 'Tell us about the window — we reply as soon as we can.',
  requiredNote: 'Fields marked with an asterisk are required.',
  name: { label: 'First and last name', placeholder: 'Mary Smith', error: 'Please enter your name.' },
  email: { label: 'Email', placeholder: 'mary@example.com', error: 'Please check the email address.' },
  phone: { label: 'Phone', placeholder: '+372 5xxx xxxx', error: 'Please check the phone number.' },
  location: { label: 'Property location', placeholder: 'Tallinn', hint: 'Town or municipality' },
  message: {
    label: 'Message',
    placeholder: 'Describe what the window does — not closing, fogged up, draughty. If you know, tell us how many windows.',
    hint: 'Describe the problem and, if possible, how many windows.',
    error: 'Please add a short description.',
    counter: (n, max) => `${n} / ${max}`,
  },
  files: {
    label: 'Add a photo',
    optional: 'optional',
    hint: 'Up to 3 files: JPEG, PNG or WebP, max 5 MB each.',
    button: 'Choose photos',
    remove: 'Remove',
    tooMany: 'You can add up to three photos.',
    tooBig: 'One file is larger than 5 MB.',
    badType: 'Only JPEG, PNG and WebP are allowed.',
    total: 'Photos may not exceed 12 MB in total.',
  },
  optional: 'optional',
  submit: 'Send request',
  sending: 'Sending…',
  success: {
    title: 'Thank you! Your request has been sent.',
    text: 'We will review it and get back to you.',
    again: 'Send another request',
  },
  error: {
    generic: 'We could not send the request. Please try again or call us.',
    notConfigured: 'The form is not configured yet. Please call us.',
    rate: 'Too many requests. Please try again in a few minutes.',
    network: 'The connection dropped. Check your network and try again.',
    validation: 'Please check the highlighted fields.',
    retry: 'Try again',
  },
  phoneAlt: 'Or call',
  privacy: 'We use your details only to answer your request.',
};

const fi: FormContent = {
  title: 'Pyydä tarjous',
  close: 'Sulje',
  noscript: 'Lomake vaatii JavaScriptin. Soita meille: +372 5633 4505.',
  productAsk: 'Haluan varmistaa, sopiiko tuote “{product}” ikkunaani.',
  closeDialog: 'Sulje',
  eyebrow: 'Tarjouspyyntö',
  intro: 'Kerro ikkunasta — vastaamme mahdollisimman pian.',
  requiredNote: 'Tähdellä merkityt kentät ovat pakollisia.',
  name: { label: 'Etunimi ja sukunimi', placeholder: 'Maija Meikäläinen', error: 'Kirjoita nimesi.' },
  email: { label: 'Sähköposti', placeholder: 'maija@esimerkki.fi', error: 'Tarkista sähköpostiosoite.' },
  phone: { label: 'Puhelin', placeholder: '+372 5xxx xxxx', error: 'Tarkista puhelinnumero.' },
  location: { label: 'Kohteen sijainti', placeholder: 'Tallinna', hint: 'Kaupunki tai kunta' },
  message: {
    label: 'Viesti',
    placeholder: 'Kuvaile, mitä ikkuna tekee — ei sulkeudu, on huurtunut tai vetää. Kerro myös ikkunoiden määrä, jos tiedät.',
    hint: 'Kuvaile ongelma ja mahdollisuuksien mukaan ikkunoiden määrä.',
    error: 'Lisää lyhyt kuvaus.',
    counter: (n, max) => `${n} / ${max}`,
  },
  files: {
    label: 'Lisää kuva',
    optional: 'valinnainen',
    hint: 'Enintään 3 tiedostoa: JPEG, PNG tai WebP, enintään 5 Mt kukin.',
    button: 'Valitse kuvat',
    remove: 'Poista',
    tooMany: 'Voit lisätä enintään kolme kuvaa.',
    tooBig: 'Yksi tiedosto on yli 5 Mt.',
    badType: 'Sallitut muodot: JPEG, PNG ja WebP.',
    total: 'Kuvat yhteensä enintään 12 Mt.',
  },
  optional: 'valinnainen',
  submit: 'Lähetä pyyntö',
  sending: 'Lähetetään…',
  success: {
    title: 'Kiitos! Pyyntösi on lähetetty.',
    text: 'Käymme sen läpi ja otamme sinuun yhteyttä.',
    again: 'Lähetä uusi pyyntö',
  },
  error: {
    generic: 'Pyynnön lähetys ei onnistunut. Yritä uudelleen tai soita meille.',
    notConfigured: 'Lomakkeen lähetystä ei ole vielä määritetty. Soita meille.',
    rate: 'Liian monta pyyntöä. Yritä muutaman minuutin kuluttua uudelleen.',
    network: 'Yhteys katkesi. Tarkista verkko ja yritä uudelleen.',
    validation: 'Tarkista merkityt kentät.',
    retry: 'Yritä uudelleen',
  },
  phoneAlt: 'Tai soita',
  privacy: 'Käytämme tietojasi vain pyyntöösi vastaamiseen.',
};

export const formContent: Record<Locale, FormContent> = { et, en, fi };
