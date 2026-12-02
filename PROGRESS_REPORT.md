# PROGRESS_REPORT — akendehooldus.ee

**Kuupäev:** 1. detsember 2026
**Staatus:** teine versioon — leht ümber ehitatud heledamaks, lühemaks ja selgemaks
**Kaust:** `/mnt/c/Dev/akendehooldus-ee`

---

## 1. Lehe struktuur (praegu)

1. **Päis** — logo, MENÜÜ, ET / EN / FI
2. **Hero** — cinematic kompositsioon, pealkiri „AKNAD, MIS TÖÖTAVAD NAGU PEAVAD.“, kaks CTA-d, telefon, kerimisvihje
3. **Tööbussi usaldussektsioon** — päris foto, hele soe taust
4. **Teenused** — viis rida: number, nimi, üks selgitav lause, üks pilt
5. **Fenestra** — kompaktne hele riba, olemasolev sõnastus muutmata
6. **Kontaktikutse** — „Kas aken ei tööta nagu peab?“, oranž nupp, klikitav telefon
7. **Jalus** — kontakt, menüü, keeled, autoriõigus
8. **Mobiili kontaktiriba** — „Helista“ / „Küsi pakkumist“, ainult ≤767 px

**Eemaldatud:** „Valgus läbi klaasi“ dekoratiivsektsioon ja „Töö detailid“ sektsioon koos piltide, animatsioonide ja stiilidega. Kustutatud `Brand.astro`, `Work.astro`, `brand-glass.jpg`, `brand-loop.mp4`, `work-01…04.jpg`.

---

## 2. Käivitamine

```bash
cd /mnt/c/Dev/akendehooldus-ee
npm run dev      # arendus
npm run build    # toodang -> dist/
cd dist && python3 -m http.server 4321 --bind 127.0.0.1
```

Avalik eelvaade (Cloudflare quick tunnel, ajutine): https://sox-liquid-chat-bizarre.trycloudflare.com/

---

## 3. Mis muutus teises versioonis

### Tööbussi sektsioon
- Päris foto (`public/media/van-real.jpg`, 1600 px, WebP 139 kB) — **ainult kärbitud ja optimeeritud**. Autot, logot, telefoninumbrit ega numbrimärki ei muudetud, midagi ei genereeritud.
- Desktop: foto vasakul, tekst paremal (soe taust `#f1e8db`). Mobiil: foto peal, tekst all.
- Tekst: „Päris töö. Kohalik teenus.“ + üks lause + „Küsi pakkumist“ + klikitav +372 5633 4505.

### Heledam rütm
- Hero ja kontaktikutse jäävad tumedaks; ülejäänud leht on hele: soe beež (tööbuss) → soe valge (teenused) → jahe rohekas (Fenestra) → tume (kontakt).
- Taust `#101419` → `#16202b`, hero overlay kergem, tekstikontrast tõstetud (`--paper-dim` 0.66 → 0.74).
- Uued tokenid: `--sand`, `--stone`, `--mist`, `--on-light`, `--on-light-dim`, `--on-light-line`, `--accent-deep`.

### Teenused
- Viis teenust, igaühel **üks** pilt ja **üks** selgitav lause (probleem → lahendus).
- Mobiil: number + nimi + lause, pilt täislaiuses, max kõrgus 170 px. Kaart ei võta enam ekraanikõrgust.
- Desktop: kolm veergu (number / tekst / pilt 160–230 px).

### Fenestra
- Kõrgus `68vh` → sisupõhine (`padding-block: clamp(2.2rem, 5vw, 3.6rem)`), sõnastus muutmata.
- Desktopil kicker vertikaalselt, oranž joon vasakul.

### Kontakt
- Uus pealkiri „Kas aken ei tööta nagu peab?“, lühike lause, suur oranž nupp, klikitav number.
- Mobiilis püsiv alumine riba (46 px nupud, safe-area padding), `z-index: 55` — menüü (70) on selle kohal, riba ei kata hero telefonirida ega jalust.

### Jalus
- PLACEHOLDER-väljad (juriidiline nimi, registrikood, aadress, e-post) **eemaldatud täielikult**. Näidatakse ainult kinnitatud infot: bränd, telefon, menüü, keeled, Fenestra rida, autoriõigus.
- `og-placeholder.jpg` → `og-image.jpg`.

