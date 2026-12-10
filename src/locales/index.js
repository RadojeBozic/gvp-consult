import english from './en.js'

// Each HTML entry sets its language before Vue is mounted. No browser-language redirect.
export const isEnglish = document.documentElement.lang === 'en'
export function t(source) {
  return isEnglish ? (english[source] ?? source) : source
}
