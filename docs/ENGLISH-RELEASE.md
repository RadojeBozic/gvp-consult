# Prvo englesko izdanje — lokalni pregled

Datum pripreme: 10. decembar 2026. Objava nije izvršena. Engleski tekstovi su radni prevodi za odobrenje klijentkinje.

## Rute

- `/en/` — sve sekcije početne i navigacija na engleskom.
- `/en/biography.html` — puna aktivna biografija, prevedena iz `public/biografija.html`.
- `/en/news/index.html` — samo dve prevedene vesti.
- `/en/news/laboratorijski-izvestaj-ambalaza.html`.
- `/en/news/doc-fcm-srbija.html`.

Srpski URL-ovi ostaju isti. Blog i događaji ostaju na srpskom; engleski linkovi nose oznaku „in Serbian“. Izvorne infografike takođe ostaju na srpskom i označene su kao takve; ceo tekst obe vesti je preveden ispod slike.

## Održavanje

`src/locales/en.js` sadrži engleski rečnik. Ključevi su postojeći srpski tekstovi; `t()` na SR stranici vraća original. Ako se promeni srpski ključ, treba uskladiti i rečnik. Jezik određuje HTML `lang`, bez automatskog preusmeravanja po jeziku pregledača.

`src/components/news/english.js` registruje samo raspoložive prevode. Dodavanje nove EN vesti zahteva zapis u tom registru, komponentu u `src/components/news/en/`, HTML ulaz u `en/news/`, uzajamne SEO veze u SR i EN ulazima i ažuriranje sitemapa. Filtriranje prevoda se obavlja pre izbora prve tri vesti.

Biografija ostaje zaseban statički HTML u `public/en/`; Vite je kopira u izlaz. Držati je sadržajno usklađenu sa srpskom verzijom.

## Pre objave potvrditi

| Izvorni termin | Radni engleski naziv / pitanje za potvrdu |
|---|---|
| FCM | Food Contact Materials; u opisima i „food contact materials and articles“ |
| DoC za FCM | Declaration of Compliance; izvorni SR tekstovi mešaju Compliance i Conformity. U EN tekstovima o FCM korišćen je Compliance. |
| Deklaracija za igračke | Declaration of Conformity; potvrditi prema vrsti dokumenta. |
| Deklaracija proizvoda | Product label / labelling, kada se misli na podatke na proizvodu, ne DoC. |
| PIF | Product Information File |
| GMP | Good Manufacturing Practice |
| Predmeti opšte upotrebe | Consumer products; potvrditi prevod pravne kategorije i naslova zakona. |
| dipl. hem. / diplomirani hemičar | Graduate Chemist; nije pretpostavljena ekvivalencija sa BSc/MSc. |
| spec. san. hem. | Specialist in Sanitary Chemistry |
| PR / preduzetnik | Sole Proprietor |
| Zakon i pravilnik u vesti | Law on Consumer Products / Rulebook on materials and articles in contact with food — radni, nezvanični nazivi. |
| Institucije i funkcije | Centre for Food Testing; Institute for Standardization of Serbia; Faculty of Chemistry, Faculty of Sciences and Mathematics; Independent specialist — potvrditi zvanične i istorijske nazive. |

Klijentkinja treba da odobri i stručni smisao celih prevoda, posebno pasus o petogodišnjem okviru i reference na propise. Srpski sadržaj nije stručno prepravljan. PPWR, PFAS, PFHxA, REACH, HACCP i IFS ostaju izvorne skraćenice.

## Build i lokalni pregled

Pokrenuti `npm run build`, pa `npm run preview -- --host 127.0.0.1` i otvoriti prikazanu lokalnu adresu. Na hosting se preko FileZille prenosi sadržaj `dist/`, uključujući zajednički `assets/`, nove `en/` stranice i sitemap. Ne prenositi `src/` ili `node_modules/`.

Build koristi `src/assets/images/ambipak_vebinar.jpg`: slika postoji, uvozi je `events.js`, ulazi u `dist/assets/`, ali je pri pripremi izdanja bila nepraćena Gitom. Status nije menjan niti je pravljen commit. Za ponovljiv build iz čistog klona mora biti uključena u verzionisanje.

