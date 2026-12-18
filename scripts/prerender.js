import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.resolve(rootDir, 'dist')
const distSsrDir = path.resolve(rootDir, 'dist-ssr')
const publicDir = path.resolve(rootDir, 'public')

const TODAY = new Date().toISOString().split('T')[0]

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function serializeJsonLd(graph) {
  return JSON.stringify(graph).replace(/</g, '\\u003c')
}

function renderDocument(rawTemplate, appHtml, head) {
  let pageHtml = rawTemplate

  pageHtml = pageHtml.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
  pageHtml = pageHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    () => `<title>${escapeHtml(head.title)}</title>`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+name="description"[\s\S]*?>/i,
    () => `<meta name="description" content="${escapeAttr(head.description)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+name="author"[\s\S]*?>/i,
    () => `<meta name="author" content="${escapeAttr(head.author)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+name="robots"[\s\S]*?>/i,
    () => `<meta name="robots" content="${escapeAttr(head.robots)}" />`
  )

  if (head.keywords.length > 0) {
    pageHtml = pageHtml.replace(
      /<meta\s+name="keywords"[\s\S]*?>/i,
      () => `<meta name="keywords" content="${escapeAttr(head.keywords.join(', '))}" />`
    )
  } else {
    pageHtml = pageHtml.replace(/\s*<meta\s+name="keywords"[\s\S]*?>/i, () => '')
  }

  pageHtml = pageHtml.replace(
    /<link\s+rel="canonical"[\s\S]*?>/i,
    () => `<link rel="canonical" href="${escapeAttr(head.canonical)}" />`
  )

  pageHtml = pageHtml.replace(
    /<meta\s+property="og:title"[\s\S]*?>/i,
    () => `<meta property="og:title" content="${escapeAttr(head.title)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:description"[\s\S]*?>/i,
    () => `<meta property="og:description" content="${escapeAttr(head.description)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:url"[\s\S]*?>/i,
    () => `<meta property="og:url" content="${escapeAttr(head.canonical)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:image"[\s\S]*?>/i,
    () => `<meta property="og:image" content="${escapeAttr(head.ogImage)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:image:width"[\s\S]*?>/i,
    () => `<meta property="og:image:width" content="${escapeAttr(head.ogImageWidth)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:image:height"[\s\S]*?>/i,
    () => `<meta property="og:image:height" content="${escapeAttr(head.ogImageHeight)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?>/i,
    () => `<meta property="og:image:alt" content="${escapeAttr(head.ogImageAlt)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:type"[\s\S]*?>/i,
    () => `<meta property="og:type" content="${escapeAttr(head.ogType)}" />`
  )

  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:title"[\s\S]*?>/i,
    () => `<meta name="twitter:title" content="${escapeAttr(head.title)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:description"[\s\S]*?>/i,
    () => `<meta name="twitter:description" content="${escapeAttr(head.description)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:image"[\s\S]*?>/i,
    () => `<meta name="twitter:image" content="${escapeAttr(head.ogImage)}" />`
  )
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:image:alt"[\s\S]*?>/i,
    () => `<meta name="twitter:image:alt" content="${escapeAttr(head.ogImageAlt)}" />`
  )

  if (head.jsonLdGraph) {
    const schemaTag = `\n  <script type="application/ld+json" id="route-jsonld">${serializeJsonLd(head.jsonLdGraph)}</script>\n</head>`
    pageHtml = pageHtml.replace('</head>', () => schemaTag)
  }

  return pageHtml
}

async function prerender() {
  console.log('🚀 Starting Zero-Dependency Vite SSG Pre-rendering Pipeline...')

  const templatePath = path.resolve(distDir, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build template not found at ${templatePath}. Run "vite build" first.`)
  }
  const rawTemplate = fs.readFileSync(templatePath, 'utf-8')

  const serverEntryPath = path.resolve(distSsrDir, 'entry-server.js')
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(
      `SSR server bundle not found at ${serverEntryPath}. Run "vite build --ssr" first.`
    )
  }

  const {
    render,
    SITE_URL,
    getPrerenderRoutes,
    getSitemapRoutes,
    getNotFoundSEO,
    resolveRouteHead
  } = await import(serverEntryPath)

  const routes = getPrerenderRoutes()
  const sitemapRoutes = getSitemapRoutes()

  for (const route of routes) {
    console.log(`  ➔ Pre-rendering route: ${route.path}`)
    const { html: appHtml } = render(route.path)
    const head = resolveRouteHead(route)
    const pageHtml = renderDocument(rawTemplate, appHtml, head)

    if (route.path === '/') {
      fs.writeFileSync(path.resolve(distDir, 'index.html'), pageHtml, 'utf-8')
    } else {
      const routeDir = path.resolve(distDir, route.path.replace(/^\//, ''))
      fs.mkdirSync(routeDir, { recursive: true })
      fs.writeFileSync(path.resolve(routeDir, 'index.html'), pageHtml, 'utf-8')
    }
  }

  // Pre-render dedicated 404.html so Cloudflare Pages returns HTTP 404 (not soft-404 HTTP 200)
  console.log('  ➔ Pre-rendering 404.html...')
  const notFoundSEO = getNotFoundSEO('/404')
  const { html: notFoundHtml } = render('/404')
  const notFoundPage = renderDocument(rawTemplate, notFoundHtml, resolveRouteHead(notFoundSEO))
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundPage, 'utf-8')

  // Generate dynamic sitemap.xml from indexable routes only
  console.log('  ➔ Generating canonical sitemap.xml...')
  let sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`
  for (const route of sitemapRoutes) {
    sitemapContent += `  <url>\n    <loc>${route.canonical}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${route.sitemap.changefreq}</changefreq>\n    <priority>${route.sitemap.priority}</priority>\n  </url>\n`
  }
  sitemapContent += `</urlset>\n`
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapContent, 'utf-8')
  fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), sitemapContent, 'utf-8')

  // Generate robots.txt
  console.log('  ➔ Generating AI-friendly robots.txt...')
  const robotsContent = `# Search Engine Bots
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

# AI Crawlers (AEO / GEO)
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

# Default for all other crawlers
User-agent: *
Allow: /

# Sitemap
Sitemap: ${SITE_URL}/sitemap.xml
`
  fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsContent, 'utf-8')
  fs.writeFileSync(path.resolve(publicDir, 'robots.txt'), robotsContent, 'utf-8')

  // Generate _redirects for Cloudflare Pages (no /* 200 catch-all so dist/404.html returns HTTP 404)
  console.log('  ➔ Generating Cloudflare Pages _redirects...')
  const redirectsContent = `# Legacy and Retired URL 301 Redirects
/transparency                     /about                            301
/projects/springboot-exploration  /projects/spring-boot-exploration 301
/projects/ventfit                 /projects                         301
/projects/react-tailwind-starter  /projects                         301
/projects/react-template          /projects                         301
`
  fs.writeFileSync(path.resolve(distDir, '_redirects'), redirectsContent, 'utf-8')
  fs.writeFileSync(path.resolve(publicDir, '_redirects'), redirectsContent, 'utf-8')

  // Clean up temporary dist-ssr directory
  console.log('  ➔ Cleaning up temporary dist-ssr directory...')
  fs.rmSync(distSsrDir, { recursive: true, force: true })

  console.log('✅ SSG Pre-rendering Pipeline completed successfully!\n')
}

prerender().catch((err) => {
  console.error('❌ Pre-rendering failed:', err)
  process.exit(1)
})
