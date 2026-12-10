import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { englishNews } from '../src/components/news/english.js'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const slugs = [...read('../src/components/news/news.js').matchAll(/slug: '([^']+)'/g)].map(match => match[1])
assert.deepEqual(Object.keys(englishNews).sort(), [...slugs].sort(), 'Published SR and EN news must match')
for (const slug of slugs) {
  const translation = englishNews[slug]
  for (const field of ['title', 'excerpt', 'category', 'imageAlt']) {
    assert.ok(translation[field]?.trim(), `${slug}: missing English ${field}`)
  }
  const component = translation.loadContent.toString().match(/import\(['"](.+?)['"]\)/)?.[1]
  assert.ok(component && existsSync(new URL(`../src/components/news/${component}`, import.meta.url)), `${slug}: missing English content`)
  for (const [directory, language, otherDirectory, otherLanguage] of [['vesti', 'sr', 'en/news', 'en'], ['en/news', 'en', 'vesti', 'sr']]) {
    const html = read(`../${directory}/${slug}.html`)
    assert.ok(html.includes(`lang="${language}"`), `${slug}: incorrect language`)
    assert.ok(html.includes(`data-slug="${slug}"`), `${slug}: incorrect article entry`)
    assert.ok(html.includes(`href="https://gvpconsult.rs/${directory}/${slug}.html"`), `${slug}: missing canonical`)
    assert.ok(html.includes(`hreflang="${otherLanguage}" href="https://gvpconsult.rs/${otherDirectory}/${slug}.html"`), `${slug}: missing translation link`)
    assert.ok(read('../public/sitemap.xml').includes(`https://gvpconsult.rs/${directory}/${slug}.html`), `${slug}: missing sitemap URL`)
  }
}
console.log(`News translation check passed: ${slugs.length} SR / ${slugs.length} EN articles.`)
