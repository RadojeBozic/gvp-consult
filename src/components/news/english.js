export const englishNews = {
  'laboratorijski-izvestaj-ambalaza': {
    title: 'How long is a packaging laboratory test report “valid”?',
    excerpt: 'When packaging needs to be retested and how to distinguish legal requirements from customer requirements.',
    category: 'Packaging / Laboratory testing', dateLabel: 'September 2026',
    loadContent: () => import('./en/LabReportContent.vue'),
  },
  'doc-fcm-srbija': {
    title: 'Declarations of Compliance (DoC) — now fully applicable to FCM in Serbia',
    excerpt: "What Serbia's new rulebook means for Declarations of Compliance and supporting documentation.",
    category: 'FCM / Serbia',
    loadContent: () => import('./en/SerbianFcmDocContent.vue'),
  },
}
