# PROGRESS_REPORT — akendehooldus.ee cinematic prototype

**Kuupäev:** 1. detsember 2026
**Staatus:** esimene stabiilne prototüüp, review tehtud, parandused sisse viidud
**Kaust:** `/mnt/c/Dev/akendehooldus-ee` (eraldi repo, Lemmiro failid puutumata)

---

## 1. Mis on tehtud

Ühe lehe kinemaatiline veebileht kolmes keeles (ET / EN / FI), ehitatud Astro + TypeScript + GSAP + ScrollTrigger + Lenis peal.

Sektsioonid, nagu briefis:

1. **Hero** — täisekraan, kaubik klaasmaja ees blue-hour'is, pealkiri kahes osas (teine rida oranž), kaks CTA-d, kerimisvihje, telefon
2. **Brand transition** — klaasi/tilga kaader parallax'iga, minimaalselt teksti („Valgus läbi klaasi.")
3. **Teenused** — viis teenust suure typograafiaga, igaüks päris lähivõttega, ilma kaartide ja ikoonideta
4. **Fenestra** — „Fenestra akende ainuhooldaja", eraldi vahepeatus
5. **Töö detailid** — neli makro-kaadrit (mehhanism, tihend, reguleerimine, klaas)
6. **Final CTA** — „Teeme teie aknad korda." + telefon
7. **Footer** — kontakt, menüü, keel, ettevõtte andmed (platshoiderid)

Lisaks: täisekraani menüü, keelevalik, `prefers-reduced-motion` tugi, klaviatuuriga navigeerimine.

---

## 2. Kuidas käivitada

```bash
cd /mnt/c/Dev/akendehooldus-ee
npm install          # kui node_modules puudub
npm run dev          # arendus, http://localhost:4321
npm run build        # toodang -> dist/
```

Toodangu eelvaade:

```bash
cd dist && python3 -m http.server 4321 --bind 127.0.0.1
```

---

## 3. Sisu ja faktid

Kasutatud **ainult** need faktid, mis olid antud: bränd, telefon +372 5633 4505, viis teenust, Fenestra lause, kolm CTA-teksti, lõputekst.

Kontrollitud (grep kogu `dist/` peale): **ei ole** ühtegi hinnangut, klientide arvu, aastate arvu, garantiid, hinda, aadressi ega väljamõeldud väidet.

Puuduv info on märgitud otsitava platshoiderina: `[PLACEHOLDER: juriidiline nimi]`, `[PLACEHOLDER: registrikood]`, `[PLACEHOLDER: aadress]`, `[PLACEHOLDER: e-post]`.

---

## 4. Keeled

ET, EN ja FI on **täielikult sisustatud**, mitte platshoiderid. Iga keel on oma URL-il (`/`, `/en/`, `/fi/`), `lang` atribuut ja `og:locale` on õiged.