### Hero
- Pealkiri, nupud, telefon, menüü ja keelevalik muutmata.
- Hero-pilt on **brändinguta** cinematic-kaader — tööbussi hero'sse ei genereeritud, päris buss on eraldi sektsioonis.
- Püstine mobiilikaader (91 kB WebP), `<picture>` + media-põhine preload.
- **Video eemaldatud.** `zoompan`-looping tekitas mikro-värinat ja silmaga nähtavat zoomi. Asemel on 40 s CSS-triiv (`scale(1) → 1.035`), mis on komposiitkihtidel sujuv, ei nõua kodekki ja seisab `prefers-reduced-motion` korral täielikult.

---

## 4. Kontrollid (tehtud)

| Kontroll | Tulemus |
|---|---|
| `npm run build` | **exit 0**, 3 lehekülge, 4,3 s |
| `npx tsc -p tsconfig.json --noEmit` | **exit 0**, vigu pole |
| Horisontaalne kerimine 360 / 390 / 412 px | `scrollWidth == clientWidth` kõigil |
| Lehe kõrgus mobiilis (390 px) | **6861 px → 4124 px** (−2737 px, **−40%**) |
| Desktopi kõrgus (1440 px) | 3717 px |
| Piltide laadimine | 7/7, ühtegi katkist pole |
| „PLACEHOLDER / TODO / undefined“ avalikus HTML-is | **0 vastet** |
| „Töö detailid“ / `id="work"` | **0 vastet** kõigis kolmes keeles |
| ET / EN / FI lehed | kõik 200, `lang` ja tekstid õiged |
| Kontaktiriba ei kata sisu | hero telefon nähtav, jalus nähtav, menüü riba kohal |
| Avalik link | `/`, `/en/`, `/fi/`, `/media/van-real.webp` → 200 |
| `dist/` maht | 6,5 MB → **2,3 MB** (video välja) |

Projektis **ei ole** lint-skripti ega teste (`package.json`: `dev`, `build`, `preview`, `start`). Seetõttu jooksid build + TypeScripti tüübikontroll + visuaalne kontroll 1440 / 390 / 360 / 412 px.

---

## 5. Sisu ja faktid

Kasutatud ainult kinnitatud infot: bränd, telefon +372 5633 4505, viis teenust, Fenestra lause, CTA-tekstid.

Ei ole lisatud: hinnangud, kliendiarvud, kogemusaastad, garantiid, tegevuspiirkonnad, uusi teenuseid, ikoone.

Teenuse kirjeldused on neutraalsed „probleem → lahendus“ laused, mis ei väida midagi kinnitamata.

---

## 6. Mis on kontrollimata

- Päris telefon (iOS Safari / Android Chrome) — testitud ainult emuleeritud 360/390/412 px
- Lighthouse / Core Web Vitals päris võrgus
- Päris hero-video — praegu teadlikult staatiline pilt + CSS-triiv
- Kliendi päris andmed — teadlikult väljas, kuni pole kinnitatud

---

## 7. Järgmised sammud

1. Ettevõtte andmed kliendilt → tagasi jalga
2. Soovi korral päris hero-video (5–10 s, blue hour)
3. Päris telefonis testimine
4. Kliendile näitamine

---

## 8. Cinematic pass (hiljem)

- **Filmitera** üle terve lehe (`body::after`, SVG-noise, 5%). Staatiline kiht, ei vaja repaint'i.
- **Fenestra sektsioon** on nüüd tume cinematic bänd: vihm klaasil (Flux), gradient-scrim, kiri tumedal vasakul, bokeh paremal. Sisu sama.
- **Teenusepildid** suuremad (3:2, kuni 210 px), ühtne filmilik värvitoon + vinjett, hover toob värvi tagasi; read vahelduvad vasak/parem, tekst jääb samale joonele.
- **Tööbussi foto** on kärbitud tihedamalt ja värvitud jahedamaks (kontrast, saturatsioon, vignette) — auto, logo, number ja numbrimärk puutumata.
- **Hele ala** ei ole enam lame täidis, vaid kerge gradient (ülemine heledam → alumine soojem).
- **Jalus** eraldi tooniga (`#0f1822`), et kontakt ja jalus ei sulaks ühte plokki.
- Hero: eemaldatud video (zoompan-värin), asemel lineaarne CSS-triiv 26 s (konstantne kiirus, ei hangus).

Mobiili kõrgus 4124 px → 4502 px (suuremad teenusepildid); ikka −34% esialgsest 6861 px-st.

---

## 9. Cinematic rebuild (kolmas pass)

