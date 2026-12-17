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

async function prerender() {
  console.log('🚀 Starting Zero-Dependency Vite SSG Pre-rendering Pipeline...')

  const templatePath = path.resolve(distDir, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build template not found at ${templatePath}. Run "vite build" first.`)
  }
  const rawTemplate = fs.readFileSync(templatePath, 'utf-8')

  const serverEntryPath = path.resolve(distSsrDir, 'entry-server.js')
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`SSR server bundle not found at ${serverEntryPath}. Run "vite build --ssr" first.`)
  }

  const {
    render,
    SITE_URL,
    DEFAULT_OG_IMAGE,
    getPrerenderRoutes,
    getSitemapRoutes,
    buildJsonLdGraph
  } = await import(serverEntryPath)

  const routes = getPrerenderRoutes()
  const sitemapRoutes = getSitemapRoutes()

  for (const route of routes) {
    console.log(`  ➔ Pre-rendering route: ${route.path}`)
    const { html: appHtml } = render(route.path)

    let pageHtml = rawTemplate
    const ogImage = route.ogImage || DEFAULT_OG_IMAGE
    const robots = route.noindex ? 'noindex, follow' : 'index, follow'

    // 1. Inject rendered component tree into root container
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

    // 2. Replace <title>
    pageHtml = pageHtml.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(route.title)}</title>`
    )

    // 3. Replace meta description, robots, and keywords
    pageHtml = pageHtml.replace(
      /<meta\s+name="description"[\s\S]*?>/i,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    )
    pageHtml = pageHtml.replace(
      /<meta\s+name="robots"[\s\S]*?>/i,
      `<meta name="robots" content="${robots}" />`
    )
    if (route.keywords && route.keywords.length > 0) {
      pageHtml = pageHtml.replace(
        /<meta\s+name="keywords"[\s\S]*?>/i,
        `<meta name="keywords" content="${escapeAttr(route.keywords.join(', '))}" />`
      )
    } else {
      pageHtml = pageHtml.replace(/\s*<meta\s+name="keywords"[\s\S]*?>/i, '')
    }

    // 4. Replace canonical URL tag
    pageHtml = pageHtml.replace(
      /<link\s+rel="canonical"[\s\S]*?>/i,
      `<link rel="canonical" href="${escapeAttr(route.canonical)}" />`
    )

    // 5. Replace Open Graph tags
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:title"[\s\S]*?>/i,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    )
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:description"[\s\S]*?>/i,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    )
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:url"[\s\S]*?>/i,
      `<meta property="og:url" content="${escapeAttr(route.canonical)}" />`
    )
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:image"[\s\S]*?>/i,
      `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
    )
    if (route.ogType) {
      pageHtml = pageHtml.replace(
        /<meta\s+property="og:type"[\s\S]*?>/i,
        `<meta property="og:type" content="${escapeAttr(route.ogType)}" />`
      )
    }

    // 6. Replace Twitter Card tags
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:title"[\s\S]*?>/i,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
    )
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:description"[\s\S]*?>/i,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
    )
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:image"[\s\S]*?>/i,
      `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
    )

    // 7. Inject Route-Specific JSON-LD @graph Schema if present
    const jsonLdGraph = buildJsonLdGraph(route.schema)
    if (jsonLdGraph) {
      const schemaJson = JSON.stringify(jsonLdGraph)
      const schemaTag = `\n  <script type="application/ld+json" id="route-jsonld">${schemaJson}</script>\n</head>`
      pageHtml = pageHtml.replace('</head>', schemaTag)
    }

    // 8. Write static HTML file into dist
    if (route.path === '/') {
      fs.writeFileSync(path.resolve(distDir, 'index.html'), pageHtml, 'utf-8')
    } else {
      const routeDir = path.resolve(distDir, route.path.replace(/^\//, ''))
      fs.mkdirSync(routeDir, { recursive: true })
      fs.writeFileSync(path.resolve(routeDir, 'index.html'), pageHtml, 'utf-8')
    }
  }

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

  // Generate _redirects for Cloudflare Pages
  console.log('  ➔ Generating Cloudflare Pages _redirects...')
  const redirectsContent = `# Legacy and Mismatched URL 301 Redirects
/transparency                     /about                           301
/projects/springboot-exploration  /projects/spring-boot-exploration 301
/projects/react-template          /projects/react-tailwind-starter  301

# SPA fallback
/*                                /index.html                      200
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
