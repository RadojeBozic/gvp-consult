import { t } from '../../locales/index.js'
import bezbednaAmbalaza from '../../assets/images/bezbedna_ambalaza.jpg'
import izmeneKozmetika from '../../assets/images/izmene_kozmetika.jpg'
import kozmetika from '../../assets/images/kozmetika.jpg'
import nebezbednaAmbalaza from '../../assets/images/nebezbedna_ambalaza.jpg'
import pfas from '../../assets/images/pfas.jpg'
import ppwr from '../../assets/images/ppwr.jpg'

export const posts = [
    {
    image: bezbednaAmbalaza,
    category: t("DoC · Ambalaža"),
    title: t("Deklaracija o usaglašenosti za ambalažu za pakovanje hrane"),
    excerpt:
      t("Zašto DoC nije samo formalnost, već ključni dokaz bezbednosti, sledljivosti i regulatorne usklađenosti."),
    link: '/blog/deklaracija-o-usaglasenosti-doc.html'
  },
  {
  image: izmeneKozmetika,
  category: t("Kozmetika · EU regulativa"),
  title: t("Izmene u EU regulativi 1223/2009 za kozmetičke proizvode"),
  excerpt:
    t("Pregled važnih izmena u aneksima i njihov značaj za proizvođače, uvoznike i distributere kozmetike."),
    link: '/blog/izmene-eu-regulative-1223-2009.html'
},
 {
  image: kozmetika,
  category: t("E-commerce · Potrošači"),
  title: t("Kupujete kozmetiku, suplemente ili „kreme koje leče“?"),
  excerpt:
    t("Instagram i online prodaja nisu dokaz kvaliteta i bezbednosti proizvoda. Pre kupovine proverite dokumentaciju."),
    link: '/blog/instagram-kozmetika-i-bezbednost-proizvoda.html'
},
  {
    image: nebezbednaAmbalaza,
    category: t("Ambalaža · Rizici"),
    title: t("Da li vaša ambalaža ima potvrdu da je bezbedna za hranu?"),
    excerpt:
      t("Bez odgovarajuće dokumentacije mogu nastati problemi kod HACCP, IFS provera, izvoza i inspekcijskih kontrola."),
    link: '/blog/ambalaza-bezbedna-za-hranu.html'
  },
  {
  image: pfas,
  category: t("PFAS · Laboratorije"),
  title: t("PFAS, PPWR i izazovi laboratorijskih ispitivanja"),
  excerpt:
    t("Zašto nejasna metodologija može proizvođačima i laboratorijama stvoriti dodatne troškove i regulatornu nesigurnost."),
  link: '/blog/pfas-ppwr-i-laboratorijska-ispitivanja.html'
},
  {
  image: ppwr,
  category: t("PPWR · Regulativa"),
  title: t("PPWR član 5 tačka 5 — kamen spoticanja za ambalažu"),
  excerpt:
    t("Novi zahtevi za ambalažu za hranu otvaraju ozbiljna pitanja o metodologiji, analizama i dokazivanju usklađenosti."),
  link: '/blog/ppwr-clan-5-tacka-5.html'
},
]
