import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
const root = fileURLToPath(new URL('../', import.meta.url))
const styleVersion = createHash('sha256').update(readFileSync(resolve(root, 'public/blog/blog.css'))).digest('hex').slice(0, 12)
const data = JSON.parse(readFileSync(resolve(root, 'src/content/blog.en.json'), 'utf8'))
const graphics = JSON.parse(readFileSync(resolve(root, 'src/content/graphics.en.json'), 'utf8'))
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const normalize = s => s.replace(/\s+/g, ' ').trim()
mkdirSync(resolve(root, 'public/en/blog'), { recursive: true })
for (const [slug, post] of Object.entries(data)) {
  const source = readFileSync(resolve(root, `public/blog/${slug}.html`), 'utf8')
  let body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1]
    .replace(/<nav data-language-switch[\s\S]*?<\/nav>/, '')
  body = body.replace(/>([^<>]+)</g, (match, text) => {
    const key = normalize(text)
    if (!key) return match
    // Existing documents use no text entities; reject unknown text instead of leaking Serbian.
    if (!(key in post.translations)) throw new Error(`Missing translation in ${slug}: ${key}`)
    return `>${escape(post.translations[key])}<`
  }).replaceAll('href="/"', 'href="/en/"')
  body = body.replace(/alt="[^"]*"/g, `alt="${escape(post.alt)}"`)
  const transcription = `<section class="graphic-translation" aria-label="English text from the graphic"><h2>English text from the graphic</h2>${graphics[slug].map(p => `<p>${escape(p)}</p>`).join('')}</section>`
  body = body.replace(/(<img[^>]*>)/, '$1' + transcription)
  const sr = `/blog/${slug}.html`, en = `/en/blog/${slug}.html`
  const nav = `<nav class="language-switch" aria-label="Language selection"><a href="${sr}" lang="sr" hreflang="sr" aria-label="Srpski">SR</a><span aria-hidden="true">/</span><a href="${en}" lang="en" hreflang="en" aria-label="English" aria-current="page">EN</a></nav><a class="back" href="/en/blog/">← All articles</a>`
  body = body.replace('<main class="container">', '<main class="container">' + nav)
  const url = 'https://gvpconsult.rs' + en
  const head = `<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escape(post.title)}</title><meta name="description" content="${escape(post.description)}"><link rel="stylesheet" href="/blog/blog.css?v=${styleVersion}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="sr" href="https://gvpconsult.rs${sr}"><link rel="alternate" hreflang="en" href="${url}"><meta property="og:type" content="article"><meta property="og:locale" content="en_GB"><meta property="og:site_name" content="GVP Consult"><meta property="og:url" content="${url}"><meta property="og:title" content="${escape(post.title)}"><meta property="og:description" content="${escape(post.description)}"><meta property="og:image" content="https://gvpconsult.rs/og-image.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(post.title)}"><meta name="twitter:description" content="${escape(post.description)}"><meta name="twitter:image" content="https://gvpconsult.rs/og-image.jpg">`
  writeFileSync(resolve(root, `public/en/blog/${slug}.html`), `<!doctype html>\n<html lang="en"><head>${head}</head><body>${body}</body></html>\n`)
}
console.log(`Generated ${Object.keys(data).length} complete English blog articles`)