**Hero:** brändinguta blue-hour kaader, lineaarne 30 s triiv `scale(1.02 → 1.12)` + 1–2% pan. Tekst staatiline, üks intro-liigutus, ei mingeid korduvaid tekstianimatsioone.

**Teenused:** kaardiloend asendatud stseenidega. Iga teenus = suur pilt + lühike tekst, vahelduv pool ja kuvasuhe (4:3 / 16:10), kõrgus piiratud (≤520 px), vinjett ja filmilik grade. Mobiilis kompaktne 16:10 kaader + tekst all. Iga teenus esineb endiselt ühe korra.

**Valgus:** põhi `#0d151d` (sügav sinakashall), soe tekst `#f4ecdf`, oranž `#e4571b`. Hele ala on nüüd ainult usaldussektsioon (buss) — hingamisruum kahe tumeda vaatuse vahel, mõlemast servast pehmelt tumedasse sulanduv.

**Tööbuss:** tihedam kärbe (bänner väljas, kaubik raamis), jahedam grade. Auto, logo, number ja numbrimärk puutumata, hero'sse ei pandud.

**Liikumine:**
- piltide sügavusliikumine kerimisel (`yPercent -5 → 5`, scrub 0.6)
- stseenide avanemine klapp-efektiga (`clip-path`, üks kord)
- sektsiooni tekstide rahulik ilmumine (once)
- hero triiv (CSS, komposiitkiht)
- pehmed taustatonaalsed üleminekud (trust servad)
- lukustamist ei ole; kiirel kerimisel kontrollitud, et ükski element ei jää peidetuks (0 peidetud, 0 sulgemata klappi)

**Kontaktiriba:** peitub, kui hero CTA või lõpu kontaktinupp on ekraanil (IntersectionObserver, threshold 0.55); tuleb tagasi mujal.

**Kontrollid:** build OK, `tsc --noEmit` puhas, ET/EN/FI 200, mobiil 390 px `scrollWidth == clientWidth`, lehe kõrgus 4948 px, reduced-motion korral kogu JS-motion väljas (hero anim `none`, clip `none`, 0 peidetud elementi).

---

## 10. Heleduse viimistlus (neljas pass)

**Hero:** tumendus ei tule pildist (filter `none`, opacity `1`), vaid kahest overlay-kihist. Mobiilis oli vertikaalne scrim 0.55 / 0.42 / 0.78 / 0.92 — maja ja aknad jäid selle alla. Nüüd 0.42 / 0.03 / 0.14 / 0.52 / 0.85, horisontaalne 0.72 → 0.46, pluss lokaalne radial-varju bassein ainult tekstiploki taga. Mõõdetud: maja+akende ala heledus 41,6 → 56,2 (+35%), tekstiala 35,0 → 41,3. Õhtune toon ja valge/oranži teksti loetavus alles.

**Teenusepildid:** filter oli `saturate(.92) contrast(1.05) brightness(.96)` + kaks tumedat gradient-overlayd (0.34/0.42 ja radial 0.42). Nüüd `saturate(1.02) contrast(1.01) brightness(1.07)` ja ainult servavinjett (0.08/0.14 + radial 0.2). Esimese stseeni heledus 52,7 → 68,0 (+29%).

**Uued kaadrid (2 tk, Flux 1.1 pro):**
- `service-02` — akende reguleerimine: käed ja kuuskantvõti hinge küljes, soe pärastlõunavalgus, roheline bokeh väljast.
- `service-03` — tihendite vahetus: käsi surub uut musta tihendit raami soonde, pehme päevavalgus, puitpõrand.
Mõlemad soojalt gradeeritud (`rs +0.04 / bs −0.025`), et sobida ülejäänud paletiga. Alt-tekstid uuendatud ET/EN/FI.

**Muutmata:** pealkiri, sektsioonide järjestus, bussiblokk ja selle originaalfoto, cinematic-liikumine (hero triiv + parallax + klapp-avanemine), oranžid nupud, ET/EN/FI, kontaktiriba loogika.

---

## 11. Bussifoto loomulik valgus + kompaktne mobiilijalus (viies pass)

**Bussifoto:** tumenemine oli faili sisse gradeeritud (`eq contrast 1.08`, `saturation 0.9`, `colorbalance` sinine, vignette) — faili keskmine heledus oli **28/255**. Võtsin uuesti kasutusele originaali (1280×721, keskmine 114) ja tegin ainult neutraalse 3:2 kärbe + kerge teravustamise, ilma värvi-, kontrasti- või heleduskorrektsioonita. Uus fail: 1280×854, keskmine **86** (loomulik päevavalgus, mitte ülevalgustatud). CSS-is ei ole fotol filtrit, opacity't ega blend-mode'i; trust-sektsiooni servafadede kõrgus vähendati 2,6 rem → 1,4 rem ja sisu tõsteti nende kohale (`z-index: 2`), et need ei tumendaks foto servi.

