import { isEnglish } from '../../locales/index.js'
import { englishNews } from './english.js'
import petImage from '../../assets/images/news/2026-07-06-pet-recycled-content.jpg'
import fcmImage from '../../assets/images/news/2026-07-06-fcm-migration-content.jpg'
import pfasImage from '../../assets/images/news/2026-07-28-pfas-doc.jpg'

import LabReportContentImage from '../../assets/images/news/koliko_vazi.jpg'
import SerbianFcmDocContentImage from '../../assets/images/news/deklaracija_o_usaglasenosti.jpg'
import PfhxaReachContentImage from '../../assets/images/news/nova_ogranicenja.jpg'

const previousNews = [
  {
    slug: 'reciklirani-sadrzaj-pet',
    date: '2026-07-06',
    category: 'EU regulativa',
    title: 'Proračun recikliranog sadržaja u PET bocama za jednokratnu upotrebu',
    excerpt: 'Evropska komisija objavila je metodologiju za izračunavanje, proveru i izveštavanje o recikliranom sadržaju u PET bocama.',
    image: petImage,
    loadContent: () => import('./PetRecycledContent.vue'),
  },
  {
    slug: 'fcm-migracija-i-sadrzaj',
    date: '2026-07-06',
    category: 'FCM / Materijali u kontaktu sa hranom',
    title: 'FCM: Migracija supstance nije isto što i sadržaj supstance',
    excerpt: 'Kako razlikovati migraciju od sadržaja supstance pri tumačenju izveštaja o ispitivanju materijala u kontaktu sa hranom.',
    image: fcmImage,
    loadContent: () => import('./FcmMigrationContent.vue'),
  },
  {
    slug: 'pfas-doc-ppwr',
    date: '2026-07-28',
    category: 'PPWR / Food Contact Materials',
    title: 'Declaration of Conformity (DoC) dobija novu ulogu prema PPWR uredbi',
    excerpt: 'Šta novi PPWR zahtevi za PFAS znače za deklaracije o usaglašenosti ambalaže u kontaktu sa hranom.',
    image: pfasImage,
    loadContent: () => import('./PfasDocContent.vue'),
  },
].sort((first, second) => second.date.localeCompare(first.date))

// Nove objave su navedene redom kojim se prikazuju na početnoj strani.
export const news = [
  {
    slug: 'laboratorijski-izvestaj-ambalaza',
    date: '2026-09',
    dateLabel: 'Septembar 2026',
    category: 'Ambalaža / Laboratorijska ispitivanja',
    title: 'Koliko dugo „važi“ izveštaj o laboratorijskom ispitivanju ambalaže?',
    excerpt: 'Kada je potrebno ponoviti laboratorijsko ispitivanje ambalaže i kako razlikovati zakonske zahteve od zahteva kupca.',
    image: LabReportContentImage,
    showFullImage: true,
    loadContent: () => import('./LabReportContent.vue'),
  },
  {
    slug: 'doc-fcm-srbija',
    category: 'FCM / Srbija',
    title: 'Deklaracija o usaglašenosti (DoC) – sada u punoj primeni i za FCM u Srbiji',
    excerpt: 'Šta novi pravilnik u Srbiji znači za deklaracije o usaglašenosti i prateću dokumentaciju.',
    image: SerbianFcmDocContentImage,
    showFullImage: true,
    loadContent: () => import('./SerbianFcmDocContent.vue'),
  },
  {
    slug: 'pfhxa-reach',
    category: 'REACH / EU regulativa',
    title: 'Nova ograničenja u EU: Šta donosi REACH regulativa od 10.10.2026. godine?',
    excerpt: 'Pregled ograničenja za PFHxA i njihovog odnosa sa PPWR zahtevima za ambalažu za hranu.',
    image: PfhxaReachContentImage,
    showFullImage: true,
    loadContent: () => import('./PfhxaReachContent.vue'),
  },
  ...previousNews,
]

export function newsUrl(slug) {
  return isEnglish ? `/en/news/${slug}.html` : `/vesti/${slug}.html`
}

export function localizedNews() {
  return isEnglish
    ? news.map(post => {
      const translation = englishNews[post.slug]
      if (!translation) throw new Error(`Missing English news translation: ${post.slug}`)
      return { ...post, ...translation }
    })
    : news
}
export function hasEnglishVersion(slug) { return Boolean(englishNews[slug]) }
