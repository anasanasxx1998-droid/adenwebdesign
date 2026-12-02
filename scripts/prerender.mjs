import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { company, getRouteMeta, getRoutePaths, pathInLocale, renderPage } from '../.prerender/entry-server.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = path.join(root, 'dist')
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const { VITE_SITE_URL } = loadEnv('production', root, 'VITE_')
const origin = VITE_SITE_URL ? new URL(VITE_SITE_URL) : undefined
if (origin && (!['https:', 'http:'].includes(origin.protocol) ||
    origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash)) {
  throw new Error('VITE_SITE_URL must be an HTTP(S) origin without a path or credentials.')
}

const sitemapOrigin = origin ?? new URL(company.website)
const routes = getRoutePaths()
const socialImage = origin && new URL('/assets/awd-logo.jpg', origin).href

function escape(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char])
}

function canonicalPath(route, locale) {
  return route === '/' ? `/${locale}` : route
}

function headFor(route) {
  const { title, description, locale, valid } = getRouteMeta(route)
  const canonical = origin && valid ? new URL(canonicalPath(route, locale), origin).href : undefined
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Aden Web Design',
    alternateName: 'عدن ويب ديزاين',
    url: new URL('/', origin ?? sitemapOrigin).href,
    email: company.email,
    telephone: company.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Aden', addressCountry: 'YE' },
    ...(origin ? { logo: socialImage } : {}),
  }
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:locale" content="${locale === 'ar' ? 'ar_YE' : 'en_US'}">`,
    `<meta property="og:locale:alternate" content="${locale === 'ar' ? 'en_US' : 'ar_YE'}">`,
  ]
  if (socialImage && valid) {
    tags.push(
      `<meta property="og:image" content="${escape(socialImage)}">`,
      '<meta property="og:image:width" content="709">',
      '<meta property="og:image:height" content="709">',
    )
  }
  if (valid) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
    )
    for (const language of ['ar', 'en', 'x-default']) {
      const candidate = pathInLocale(route, language === 'en' ? 'en' : 'ar')
      const href = origin ? new URL(candidate, origin).href : candidate
      tags.push(`<link rel="alternate" hreflang="${language}" href="${escape(href)}">`)
    }
  } else {
    tags.push('<meta name="robots" content="noindex">')
  }
  if (canonical) {
    tags.push(`<link rel="canonical" href="${escape(canonical)}">`, `<meta property="og:url" content="${escape(canonical)}">`)
  }
  return tags.join('\n    ')
}

async function writePage(route) {
  const { locale } = getRouteMeta(route)
  const file = route === '/404' ? path.join(dist, '404.html') : path.join(dist, route.slice(1), 'index.html')
  const html = template
    .replace('lang="ar" dir="rtl"', `lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`)
    .replace('<!--head-->', () => headFor(route))
    .replace('id="root"', `id="root" data-page="${escape(route)}"`)
    .replace('<!--app-->', () => renderPage(route))
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

const sitemap = routes.map((route) => {
  const loc = escape(new URL(route, sitemapOrigin).href)
  const alternates = ['ar', 'en', 'x-default'].map((language) => {
    const candidate = pathInLocale(route, language === 'en' ? 'en' : 'ar')
    return `<xhtml:link rel="alternate" hreflang="${language}" href="${escape(new URL(candidate, sitemapOrigin).href)}" />`
  })
  return `  <url><loc>${loc}</loc>${alternates.join('')}</url>`
})

await Promise.all([
  ...['/', ...routes, '/404'].map(writePage),
  writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap.join('\n')}\n</urlset>\n`),
  writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', sitemapOrigin).href}\n`),
])
console.log(`Prerendered ${routes.length + 2} HTML pages.`)