**Mobiilijalus:** ümber ehitatud kaheks veeruks. Järjekord: bränd + lühikirjeldus → klikatav number → menüü ja keel kõrvuti → autoriõigus + Fenestra rida. ET/EN/FI ühel real (`flex-wrap: nowrap`), lingiread said 0,32 rem vertikaalse puuteala ilma kõrgust kasvatamata. Jalus kannab ise kontaktiriba vahe (`padding-bottom: 4.9rem + safe-area-inset-bottom`), `body` padding eemaldati — nii ei jää erinevat tooni riba. Mõõdetud: riba nähtavana jääb jaluse viimase rea ja riba vahele **15 px**, kattumist ei ole.

**Kontrollid:** build OK, `tsc --noEmit` puhas, ET/EN/FI 200, 360 / 390 / 412 px — horisontaalset kerimist 0 px, keelerida ühel real (34 px), telefonilink `tel:` ja keeled `/`, `/en/`, `/fi/` töötavad. Hero triiv, parallax ja klapp-avanemine kontrollitud töötavana.

---

## 12. Pakkumispäringu vorm + serveripoolne e-post (kuues pass)

**Vorm:** uus `QuoteForm.astro` lehe lõpu kontaktiossa (`#quote`). Väljad: eesnimi/perekonnanimi, e-post, telefon, objekti asukoht (valikuline, vihje „Linn või vald“), sõnum (kuni 800 tähte, elav loendur), kuni 3 fotot (JPEG/PNG/WebP, 5 MB igaüks, 12 MB kokku). Kõik sildid, vihjed, vead ja olekud on ET/EN/FI (`src/content/form.ts`).

**Nupud:** hero, tööbussi sektsiooni ja mobiili kontaktiriba „Küsi pakkumist“ viivad `#quote`-le. Ankru offset loetakse päise tegelikust kõrgusest, seega pealkiri ei jää fikseeritud päise alla. Helista-nupud ja `tel:` lingid avavad endiselt +372 5633 4505.

**Server:** `server/app.py` (Pythoni standardteek, uusi sõltuvusi ega tasulisi teenuseid ei lisatud). Serveerib `dist/` ja võtab vastu `POST /api/quote`:
- valideerib kõik väljad uuesti serveris (e-post, telefon 6–15 numbrit, sõnum ≤800);
- failid: ≤3, ≤5 MB, ≤12 MB kokku, tüüp kontrollitud **magic bytes**-idega, mitte ainult MIME-iga;
- honeypot `website` — täidetud väljaga päring vastatakse 200-ga, kuid visatakse vaikselt ära;
- sageduspiirang 5 päringut / IP / 10 min (429);
- `CF-Connecting-IP` usaldatakse ainult `TRUST_PROXY=1` korral;
- kiri: `From` = ettevõtte aadress (`QUOTE_FROM`), `To` = serveris fikseeritud `QUOTE_TO`, `Reply-To` = kliendi e-post; keha sisaldab nime, e-posti, telefoni, asukohta, sõnumit, keelt ja manuseid.

**Olekud:** „Saadan…“ + disabled nupp + `aria-busy`; õnnestumisteade ainult pärast SMTP kinnitust; vea korral tekst, andmed alles, uuesti proovimine ja telefoninumber. Ilma SMTP seadistuseta vastab server `503 not_configured` — võltsitud õnnestumist ei ole.

**Testid (lokaalne SMTP-testserver, port 2525):**
- päring fotoga → kiri kohal (From/To/Reply-To õiged, manus 67 862 baiti, tekst väljadega);
- fotota päring → OK; 4 faili → `too_many`; vale tüüp → `type`; 6 MB → `too_big`; 801 tähte → `too_long`; vale e-post/telefon → `invalid`;
- honeypot → 200, kirja ei saadetud; sama IP 6. päring → 429;
- topeltvajutus aeglase SMTP ajal → ainult üks kiri (9 → 10);
- SMTP maas → veateade, andmed alles, nupp taasaktiivne; SMTP tagasi → kordus õnnestus;
- seadistamata server → „Vormi saatmine ei ole veel seadistatud“ (ei mingit õnnestumist);
- ET/EN/FI vormid, 360/390/412 px ilma horisontaalse kerimiseta, mobiili kontaktiriba peitub vormi juures.

