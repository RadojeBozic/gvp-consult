# Kompletno englesko izdanje GVP Consult

Pripremljeno lokalno 10. decembra 2026. Nema objave, git commit-a ili push-a. `dist/` je izlaz za sledeći prenos preko FileZille.

## Obim

- 6 od 6 blogova prevedeno u celosti.
- 6 od 6 vesti prevedeno u celosti (4 dopunjene u ovom koraku).
- 4 od 4 događaja prevedeno u celosti, uključujući postojeći program događaja.
- 13 originalnih rasterskih grafika dobilo je čitljiv engleski prepis natpisa uz sliku. Slike nisu precrtavane niti su u njima menjani podaci. Fotografija PET vesti, fotografija kozmetike i naslovna grafika CFREP vodiča ne zahtevaju prevod srpskih natpisa.
- Prevedeni su postojeći potpisi, nazivi funkcija i institucija u grafikama i alternativni opisi slika. Imena i stručne skraćenice ostaju prepoznatljivi.

## Arhive i veze

- `/en/blog/`: svih šest članaka; koristi isti `BlogPreview.vue` i zajedničke podatke kao početna.
- `/en/news/index.html`: svih šest vesti.
- `/en/events/index.html`: sva četiri događaja.
- Svako Read more dugme na engleskoj početnoj i u arhivama vodi na engleski članak.
- View all articles vodi na `/en/blog/`.
- Konkretna PFAS/PPWR kartica vodi na `/en/blog/pfas-ppwr-i-laboratorijska-ispitivanja.html`.
- Svih 16 članaka ima preklopnik na stvarnu srpsku/englesku verziju. Srpski URL-ovi su sačuvani.
- Engleska blog arhiva nema zasebnu srpsku arhivsku stranicu: njen SR link vodi na postojeću sekciju `/#blog`. Zbog toga nije napravljen lažni hreflang par između engleske arhive i srpske početne.

## URL-ovi članaka

| SR URL | EN URL |
|---|---|
| `/blog/ambalaza-bezbedna-za-hranu.html` | `/en/blog/ambalaza-bezbedna-za-hranu.html` |
| `/blog/deklaracija-o-usaglasenosti-doc.html` | `/en/blog/deklaracija-o-usaglasenosti-doc.html` |
| `/blog/instagram-kozmetika-i-bezbednost-proizvoda.html` | `/en/blog/instagram-kozmetika-i-bezbednost-proizvoda.html` |
| `/blog/izmene-eu-regulative-1223-2009.html` | `/en/blog/izmene-eu-regulative-1223-2009.html` |
| `/blog/pfas-ppwr-i-laboratorijska-ispitivanja.html` | `/en/blog/pfas-ppwr-i-laboratorijska-ispitivanja.html` |
| `/blog/ppwr-clan-5-tacka-5.html` | `/en/blog/ppwr-clan-5-tacka-5.html` |
| `/vesti/laboratorijski-izvestaj-ambalaza.html` | `/en/news/laboratorijski-izvestaj-ambalaza.html` |
| `/vesti/doc-fcm-srbija.html` | `/en/news/doc-fcm-srbija.html` |
| `/vesti/pfhxa-reach.html` | `/en/news/pfhxa-reach.html` |
| `/vesti/pfas-doc-ppwr.html` | `/en/news/pfas-doc-ppwr.html` |
| `/vesti/reciklirani-sadrzaj-pet.html` | `/en/news/reciklirani-sadrzaj-pet.html` |
| `/vesti/fcm-migracija-i-sadrzaj.html` | `/en/news/fcm-migracija-i-sadrzaj.html` |
| `/dogadjaji/ambipak-vebinar.html` | `/en/events/ambipak-vebinar.html` |
| `/dogadjaji/bezbednost-predmeta-opste-upotrebe.html` | `/en/events/bezbednost-predmeta-opste-upotrebe.html` |
| `/dogadjaji/kozmetika-suplementi-i-online-prodaja.html` | `/en/events/kozmetika-suplementi-i-online-prodaja.html` |
| `/dogadjaji/seminari-i-strucna-savetovanja.html` | `/en/events/seminari-i-strucna-savetovanja.html` |

## Spoljni izvori i originali

Jedini spoljni izvor sa oznakom „in Serbian“ je originalni sajt organizatora, https://www.ambipak.rs/, povezan iz događaja Ambipak vebinar i Seminari i stručna savetovanja. Interni članci i događaji nemaju tu oznaku.