**See on teadlik kõrvalekalle briefist** („Only Estonian content needs to be populated now"), mille omanik kinnitas hiljem sõnadega „sina tõlgid". Tõlked on samade faktide tõlked — ühtegi uut väidet ei lisatud. Kui omanik soovib briefi rangelt järgida, tuleb `en` ja `fi` objektid `src/content/site.ts`-s tagasi `TRANSLATION_PENDING` peale viia.

---

## 5. Pildid ja video

| Fail | Sisu | Maht |
|---|---|---|
| `hero-poster.jpg` / `.webp` | kaubik, maja, blue hour (1440 laius) | 439 kB / 92 kB |
| `hero-poster-mobile.jpg` / `.webp` | püstine versioon telefonile (780 laius) | 202 kB / 95 kB |
| `service-01…05.jpg` | viis teenuse lähivõtet | ~150–250 kB tk |
| `work-01…04.jpg` | neli töö detaili | ~150–250 kB tk |
| `brand-glass.jpg` | klaas + vihm | ~200 kB |
| `hero-loop.mp4` | 8 s aeglane zoom staatilisest kaadrist | 1,2 MB |
| `brand-loop.mp4` | 7 s triiviv klaasikaader | ~700 kB |

Kõik pildid on genereeritud Flux 1.1 Pro-ga ühises stiilis (blue hour, grafiit + teal, üks oranž aktsent, 35 mm grain). **Kokku 12 kaadrit, kulu ≈ $0,65.**

Oluline piirang: **hero-video ei ole päris film**, vaid `ffmpeg`-iga tehtud zoom staatilisest pildist. Brief nõuab hiljem päris videot.

---

## 6. Codexi review — tulemused

Review viidi lõpuks läbi (`codex exec`, read-only, kolm screenshoti kaasas). Kokkuvõte:

**Mida hinnati heaks:** kompositsioon ei ole üldine AI-template; typograafia hierarhia desktop-hero's on premium; kood on teise arendaja jaoks loetav (21-realise lehekomponent, tüübistatud props, sektsioonipõhine CSS); ühtegi väljamõeldud äriefakti ei leitud.

**Parandatud (7 punkti):**

| # | Viga | Parandus |
|---|---|---|
| 1 | `FinalCta.astro` kicker oli kõvakodeeritud „Kontakt" — EN/FI lehtedel vale keel | `{cta.kicker}` |
| 2 | Reduced-motion lülitamisel keset sessiooni jäi video mängima ja intro-timeline pooleli | täielik teardown: video paus + `src` eemaldus, timeline kill, ticker remove, clearProps |
| 3 | Avatud menüü jättis lehe Tab-järjekorda | `inert` nav/main/footer peal + Tab-tsükkel fallback'ina |
| 4 | Telefon sai 439 kB maastikupildi ja kõik kolm animatsiooniteeki | püstine 95 kB WebP + `<picture>` + media-põhine preload |
| 5 | Hero tekst algas `opacity: 0` (nähtamatu kuni animatsioon jõuab) | tekst liigub, aga ei peida end — nähtav esimesest kaadrist |
| 6 | Teenuse rea animatsioon peitis ka nime | animeeritakse ainult pilti |
| 7 | Menüü ja keevelinkide puutealad < 44 px, keevelink liiga tuhm | 44 px alad, `--paper-dim` kontrast |

**Lisaks parandatud, mida review ei maininud:** mobiilis muutis 96° külggradient praktiliselt kogu ekraani mustaks (see gradient on häälestatud 1440 px laiusele). Telefonis jääb nüüd ainult vertikaalne gradient + pehme tekstivari.

**Tagasi lükatud:** review märkis BLOCKER-ina, et EN/FI tõlked rikuvad „ET-only" reeglit. See on teadlik omaniku otsus (vt punkt 4), mitte viga.

---

## 7. Mis on kontrollitud (tõenditega)

- `npm run build` → **exit 0**, 3 lehekülge, 5,6–9,2 s
- `dist/index.html`, `dist/en/index.html`, `dist/fi/index.html` olemas, õige `lang` ja pealkiri
- Mobiiilis 390 px: `scrollWidth == clientWidth` (**horisontaalset kerimist ei ole**)
- `prefers-reduced-motion: reduce` (laadimisel): `data-motion="off"`, videol `src` puudub, inline-transformid puuduvad, pealkirja opacity 1
- Menüü: avatud → `main[inert]=true`, suletud → `false`
- Sisu-audit: hinnad/garantiid/aastad/klientide arv → **0 vastet** kõigis kolmes keeles
- Kaal: JS 52,7 kB gzip, CSS 4,7 kB gzip, font 45 kB, hero-pilt 95 kB (mobiil WebP) / 92 kB (desktop WebP) → esiekraan ≈ 197 kB mõlemas
- Screenshot'id: `preview/` ja `/home/krist/projects/assets/akendehooldus/`

## 8. Mis on kontrollimata

- **Päris telefon** (iOS Safari, Android Chrome) — testitud ainult emuleeritud 390 px-ga
- **Päris klaviatuuriga läbi klõpsatud** menüü fookusring — `inert` on kontrollitud programmiliselt, mitte käsitsi Tab-iga
- **Lighthouse / Core Web Vitals** päris võrgus — arvutatud ainult failimahud
- **Hero-video päris filmi mõju** — tehtud staatinisest pildist
- **Kaubiku bränding** — AI ei tee autoteksti usaldusväärselt, praegu on kaubik ilma kirjata

---

## 9. Järgmised sammud

1. **Päris kaubiku foto** omanikult → asendada hero-kaader, bränding tuleb päris autolt
2. **Päris hero-video** (5–10 s, blue hour, aeglane liikumine) → asendada `hero-loop.mp4`
3. **Ettevõtte andmed** (juriidiline nimi, registrikood, aadress, e-post) → asendada platshoiderid
4. **Fenestra sektsioon** — otsustada, kas jääb puhas või lisandub akna detail
5. **Päris telefonis testimine** ja Lighthouse
6. Alles siis: kliendile näitamine

---

## 10. Kõrvalekalded briefist (kokkuvõte)

| Brief | Tegelikkus | Põhjus |
|---|---|---|
| Ainult ET sisu | ET + EN + FI täis | Omanik tellis tõlked |
| Päris hero-video | Staatilisest pildist tehtud loop | Päris filmi veel ei ole |
| Codex review enne prototüübi lukustamist | Review tehti pärast esimest versiooni, parandused sisse viidud | Töövoog katkes esimesel ringil |