**Seis:** e-post on **koodina täielikult ühendatud ja testitud**, kuid päris postkasti saatmiseks on vaja `.env`-i SMTP andmeid (`.env.example` olemas, `.env` on gitignore'is). Avalik demo vastab seetõttu ausalt `not_configured` + telefoninumber.

---

## 13. Vorm modaali (seitsmes pass)

**Avamine:** kõik „Küsi pakkumist“ nupud (hero, tööbuss, kontaktisektsioon, mobiili riba) avavad nüüd sama `<dialog>`-i (`QuoteDialog.astro`). Varasem ankrukäitumine ja `tel:`-lingid nendel nuppudel on kadunud; „Helista“ nupud avavad endiselt numbri. Vorm ei avane lehe laadimisel.

**Modaal:** natiivne `<dialog>` + `showModal()` — taust on inertne, fookus lukustatud, Escape sulgeb. Desktopil 46 rem lai, max 88vh, sisu kerib dialoogi sees. Mobiilis täisekraan (`100dvh`), kleepuv pealkirjariba, safe-area padding, `interactive-widget=resizes-content` klaviatuuri jaoks. Taustaklõps ei sulge.

**Sulgemine:** × või Escape; kerimisasend taastatakse, fookus läheb tagasi avajale nupule. Sisestatud tekst ja valitud fotod säilivad sessiooni jooksul (ei mingit localStorage'i); pärast edukat saatmist tühjendatakse vorm sulgemisel. Avamisel fookus sulgemisnupul, mitte väljal — mobiilis ei tõuse klaviatuur ise.

**Kontaktisektsioon:** pikk vorm on eemaldatud koos reserveeritud ruumiga. Alles pealkiri, lühitekst, oranž „Küsi pakkumist“ nupp ja klikatav telefon. Sektsiooni kõrgus mobiilis ~408 px.

**Kontrollid:** avamine kõigist neljast nupust; sulgemine X-iga ja Escape'iga; fookuse tagastus; kerimisasendi taastus (1600 → 1600); teksti ja foto säilimine taasavamisel; taustaklõps ei sulge; taustfookus blokeeritud; taust ei keri (scrollY muutumatu); mobiilis riba peidetud ja `html` overflow hidden; 360/390/412 px ilma horisontaalse kerimiseta; klaviatuuri kõrgusel (520 px) kleepuv pealkiri + saatmisnupp nähtavad; ET/EN/FI pealkirjad; valideerimine ja saatmine modaali sees töötavad (õnnestumine lokaalse SMTP-testserveriga, seadistamata server annab ausa veateate); pärast saatmist sulgemine tühjendab vormi.

---

## 14. Navigatsiooni lihtsustamine (kaheksas pass)

**Menüü välja:** eemaldatud MENÜÜ nupp ja hamburger, `Menu.astro`, täisekraani overlay, selle CSS (`.menu*`, `.nav__menu*`), `initMenu()` koos fookuslõksu/inert/scroll-lukuga ja `Base.astro` import. Järele ei jäänud ühtki `[data-menu]` elementi ega peidetud kihti: `elementFromPoint` annab hero elemendi, `body/html` overflow on normaalne ja kerimine töötab.

**Päis:** mobiilis logo + ET/EN/FI; alates 900 px lisaks Teenused ja Kontakt. Logo viib `#top` (scroll 0), sektsioonilingid arvestavad päise kõrgusega (Teenused top 99 px, päis 84 px). Hero „Vaata teenuseid“ töötab endiselt (`#services`, top 99 px).

**Fenestra:** lingid eemaldatud päisest ja jalusest; sektsioon jääb lehele infoplokina. Uus `h2` „Fenestra akende hooldus ja remont“ + kirjeldus „Hooldame ja reguleerime Fenestra aknaid ning vahetame kulunud tihendeid.“ (EN/FI tõlgitud). Pealkirjade hierarhia: üks `h1`, sektsioonid `h2`, teenused `h3`. Väide „Fenestra akende ainuhooldaja“ eemaldatud ka meta-kirjeldusest ja jaluse reast; kontroll: `grep ainuhooldaja` annab 0 kõigis kolmes buildis.

**Jalus:** menüüs ainult Teenused ja Kontakt, keeled ühel real ka desktopil (varem vertikaalselt), kontaktandmed ja copyright alles. Jalus 293 px desktopil, 393 px mobiilis.

**Kontrollid:** 360/390/412 px overflow 0; päis 63 px mobiilis; pakkumisvorm avaneb ja sulgub, pärast sulgemist kerib leht ja navilingid töötavad; ET/EN/FI päised, Fenestra plokk ja jalus; e-posti saatmise loogika muutmata.

---

## 15. Päris teenuseinfo, hinnakiri ja tarvikute kataloog (üheksas pass)

**Allikad (loetud enne rakendamist):** akendehooldus.ee avaleht, /hinnakiri/, /teenused/akende-hooldus-ja-remont/, /teenused/puitakende-parandustood/, /teenused/klaaspakettide-vahetus/, /muuk/ ning kõik kaheksa tootelehte (/tarvikud/…). Hinnad, variandid ja ühikud võetud otse vastavatelt lehtedelt.

**Avaleht:** teenuste intro nimetab puit-, puitalumiinium- ja plastikaknaid; iga teenus sai „probleem → lahendus“ teksti ja konkreetsete tegevuste loetelu (suluste õlitamine, mehhanismide remont/vahetus, linkide ja tarvikute vahetus, lükanduste rullikud, puitraamide mõrad, reguleerimine, tihendid, klaaspaketid, silikoon). Klaaspakettide juures on mõõdistamine, defekteerimisakt ja kindlustuse hinnapakkumine; lisatud, et hüvitise otsustab kindlustusselts. Trust-sektsiooni lisandus „Meist“ plokk: WINFIX OÜ, registrikood 14297825, KMKR EE102031537, hooldustehnik Mihkel Tuisk, kümme aastat Fenestra AS-iga seotud kogemus (ettevõtte vanusena seda ei esitata). Avalehel on hinnakirja eelvaade (3 rida + „Vaata hinnakirja“) ja tarvikute riba (4 toodet + „Vaata kataloogi“).

**/hinnakiri** (ET/EN/FI): 11 rida täpselt allika tingimustega — kohaletulek 40 € (esimene aken sisaldub, kuni 35 km), hooldus 10 € alates teisest avatavast poolest, Soome tüüpi kaheraamilised kokkuleppel, PVC tihendivahetus 30 €/avatav pool, puitakna/ukse oma 20 €, lingid alates 10 €, klaaspaketid kokkuleppel, silikoon 40 €/h, sulused kokkuleppel, PVC tihend 2,80 €/jm, puitakende tihend 2,50–5 €/jm. Hind ütleb „lisandub käibemaks“, käibemaksumäära ei arvutata. Kõik numbrid on ühes failis (`src/content/prices.ts`), avalehe eelvaade ja hinnakirjaleht loevad sealt.

**/tarvikud** (ET/EN/FI): kaheksa tooterühma originaalfotodega (kohapeal alla laetud ja kärbitud, mitte hotlink), variandid ja hinnad tootelehtedelt. Iga toote juures „Küsi sobivust“, mis avab sama pakkumisvormi ja lisab sõnumisse valitud toote nime; juba sisestatud andmed jäävad alles. Lehel on juhis foto lisamise kohta. Ostukorvi ega makselahendust ei lisatud.

**Navigatsioon:** arvutis Teenused · Hinnakiri · Tarvikud · Kontakt + ET/EN/FI; telefonis ainult logo ja keeled. Alamlehtedelt viivad Teenused/Kontakt avalehe sektsioonidesse, logo avalehele. Keelevalik jääb samale lehele. Kõik „Küsi pakkumist“ nupud (sh alamlehtedel ja mobiiliribal) avavad modaali.

**Aadress:** allikad on vastuolus — avalehe jalus ütleb Harju maakond, Harku vald, Vääna-Jõesuu küla, Rubiini tee 13, „Kasulikku“ lehel on teine, Tallinna aadress. Ühtegi aadressi näidisesse ei pandud; kinnitamist vajab.

**Kontrollid:** kõik 9 lehte avanevad otse URL-ilt (ET/EN/FI × avaleht/hinnakiri/tarvikud); keelevalik viib sama lehe teise keelde; navilingid alamlehtelt avalehe sektsiooni (maandus 198 px, päis 84 px); logo alamlehelt avalehele, avalehel `#top`; hinnatabelis 11 rida õigete ühikute ja tingimustega; toote-eeltäitmine ET/EN/FI; modaal avaneb ja sulgub, andmed püsivad; 360/390/412 px overflow 0 kõigil kolmel lehel; `tsc --noEmit` ja build puhtad.
