import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { pageMetadata, SITE_URL } from '../src/lib/pageMetadata.js'

const siteUrl = SITE_URL
const routes = Object.entries(pageMetadata).map(([path, metadata]) => ({ path, ...metadata }))

/* Route metadata is shared with the React app so initial HTML and hydrated metadata stay aligned. */


const root = resolve('dist')
const template = await readFile(resolve(root, 'index.html'), 'utf8')
const serverEntry = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function upsertMeta(html, selector, tag) {
  const pattern = new RegExp(`<meta\\s+[^>]*${selector}[^>]*>`, 'i')
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `  ${tag}\n  </head>`)
}

function addStructuredData(html, route) {
  const pageUrl = `${siteUrl}${route.path}`
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: route.title,
    description: route.description,
    url: pageUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: 'IPU Student Utility Hub',
      url: `${siteUrl}/`,
    },
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: route.breadcrumb.map((name, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      ...(index === 0 ? { item: `${siteUrl}/` } : index === route.breadcrumb.length - 1 ? { item: pageUrl } : {}),
    })),
  }
  const scripts = [data, breadcrumb]
    .map((item) => `<script type="application/ld+json">${JSON.stringify(item)}</script>`)
    .join('\n  ')
  return html.replace('</head>', `  ${scripts}\n  </head>`)
}

for (const route of routes) {
  let html = template
  const canonical = `${siteUrl}${route.path}`
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`)
  html = upsertMeta(html, 'name="description"', `<meta name="description" content="${escapeHtml(route.description)}" />`)
  html = upsertMeta(html, 'property="og:title"', `<meta property="og:title" content="${escapeHtml(route.title)}" />`)
  html = upsertMeta(html, 'property="og:description"', `<meta property="og:description" content="${escapeHtml(route.description)}" />`)
  html = upsertMeta(html, 'property="og:url"', `<meta property="og:url" content="${canonical}" />`)
  html = upsertMeta(html, 'name="twitter:card"', '<meta name="twitter:card" content="summary" />')
  html = html.replace(/<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`)
  html = addStructuredData(html, route)

  const markup = serverEntry.render(route.path)
  html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`)

  const output = route.path === '/' ? resolve(root, 'index.html') : resolve(root, route.path.slice(1), 'index.html')
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, html, 'utf8')
}

console.log(`Prerendered ${routes.length} routes into dist/.`)
