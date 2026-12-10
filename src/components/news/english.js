export const englishNews = {
  'laboratorijski-izvestaj-ambalaza': {
    title: 'How long is a packaging laboratory test report “valid”?',
    imageAlt: 'Infographic explaining packaging test reports and retesting requirements',
    excerpt: 'When packaging needs to be retested and how to distinguish legal requirements from customer requirements.',
    category: 'Packaging / Laboratory testing', dateLabel: 'September 2026',
    loadContent: () => import('./en/LabReportContent.vue'),
  },
  'doc-fcm-srbija': {
    title: 'Declarations of Compliance (DoC) — now fully applicable to FCM in Serbia',
    imageAlt: 'Infographic on Serbia’s new Rulebook and food contact material declarations',
    excerpt: "What Serbia's new rulebook means for Declarations of Compliance and supporting documentation.",
    category: 'FCM / Serbia',
    loadContent: () => import('./en/SerbianFcmDocContent.vue'),
  },

  "fcm-migracija-i-sadrzaj": {
    "title": "FCM: substance migration is not the same as substance content",
    "excerpt": "How to distinguish substance migration from content when interpreting food contact material test reports.",
    "category": "FCM / Food contact materials",
    "imageAlt": "FCM: substance migration is not the same as substance content",
    loadContent: () => import('./en/FcmMigrationContent.vue'),
  },
  "reciklirani-sadrzaj-pet": {
    "title": "Calculating recycled content in single-use PET bottles",
    "excerpt": "The European Commission methodology for calculating, verifying and reporting recycled content in single-use PET bottles.",
    "category": "EU regulations",
    "imageAlt": "Euro sculpture outside the European Central Bank in Frankfurt",
    loadContent: () => import('./en/PetRecycledContent.vue'),
  },
  "pfas-doc-ppwr": {
    "title": "Declarations of Conformity (DoC) take on a new role under the PPWR",
    "excerpt": "What the new PPWR PFAS requirements mean for packaging declarations and compliance documentation.",
    "category": "PPWR / Food contact materials",
    "imageAlt": "English cover of the CFREP guidelines for PFAS compliance under Article 5(5) PPWR",
    loadContent: () => import('./en/PfasDocContent.vue'),
  },
  "pfhxa-reach": {
    "title": "New EU restrictions: what does REACH introduce from 10 October 2026?",
    "excerpt": "PFHxA restrictions under REACH and their relationship with PPWR food packaging requirements.",
    "category": "REACH / EU regulations",
    "imageAlt": "New EU restrictions: what does REACH introduce from 10 October 2026?",
    loadContent: () => import('./en/PfhxaReachContent.vue'),
  },
}
