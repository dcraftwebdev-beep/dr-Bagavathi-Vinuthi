// Renders every route to static HTML after `vite build` and `vite build --ssr`.
// SITE_URL can override the live address used in canonical URLs and sitemap.xml.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const site = (process.env.SITE_URL || 'https://www.drbagavathivinuthiuro.com').replace(/\/$/, '')

const { render, routes } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const setTag = (html, pattern, replacement) => (pattern.test(html) ? html.replace(pattern, replacement) : html)

for (const route of routes) {
  const { html, meta } = render(route)
  let page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  if (meta) {
    page = setTag(page, /<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    if (meta.description) {
      page = setTag(page, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
      page = setTag(page, /(<meta property="og:description" content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    }
    page = setTag(page, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
  }
  if (site) {
    const url = `${site}${route === '/' ? '/' : route}`
    page = page.replace('</head>', `    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site}/images/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:image" content="${site}/images/og-image.jpg" />\n  </head>`)
  }
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page)
}

// 404 page for static hosts
const notFound = render('/page-not-found')
fs.writeFileSync(
  path.join(dist, '404.html'),
  template
    .replace('<div id="root"></div>', `<div id="root">${notFound.html}</div>`)
    .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>'),
)

if (site) {
  const urls = routes.map((r) => `  <url><loc>${site}${r === '/' ? '/' : r}</loc></url>`).join('\n')
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
}

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${routes.length} routes${site ? ` for ${site}` : ' (set SITE_URL for canonical URLs and sitemap)'}`)