Kontakt forma već nije imala obradu slanja; ovo izdanje prevodi njen prikaz, ne dodaje backend. Postojeći korisni linkovi sa `href="#"` ostaju takvi. SEO naslovi, opisi, canonical i hreflang stvarnih jezičkih parova nalaze se u izvornim HTML fajlovima, a ne samo u Vue runtime-u.

## Promenjeni postojeći fajlovi

- `index.html`
- `public/biografija.html`
- `public/blog/izmene-eu-regulative-1223-2009.html`
- `public/blog/ppwr-clan-5-tacka-5.html`
- `public/sitemap.xml`
- `src/components/About.vue`
- `src/components/Benefits.vue`
- `src/components/BlogPreview.vue`
- `src/components/Contact.vue`
- `src/components/Events.vue`
- `src/components/FAQ.vue`
- `src/components/Footer.vue`
- `src/components/Header.vue`
- `src/components/Hero.vue`
- `src/components/NewsArchive.vue`
- `src/components/Services.vue`
- `src/components/Testimonials.vue`
- `src/components/UsefulLinks.vue`
- `src/components/news/NewsPage.vue`
- `src/components/news/news.js`
- `vesti/doc-fcm-srbija.html`
- `vesti/index.html`
- `vesti/laboratorijski-izvestaj-ambalaza.html`
- `vite.config.js`

## Novi fajlovi

- `en/index.html`
- `en/news/doc-fcm-srbija.html`
- `en/news/index.html`
- `en/news/laboratorijski-izvestaj-ambalaza.html`
- `public/en/biography.html`
- `src/components/LanguageSwitch.vue`
- `src/components/news/en/LabReportContent.vue`
- `src/components/news/en/SerbianFcmDocContent.vue`
- `src/components/news/english.js`
- `src/locales/en.js`
- `src/locales/index.js`

- `docs/ENGLISH-RELEASE.md` — uputstvo za pregled, terminologija i spisak izmena.

## Rezultati provera — 10. decembar 2026.

- `npm run build`: uspešno; konačni `dist/` osvežen posle završnih korekcija.
- `git diff --check`: bez grešaka.
- Direktan HTTP pristup svih pet EN ruta, SR početnoj, arhivi, biografiji i neprevedenoj vesti: 200.
- Statička kontrola 10 HTML stranica (pet parova): ispravan jezik, sopstveni canonical, uzajamni SR/EN hreflang, opisi, Open Graph/Twitter i postojanje navedenih lokalnih resursa.
- Sitemap: ispravan XML, 25 jedinstvenih URL-ova, svi imaju fajl u `dist/`; nema izmišljenih EN prevoda.
- Pregledač: EN početna i arhiva prikazuju dve prevedene vesti; SR početna tri, SR arhiva svih šest.
- Preklopnik: očuvanje `#services` u oba smera; stvarni par SR/EN na vesti i biografiji; neprevedena vest vodi na jasno označenu englesku arhivu.
- Mobilni viewport 390 px: preklopnik vidljiv uz zatvoren meni, meni se otvara i zatvara nakon izbora sekcije; biografija i arhiva bez horizontalnog prelivanja.
- Dodatno proverena početna na 320 px i zaglavlje na 1024 px; nema horizontalnog prelivanja. Proveren i desktop raspored. Ovo su provere u pregledaču, ne na fizičkom telefonu.
- EN vest se otvara direktno i posle osvežavanja; originalna infografika označena je kao srpska.
- SR biografija, vest, arhiva događaja i blog ostaju dostupni sa srpskim tekstom; dve pogrešne blog `lang` oznake su ispravljene.
- U proveravanim prikazima nisu zabeležene JavaScript greške konzole.

Lokalni pregled ovog izdanja pokrenut je na `http://127.0.0.1:4174/en/`. Javni domen i hosting nisu menjani. Nisu rađeni git commit, push ili prenos preko FileZille.