Evropska komisija je ostala povezana sa engleskom dokumentacijom o recikliranom sadržaju PET boca. U engleskoj PFAS/DoC vesti skraćena LinkedIn veza zamenjena je proverljivom engleskom stranicom izdavača CFREP, sa vezom za preuzimanje vodiča: https://cfrep.eu/guidelines-for-demonstration-of-compliance-with-pfas-requirements-under-article-55-ppwr/ . Srpski izvorni tekst i njegova veza nisu menjani.

Originalne grafike zadržavaju srpske natpise, ali su svi njihovi natpisi dostupni na engleskom kao pravi HTML tekst uz grafiku, uključujući brojeve, izvore, potpise, imena i funkcije. Originalna adresa „www.ambipak/edukacija“ iz grafike preneta je kao tekst, bez izmišljanja ispravljenog URL-a. PFHxA grafika sadrži i izvorni skraćeni URL propisa kao deo prepisa; nije predstavljen kao srpski izvor.

## Rezultati provera

### Build

`npm run build` uspešno pokreće prebuild generator šest punih engleskih blogova, pa Vite. `git diff --check` prolazi. Konačni `dist/` je osvežen.

### Dugmad i direktni URL-ovi

U lokalnom pregledaču otvoreno je svih 28 Read more dugmadi: 12 na početnoj, 6 u blog arhivi, 6 u arhivi vesti i 4 u arhivi događaja. Svako vodi na engleski članak. Provereni su View all articles, All news i All events. Svih 16 članaka otvarano je i direktnim URL-om. Svih 41 URL-ova iz sitemapa vraća HTTP 200.

### Preklopnik i srpski sadržaj

Proveren je SR → EN povratni prelazak za svih 16 parova članaka. Svi parovi ostaju na istom članku. Proverom tekstualnih segmenata potvrđeno je da svih šest originalnih srpskih blogova zadržava isti tekst tela; dodati su samo navigacija i SEO, uz zajedničke stilske dopune. Ranije engleske početna i biografija ostaju uključene.

### SEO i potpunost

Svih 41 stranica ima odgovarajući lang, sopstveni canonical, opis, Open Graph i Twitter podatke. Proverene su uzajamne hreflang veze stvarnih parova i postojanje lokalnih statičkih resursa. Sitemap je validan XML sa 41 jedinstvenim URL-om; nema izmišljenih prevoda niti sidara. Generator i dodatna provera potvrđuju svih 219 jedinstvenih prevodilačkih segmenata šest blogova, ne samo naslove i sažetke.

### Mobilni i desktop prikaz

Na širini 390 px provereno je svih 16 članaka i tri arhive: nema horizontalnog prelivanja, tekstovi prepisa imaju najmanje 16 px, a preklopnici ostaju dostupni. Vizuelno provereni PFAS blog, Ambipak događaj i engleska blog arhiva; desktop arhiva proverena i na 1280 px. Nema zabeleženih grešaka JavaScript konzole u proveravanim prikazima. Ovo je provera u pregledaču, ne na fizičkom telefonu.

## Održavanje

- `src/content/blog.en.json`: puni prevodi blogova, SEO opisi i alt opisi. Ključevi su izvorni srpski tekstualni segmenti.
- `scripts/generate-english-blog.mjs`: pre svakog builda generiše `public/en/blog/*.html` iz postojećeg srpskog šablona i rečnika. Ako izvor dobije nepreveden segment, build se prekida umesto da tiho objavi srpski tekst na EN stranici.
- `src/content/graphics.en.json` i `GraphicText.vue`: zajednički čitljivi engleski prepisi. Generator blogova koristi isti izvor kao Vue vesti i događaji.
- `src/components/blog/posts.js`: jedinstveni podaci kartica za početnu i arhivu.
- Vesti zadržavaju postojeće komponente i `news.js`; `english.js` registruje svih šest EN varijanti.
- Događaji zadržavaju `events.js`, `Events.vue` i `EventPage.vue`; tekstove lokalizuje postojeći rečnik `src/locales/en.js`.
- Jezik određuje HTML lang; nema preusmeravanja po jeziku pregledača.
- Verzija URL-a statičkog blog CSS-a sprečava zadržavanje prethodnih stilova u kešu.

## Stručni pregled pre objave

Radni prevodi prenose postojeći sadržaj, uključujući njegove datume i stručne tvrdnje; ovo nije ažuriranje propisa. Potvrditi nazive DoC (Compliance za FCM, Conformity u PPWR tekstu), FCM, PIF, GMP, stručna zvanja i nazive institucija iz ranijeg izdanja. Izvorna PPWR infografika koristi oznake „Cr (IV)“ i „TIF TOF“; one su jasno označene u engleskom prepisu kao oznake originala, bez tihog ispravljanja. Klijentkinja treba da potvrdi stručni smisao izvornog sadržaja i prevoda.

## Objava

Lokalni pregled: http://127.0.0.1:4174/en/ . Posle odobrenja tekstova preneti sadržaj `dist/` u postojeći koren sajta, uključujući `assets/`, `en/`, izmenjene srpske HTML stranice, `blog/blog.css` i sitemap. Ne prenositi `src/`, `node_modules/` ili dokumentaciju. Prvo preneti resurse, zatim HTML i sitemap; ne uklanjati stare resurse dok novi HTML nije dostupan.

Slika `src/assets/images/ambipak_vebinar.jpg` je sada praćena Gitom i ulazi u build. U ovom koraku nije menjana.

## Izmenjeni postojeći fajlovi

- `dogadjaji/ambipak-vebinar.html`
- `dogadjaji/bezbednost-predmeta-opste-upotrebe.html`
- `dogadjaji/index.html`
- `dogadjaji/kozmetika-suplementi-i-online-prodaja.html`
- `dogadjaji/seminari-i-strucna-savetovanja.html`
- `package.json`
- `public/blog/ambalaza-bezbedna-za-hranu.html`
- `public/blog/blog.css`
- `public/blog/deklaracija-o-usaglasenosti-doc.html`
- `public/blog/instagram-kozmetika-i-bezbednost-proizvoda.html`
- `public/blog/izmene-eu-regulative-1223-2009.html`
- `public/blog/pfas-ppwr-i-laboratorijska-ispitivanja.html`
- `public/blog/ppwr-clan-5-tacka-5.html`
- `public/sitemap.xml`
- `src/components/BlogPreview.vue`
- `src/components/Events.vue`
- `src/components/NewsArchive.vue`
- `src/components/events/EventPage.vue`
- `src/components/events/events.js`
- `src/components/news/en/LabReportContent.vue`
- `src/components/news/en/SerbianFcmDocContent.vue`
- `src/components/news/english.js`
- `src/locales/en.js`
- `vesti/fcm-migracija-i-sadrzaj.html`
- `vesti/pfas-doc-ppwr.html`
- `vesti/pfhxa-reach.html`
- `vesti/reciklirani-sadrzaj-pet.html`
- `vite.config.js`

## Novi fajlovi

- `en/blog/index.html`
- `en/events/ambipak-vebinar.html`
- `en/events/bezbednost-predmeta-opste-upotrebe.html`
- `en/events/index.html`
- `en/events/kozmetika-suplementi-i-online-prodaja.html`
- `en/events/seminari-i-strucna-savetovanja.html`
- `en/news/fcm-migracija-i-sadrzaj.html`
- `en/news/pfas-doc-ppwr.html`
- `en/news/pfhxa-reach.html`
- `en/news/reciklirani-sadrzaj-pet.html`
- `public/en/blog/ambalaza-bezbedna-za-hranu.html`
- `public/en/blog/deklaracija-o-usaglasenosti-doc.html`
- `public/en/blog/instagram-kozmetika-i-bezbednost-proizvoda.html`
- `public/en/blog/izmene-eu-regulative-1223-2009.html`
- `public/en/blog/pfas-ppwr-i-laboratorijska-ispitivanja.html`
- `public/en/blog/ppwr-clan-5-tacka-5.html`
- `scripts/generate-english-blog.mjs`
- `src/blog-main.js`
- `src/components/GraphicText.vue`
- `src/components/blog/BlogArchive.vue`
- `src/components/blog/posts.js`
- `src/components/news/en/FcmMigrationContent.vue`
- `src/components/news/en/PetRecycledContent.vue`
- `src/components/news/en/PfasDocContent.vue`
- `src/components/news/en/PfhxaReachContent.vue`
- `src/content/blog.en.json`
- `src/content/graphics.en.json`
