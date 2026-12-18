import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { describe, it } from 'node:test'

const rootDir = path.resolve(import.meta.dirname, '..')
const distDir = path.resolve(rootDir, 'dist')
const distSsrDir = path.resolve(rootDir, 'dist-ssr')

const SITE_URL = 'https://mattrmost.com'
const PERSON_ID = `${SITE_URL}/#person`

const INDEXABLE_ROUTES = [
  '/',
  '/projects',
  '/projects/ventnote',
  '/projects/investcount',
  '/projects/spring-boot-exploration',
  '/articles',
  '/about'
]

const RETIRED_PROJECT_ROUTES = ['/projects/ventfit', '/projects/react-tailwind-starter']

const LEGAL_ROUTES = [
  '/ventnote-privacy-policy',
  '/ventnote-oauth-privacy-policy',
  '/ventfit-privacy-policy'
]

const ALL_ROUTES = [...INDEXABLE_ROUTES, ...LEGAL_ROUTES]

function routeHtmlPath(route) {
  if (route === '/') return path.join(distDir, 'index.html')
  return path.join(distDir, route.replace(/^\//, ''), 'index.html')
}

function readRouteHtml(route) {
  const filePath = routeHtmlPath(route)
  assert.ok(fs.existsSync(filePath), `Expected pre-rendered HTML at ${filePath}`)
  return fs.readFileSync(filePath, 'utf-8')
}

function readCombinedCss() {
  const assetsDir = path.join(distDir, 'assets')
  const cssFiles = fs.readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
  assert.ok(cssFiles.length > 0, 'Expected at least one built CSS bundle')
  return cssFiles.map((file) => fs.readFileSync(path.join(assetsDir, file), 'utf-8')).join('\n')
}

function extractMeta(html, attr, key) {
  const attrFirst = `<meta[^>]*\\b${attr}=["']${key}["'][^>]*\\bcontent=["']([^"']*)["'][^>]*>`
  const contentFirst = `<meta[^>]*\\bcontent=["']([^"']*)["'][^>]*\\b${attr}=["']${key}["'][^>]*>`
  const match = html.match(new RegExp(`${attrFirst}|${contentFirst}`, 'i'))
  return match ? (match[1] ?? match[2] ?? null) : null
}

function extractCanonical(html) {
  const relFirst = '<link[^>]*\\brel=["\']canonical["\'][^>]*\\bhref=["\']([^"\']*)["\'][^>]*>'
  const hrefFirst = '<link[^>]*\\bhref=["\']([^"\']*)["\'][^>]*\\brel=["\']canonical["\'][^>]*>'
  const match = html.match(new RegExp(`${relFirst}|${hrefFirst}`, 'i'))
  return match ? (match[1] ?? match[2] ?? null) : null
}

function extractJsonLdScripts(html) {
  const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  return [...html.matchAll(regex)].map((m) => JSON.parse(m[1]))
}

function referencesPersonId(value) {
  if (!value || typeof value !== 'object') return false
  if (Array.isArray(value)) return value.some(referencesPersonId)
  if (value['@id'] === PERSON_ID) return true
  return Object.values(value).some(referencesPersonId)
}

function graphReferencesPerson(graph) {
  return graph.some((node) => {
    if (node['@id'] === PERSON_ID) return false
    return referencesPersonId(node)
  })
}

describe('Build-output SSG seam (dist/)', () => {
  it('pre-renders every expected route with non-empty root HTML', () => {
    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route)
      const rootMatch = html.match(/<div id="root">([\s\S]*?)<\/div>/)
      assert.ok(rootMatch && rootMatch[1].trim().length > 0, `Route ${route} rendered empty #root`)
    }
  })

  it('pre-renders dedicated 404.html with single <h1>, noindex, and no homepage JSON-LD', () => {
    const notFoundPath = path.join(distDir, '404.html')
    assert.ok(fs.existsSync(notFoundPath), 'Expected dist/404.html to be pre-rendered')
    const html = fs.readFileSync(notFoundPath, 'utf-8')
    const h1Matches = html.match(/<h1\b[^>]*>/gi) ?? []
    assert.equal(h1Matches.length, 1, `Expected 1 <h1> on 404.html, found ${h1Matches.length}`)
    assert.match(html, /Page Not Found/i)
    assert.equal(extractMeta(html, 'name', 'robots'), 'noindex, follow')
    assert.equal(extractJsonLdScripts(html).length, 0)
  })

  it('renders exactly one <h1> per pre-rendered page', () => {
    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route)
      const h1Matches = html.match(/<h1\b[^>]*>/gi) ?? []
      assert.equal(
        h1Matches.length,
        1,
        `Expected exactly 1 <h1> on ${route}, found ${h1Matches.length}`
      )
    }
  })

  it('emits normalized canonical, og:url, title, description, and images on every route', () => {
    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route)
      const expectedCanonical = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
      assert.equal(extractCanonical(html), expectedCanonical, `Canonical mismatch on ${route}`)
      assert.equal(
        extractMeta(html, 'property', 'og:url'),
        expectedCanonical,
        `og:url mismatch on ${route}`
      )

      const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
      assert.ok(titleMatch && titleMatch[1].trim().length > 0, `Missing <title> on ${route}`)
      const description = extractMeta(html, 'name', 'description')
      assert.ok(description && description.trim().length > 0, `Missing description on ${route}`)
      assert.ok(extractMeta(html, 'property', 'og:image'), `Missing og:image on ${route}`)
      assert.ok(extractMeta(html, 'name', 'twitter:image'), `Missing twitter:image on ${route}`)
    }
  })

  it('emits valid @graph JSON-LD with embedded #person wherever referenced', () => {
    for (const route of INDEXABLE_ROUTES) {
      const html = readRouteHtml(route)
      const scripts = extractJsonLdScripts(html)
      assert.equal(scripts.length, 1, `Expected 1 JSON-LD on ${route}, found ${scripts.length}`)
      const payload = scripts[0]
      assert.equal(payload['@context'], 'https://schema.org', `Missing @context on ${route}`)
      assert.ok(Array.isArray(payload['@graph']), `Expected @graph array on ${route}`)
      const graph = payload['@graph']
      if (graphReferencesPerson(graph)) {
        const hasPerson = graph.some(
          (node) => node['@id'] === PERSON_ID && node['@type'] === 'Person'
        )
        assert.ok(hasPerson, `Route ${route} references ${PERSON_ID} without Person node`)
      }
    }

    for (const route of LEGAL_ROUTES) {
      const html = readRouteHtml(route)
      assert.equal(extractJsonLdScripts(html).length, 0, `Legal Page ${route} must omit JSON-LD`)
    }
  })

  it('sets index, follow on portfolio routes and noindex, follow on Legal Pages', () => {
    for (const route of INDEXABLE_ROUTES) {
      const html = readRouteHtml(route)
      assert.equal(extractMeta(html, 'name', 'robots'), 'index, follow', `Wrong robots on ${route}`)
    }

    for (const route of LEGAL_ROUTES) {
      const html = readRouteHtml(route)
      assert.equal(
        extractMeta(html, 'name', 'robots'),
        'noindex, follow',
        `Legal Page ${route} must be noindex, follow`
      )
      assert.equal(
        extractMeta(html, 'name', 'keywords'),
        null,
        `Legal Page ${route} should not inherit homepage keywords`
      )
    }
  })

  it('generates sitemap.xml containing only indexable routes and excluding Legal Pages', () => {
    const sitemapPath = path.join(distDir, 'sitemap.xml')
    assert.ok(fs.existsSync(sitemapPath), 'dist/sitemap.xml must exist')
    const sitemap = fs.readFileSync(sitemapPath, 'utf-8')
    const urlMatches = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    assert.equal(urlMatches.length, INDEXABLE_ROUTES.length, 'Unexpected <url> count in sitemap')

    for (const route of INDEXABLE_ROUTES) {
      const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
      assert.ok(urlMatches.includes(loc), `sitemap.xml missing ${loc}`)
    }

    for (const route of LEGAL_ROUTES) {
      const loc = `${SITE_URL}${route}`
      assert.ok(!urlMatches.includes(loc), `sitemap.xml must exclude Legal Page ${loc}`)
    }

    for (const route of RETIRED_PROJECT_ROUTES) {
      const loc = `${SITE_URL}${route}`
      assert.ok(!urlMatches.includes(loc), `sitemap.xml must exclude retired route ${loc}`)
      assert.equal(
        fs.existsSync(routeHtmlPath(route)),
        false,
        `Retired route ${route} should not be pre-rendered`
      )
    }
  })

  it('generates robots.txt and _redirects with exact 301 rules and no soft-404 catch-all', () => {
    const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf-8')
    assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))

    const redirects = fs.readFileSync(path.join(distDir, '_redirects'), 'utf-8')
    assert.match(redirects, /^\/transparency\s+\/about\s+301$/m)
    assert.match(
      redirects,
      /^\/projects\/springboot-exploration\s+\/projects\/spring-boot-exploration\s+301$/m
    )
    assert.match(redirects, /^\/projects\/ventfit\s+\/projects\s+301$/m)
    assert.match(redirects, /^\/projects\/react-tailwind-starter\s+\/projects\s+301$/m)
    assert.match(redirects, /^\/projects\/react-template\s+\/projects\s+301$/m)
    assert.doesNotMatch(redirects, /^\/\*\s+\/index\.html\s+200$/m)
  })

  it('emits crawlable <a> links for Flagship Case Studies and direct external links for lightweight Projects', () => {
    for (const route of ['/', '/projects']) {
      const html = readRouteHtml(route)
      assert.match(html, /<a\b[^>]*\bhref="\/projects\/ventnote"/i, `${route} missing VentNote <a>`)
      assert.match(
        html,
        /<a\b[^>]*\bhref="\/projects\/investcount"/i,
        `${route} missing InvestCount <a>`
      )
      assert.match(
        html,
        /<a\b[^>]*\bhref="\/projects\/spring-boot-exploration"/i,
        `${route} missing Spring Boot Exploration <a>`
      )
      assert.doesNotMatch(
        html,
        /<a\b[^>]*\bhref="\/projects\/ventfit"/i,
        `${route} must not link to retired /projects/ventfit`
      )
      assert.doesNotMatch(
        html,
        /<a\b[^>]*\bhref="\/projects\/react-tailwind-starter"/i,
        `${route} must not link to retired /projects/react-tailwind-starter`
      )
    }

    const projectsHtml = readRouteHtml('/projects')
    assert.match(
      projectsHtml,
      /<a\b[^>]*\bhref="https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.digiventure\.ventfit"/i,
      '/projects missing direct Play Store <a> link for VentFit'
    )
    assert.match(
      projectsHtml,
      /<a\b[^>]*\bhref="https:\/\/github\.com\/HellBus1\/ts-react-tailwind-starter"/i,
      '/projects missing direct GitHub <a> link for ts-react-tailwind-starter'
    )
    assert.ok(
      !projectsHtml.includes('hover:scale-105'),
      '/projects should not use hover:scale-105 transforms'
    )
  })

  it('pre-renders all three curated engineering Articles with verified dates, safe external links, and no ChatGPT post', () => {
    const articlesHtml = readRouteHtml('/articles')
    const homeHtml = readRouteHtml('/')

    const expectedArticles = [
      {
        title: 'Transactional: What Happens When the Process Fails?',
        url: 'https://fakrii.medium.com/transactional-what-happens-when-the-process-fails-161ac32e900c',
        iso: '2025-06-30',
        label: 'Jun 30, 2025'
      },
      {
        title:
          'Choosing a Garbage Collector in Spring Boot Effectively for Maximum Performance to Prevent Downtime',
        url: 'https://fakrii.medium.com/choosing-a-garbage-collector-in-spring-boot-effectively-for-maximum-performance-to-prevent-downtime-3836a49a4e08',
        iso: '2025-01-12',
        label: 'Jan 12, 2025'
      },
      {
        title:
          'React Native vs Flutter: Which Framework Reigns Supreme in Multiplatform Mobile Development?',
        url: 'https://fakrii.medium.com/react-native-vs-flutter-which-framework-reigns-supreme-in-multiplatform-mobile-development-8de6ec12cf60',
        iso: '2023-04-27',
        label: 'Apr 27, 2023'
      }
    ]

    for (const { title, url, iso, label } of expectedArticles) {
      const escaped = url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const safeExternalLinkPattern = new RegExp(
        `<a\\b(?=[^>]*\\bhref="${escaped}")(?=[^>]*\\brel="noopener noreferrer")(?=[^>]*\\btarget="_blank")[^>]*>`,
        'i'
      )
      const timePattern = new RegExp(
        `<time\\b[^>]*\\bdatetime="${iso}"[^>]*>${label}<\\/time>`,
        'i'
      )

      for (const [route, html] of [
        ['/articles', articlesHtml],
        ['/', homeHtml]
      ]) {
        assert.ok(html.includes(title), `${route} missing Article title "${title}"`)
        assert.match(html, safeExternalLinkPattern, `${route} missing safe <a> for ${url}`)
        assert.match(
          html,
          timePattern,
          `${route} missing verified publication date ${iso} (${label})`
        )
      }
    }

    // Dated 2023 ChatGPT post and stale AI-workflow copy removed
    for (const [route, html] of [
      ['/articles', articlesHtml],
      ['/', homeHtml]
    ]) {
      assert.ok(
        !html.includes('Boost Your Productivity with ChatGPT'),
        `${route} must not include removed 2023 ChatGPT post`
      )
    }

    assert.ok(
      !articlesHtml.includes('hover:scale-105'),
      '/articles should not use hover:scale-105 transforms'
    )
    assert.ok(
      !articlesHtml.includes('Articles &amp; Publications'),
      '/articles should use canonical Glossary term "Articles" rather than "Publications"'
    )
  })

  it('pre-renders /about with grounded Experience, direct contact channels, canonical LinkedIn, and no broken /resume.pdf or mailto form', () => {
    const aboutHtml = readRouteHtml('/about')

    // No broken /resume.pdf link and no mailto-hack form
    assert.ok(!aboutHtml.includes('/resume.pdf'), '/about must not link to missing /resume.pdf')
    assert.doesNotMatch(aboutHtml, /<form\b/i, '/about must not render a mailto-hack <form>')

    // Grounded Experience and updated 3+ years SEO description
    assert.ok(aboutHtml.includes('PT. SMBC Indonesia'), '/about missing PT. SMBC Indonesia')
    assert.match(aboutHtml, /2023\s*(?:–|&ndash;|-)\s*Present/i, '/about missing 2023 – Present')
    assert.ok(aboutHtml.includes('3+ years'), '/about missing 3+ years experience')
    const aboutDescription = extractMeta(aboutHtml, 'name', 'description')
    assert.ok(
      aboutDescription && aboutDescription.includes('3+ years'),
      '/about meta description should reflect 3+ years of experience'
    )

    // Canonical LinkedIn, direct email, and GitHub links (never broken /in/syubban-fakhriya)
    assert.match(
      aboutHtml,
      /<a\b[^>]*\bhref="https:\/\/www\.linkedin\.com\/in\/syubban\/"/i,
      '/about missing canonical LinkedIn link'
    )
    assert.ok(
      !aboutHtml.includes('syubban-fakhriya'),
      '/about must not contain broken syubban-fakhriya LinkedIn URL'
    )
    assert.match(
      aboutHtml,
      /<a\b[^>]*\bhref="mailto:mosmatter1@gmail\.com"/i,
      '/about missing direct mailto:mosmatter1@gmail.com link'
    )
    assert.match(
      aboutHtml,
      /<a\b[^>]*\bhref="https:\/\/github\.com\/HellBus1"/i,
      '/about missing direct GitHub link'
    )

    // Anti-slop and semantic color hygiene
    assert.ok(
      !aboutHtml.includes('#0a66c2') && !aboutHtml.includes('#e1306c'),
      '/about must not use hardcoded social hex colors'
    )
    assert.ok(
      !aboutHtml.includes('scale-105'),
      '/about should not use hover scale-105 zoom transforms'
    )
    assert.ok(
      !aboutHtml.includes('blur-md'),
      '/about should not render a blurred gradient avatar halo'
    )
    assert.ok(
      !aboutHtml.includes('Business-First Architecture'),
      '/about must not contain generic boilerplate principle cards'
    )
  })

  it('pre-renders all three Flagship Case Studies with verified content, expected JSON-LD types, closing Contact CTA, code styling, and zero coming soon fallback', () => {
    const expectedCaseStudies = [
      {
        route: '/projects/ventnote',
        schemaType: 'SoftwareApplication',
        mustInclude: [
          'Jetpack Compose',
          'Material 3',
          'Clean Architecture',
          '2.95 MB',
          'Rich Markdown Editor',
          'Tag Manager'
        ],
        mustExclude: ['Android XML', '&lt; 10MB', 'Zero in production']
      },
      {
        route: '/projects/investcount',
        schemaType: 'WebApplication',
        mustInclude: [
          'v1.7.1',
          '35',
          'PPh Final',
          'LPS',
          'Budget Planner',
          'https://investcount.mattrmost.com/'
        ],
        mustExclude: ['investtcount.mattrmost.com']
      },
      {
        route: '/projects/spring-boot-exploration',
        schemaType: 'SoftwareSourceCode',
        mustInclude: [
          'database-exploration',
          'garbage-collection-exploration',
          'https://fakrii.medium.com/transactional-what-happens-when-the-process-fails-161ac32e900c',
          'https://fakrii.medium.com/choosing-a-garbage-collector-in-spring-boot-effectively-for-maximum-performance-to-prevent-downtime-3836a49a4e08'
        ],
        mustExclude: []
      }
    ]

    for (const { route, schemaType, mustInclude, mustExclude } of expectedCaseStudies) {
      const html = readRouteHtml(route)

      assert.doesNotMatch(
        html,
        /coming soon/i,
        `${route} must not render "coming soon" fallback copy`
      )
      assert.ok(
        html.includes('aria-label="Breadcrumb"'),
        `${route} missing accessible breadcrumb nav`
      )
      assert.ok(
        html.includes('mailto:mosmatter1@gmail.com'),
        `${route} missing closing Contact CTA direct email`
      )
      assert.match(
        html,
        /<a\b[^>]*\bhref="https:\/\/www\.linkedin\.com\/in\/syubban\/"/i,
        `${route} missing canonical LinkedIn link in closing CTA`
      )

      for (const expected of mustInclude) {
        assert.ok(html.includes(expected), `${route} missing verified detail "${expected}"`)
      }
      for (const forbidden of mustExclude) {
        assert.ok(
          !html.includes(forbidden),
          `${route} must not contain stale detail "${forbidden}"`
        )
      }

      const [jsonLd] = extractJsonLdScripts(html)
      const graph = jsonLd['@graph']
      assert.ok(
        graph.some((node) => node['@type'] === schemaType),
        `${route} JSON-LD @graph missing ${schemaType}`
      )
      assert.ok(
        graph.some((node) => node['@id'] === PERSON_ID && node['@type'] === 'Person'),
        `${route} JSON-LD @graph missing embedded #person`
      )
    }

    // Syntax highlighting classes emitted by rehype-highlight have matching CSS styles
    const combinedCss = readCombinedCss()
    assert.ok(
      combinedCss.includes('.hljs-keyword'),
      'Built CSS missing syntax-highlighting styles for rehype-highlight code blocks'
    )
  })

  it('pre-renders / with dual-audience positioning, More Shipped Work, How I Can Help, closing Contact CTA, and zero AI clichés', () => {
    const homeHtml = readRouteHtml('/')

    // Grounded positioning
    assert.ok(homeHtml.includes('PT. SMBC Indonesia'), '/ missing PT. SMBC Indonesia positioning')
    assert.ok(homeHtml.includes('3+ years'), '/ missing 3+ years experience positioning')

    // Zero AI clichés or vanity stat boxes (allow backdrop-blur-md in nav glass)
    assert.ok(!homeHtml.includes('animate-pulse'), '/ must not render a pulsing availability dot')
    assert.doesNotMatch(
      homeHtml,
      /(?<![-\w])blur-md\b/,
      '/ must not render a blurred avatar gradient halo'
    )
    assert.ok(!homeHtml.includes('scale-105'), '/ must not use scale-105 hover zoom transforms')
    assert.ok(!homeHtml.includes('2+ Yrs'), '/ must not render stale 2+ Yrs vanity stat')
    assert.ok(!homeHtml.includes('Projects Built'), '/ must not render vanity stat boxes')
    assert.ok(!homeHtml.includes('syubban-fakhriya'), '/ must not contain broken LinkedIn slug')

    // Crawlable links to /projects and /articles
    assert.match(homeHtml, /<a\b[^>]*\bhref="\/projects"/i, '/ missing semantic link to /projects')
    assert.match(homeHtml, /<a\b[^>]*\bhref="\/articles"/i, '/ missing semantic link to /articles')

    // Compact "More Shipped Work" strip with direct external links
    assert.ok(homeHtml.includes('More Shipped Work'), '/ missing More Shipped Work section')
    assert.match(
      homeHtml,
      /<a\b[^>]*\bhref="https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.digiventure\.ventfit"/i,
      '/ missing direct Play Store link for VentFit'
    )
    assert.match(
      homeHtml,
      /<a\b[^>]*\bhref="https:\/\/github\.com\/HellBus1\/ts-react-tailwind-starter"/i,
      '/ missing direct GitHub link for ts-react-tailwind-starter'
    )

    // "How I Can Help" 3-scope freelance section
    assert.ok(homeHtml.includes('How I Can Help'), '/ missing How I Can Help section')
    assert.ok(
      homeHtml.includes('Backend &amp; Payment / API Systems'),
      '/ missing Backend & Payment / API Systems scope'
    )
    assert.ok(
      homeHtml.includes('Web Applications &amp; Interfaces'),
      '/ missing Web Applications & Interfaces scope'
    )
    assert.ok(homeHtml.includes('Mobile Applications'), '/ missing Mobile Applications scope')

    // Closing Contact CTA band
    assert.ok(homeHtml.includes('id="contact-section"'), '/ missing closing Contact CTA band')
    assert.match(
      homeHtml,
      /<a\b[^>]*\bhref="mailto:mosmatter1@gmail\.com"/i,
      '/ missing direct mailto:mosmatter1@gmail.com link'
    )
    assert.match(
      homeHtml,
      /<a\b[^>]*\bhref="\/about#contact"/i,
      '/ missing link to /about#contact in closing Contact CTA'
    )
    assert.match(
      homeHtml,
      /<a\b[^>]*\bhref="https:\/\/www\.linkedin\.com\/in\/syubban\/"/i,
      '/ missing canonical LinkedIn link'
    )

    // Ensure no legacy hello@mattrmost.com email or em-dash AI-slop punctuation leaks into portfolio pages
    for (const route of INDEXABLE_ROUTES) {
      const html = readRouteHtml(route)
      assert.ok(
        !html.includes('hello@mattrmost.com'),
        `${route} must use mosmatter1@gmail.com instead of hello@mattrmost.com`
      )
      assert.ok(
        !html.includes('—') && !html.includes('&mdash;'),
        `${route} must not contain em-dash (—) copy`
      )
    }
  })

  it('verifies built JS/CSS asset references across all pages and cleans up dist-ssr', () => {
    assert.equal(fs.existsSync(distSsrDir), false, 'Temporary dist-ssr directory should be removed')

    const htmlFiles = [...ALL_ROUTES.map(routeHtmlPath), path.join(distDir, '404.html')]
    for (const filePath of htmlFiles) {
      const html = fs.readFileSync(filePath, 'utf-8')
      const jsRefs = [...html.matchAll(/<script[^>]*\bsrc=["'](\/assets\/[^"']+)["'][^>]*>/gi)]
      const cssRefs = [...html.matchAll(/<link[^>]*\bhref=["'](\/assets\/[^"']+\.css)["'][^>]*>/gi)]
      const assetRefs = [...jsRefs, ...cssRefs].map((m) => m[1])
      assert.ok(assetRefs.length >= 2, `Expected built JS and CSS references in ${filePath}`)

      for (const ref of assetRefs) {
        const assetPath = path.join(distDir, ref.replace(/^\//, ''))
        assert.ok(fs.existsSync(assetPath), `Referenced asset missing: ${ref}`)
        assert.ok(fs.statSync(assetPath).size > 0, `Referenced asset is empty: ${ref}`)
      }
    }
  })

  it('does not leak package.json devDependencies into built client JS bundles', () => {
    const assetsDir = path.join(distDir, 'assets')
    const jsFiles = fs.readdirSync(assetsDir).filter((file) => file.endsWith('.js'))
    assert.ok(jsFiles.length > 0, 'Expected at least one built JS bundle')

    for (const file of jsFiles) {
      const content = fs.readFileSync(path.join(assetsDir, file), 'utf-8')
      assert.ok(
        !content.includes('devDependencies'),
        `Built JS bundle ${file} leaked package.json devDependencies`
      )
      assert.ok(
        !content.includes('lint-staged'),
        `Built JS bundle ${file} leaked package.json lint-staged config`
      )
    }
  })

  it('includes blocking FOUC-free theme script, preloaded Inter font, non-blocking display font, and WCAG AA tokens without DaisyUI', () => {
    const html = readRouteHtml('/')
    assert.match(html, /<meta[^>]*name=["']color-scheme["'][^>]*>/i)
    assert.match(html, /data-theme/)
    assert.match(html, /theme-color/)
    assert.match(
      html,
      /<link[^>]*rel=["']preload["'][^>]*href=["']\/fonts\/inter-var-latin\.woff2["']/i
    )
    const htmlWithoutNoscript = html.replace(/<noscript>[\s\S]*?<\/noscript>/gi, '')
    assert.match(
      htmlWithoutNoscript,
      /<link[^>]*rel=["']preload["'][^>]*as=["']style["'][^>]*fonts\.googleapis\.com/i
    )
    assert.doesNotMatch(
      htmlWithoutNoscript,
      /<link[^>]*href=["']https:\/\/fonts\.googleapis\.com[^"']*["'][^>]*\srel=["']stylesheet["'][^>]*>/i
    )

    const combinedCss = readCombinedCss()
    assert.ok(!combinedCss.includes('--fallback-b1'), 'DaisyUI CSS tokens should be removed')
    assert.ok(combinedCss.includes('15 118 110'), 'Light primary WCAG AA token (#0f766e) missing')
  })

  it('renders Legal Pages with accessible HTML, mosmatter1@gmail.com intact, and no legacy DaisyUI styles', () => {
    for (const route of LEGAL_ROUTES) {
      const html = readRouteHtml(route)
      assert.ok(html.includes('mailto:mosmatter1@gmail.com'), `Missing contact mailto on ${route}`)
      assert.ok(
        html.includes('aria-label="Breadcrumb"'),
        `Missing accessible breadcrumb nav on ${route}`
      )
      assert.ok(
        html.includes('aria-labelledby="legal-contact-heading"'),
        `Missing accessible contact landmark on ${route}`
      )
      assert.ok(
        !html.includes('class="breadcrumbs"'),
        `Legacy DaisyUI breadcrumbs left on ${route}`
      )
      assert.ok(!html.includes('bg-pink-100'), `Legacy bg-pink-100 left on ${route}`)
      assert.ok(
        !html.includes('from-primary to-secondary'),
        `Low-contrast gradient CTA left on ${route}`
      )
    }
  })

  it('ships lightweight SVG + generated PNG favicons and zero broken local icon/manifest references', () => {
    function readPngDimensions(filePath) {
      const buf = fs.readFileSync(filePath)
      assert.equal(
        buf.subarray(0, 8).toString('hex'),
        '89504e470d0a1a0a',
        `${filePath} is not a PNG`
      )
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
    }

    const svgIconPath = path.join(distDir, 'favicon.svg')
    assert.ok(fs.existsSync(svgIconPath), 'Expected dist/favicon.svg outside immutable /assets/')
    assert.ok(
      fs.statSync(svgIconPath).size <= 10 * 1024,
      `SVG favicon exceeded 10 KB budget (${fs.statSync(svgIconPath).size} bytes)`
    )
    assert.equal(
      fs.existsSync(path.join(distDir, 'assets', 'web_icon.svg')),
      false,
      'Legacy unhashed dist/assets/web_icon.svg must be removed'
    )

    const requiredIcons = [
      { file: 'favicon-16x16.png', width: 16, height: 16 },
      { file: 'favicon-32x32.png', width: 32, height: 32 },
      { file: 'apple-touch-icon.png', width: 180, height: 180 },
      { file: 'android-chrome-192x192.png', width: 192, height: 192 },
      { file: 'android-chrome-512x512.png', width: 512, height: 512 }
    ]
    for (const { file, width, height } of requiredIcons) {
      const iconPath = path.join(distDir, file)
      assert.ok(fs.existsSync(iconPath), `Missing generated favicon ${file}`)
      assert.deepEqual(
        readPngDimensions(iconPath),
        { width, height },
        `Wrong dimensions for ${file}`
      )
    }

    const manifestPath = path.join(distDir, 'site.webmanifest')
    assert.ok(fs.existsSync(manifestPath), 'Missing dist/site.webmanifest')
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
    assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 4)
    for (const icon of manifest.icons) {
      const target = path.join(distDir, icon.src.replace(/^\//, ''))
      assert.ok(fs.existsSync(target), `Webmanifest icon missing in dist/: ${icon.src}`)
    }

    const homeHtml = readRouteHtml('/')
    const iconLinks = [
      ...homeHtml.matchAll(
        /<link[^>]*rel=["'](?:icon|apple-touch-icon|manifest)["'][^>]*href=["'](\/[^"']+)["'][^>]*>/gi
      )
    ].map((m) => m[1])
    assert.ok(iconLinks.length >= 5, 'Expected favicon + manifest links in <head>')
    for (const href of iconLinks) {
      const target = path.join(distDir, href.replace(/^\//, ''))
      assert.ok(fs.existsSync(target), `Broken <head> icon/manifest link: ${href}`)
    }
  })

  it('ships dedicated 1200x630 Open Graph PNGs with explicit og:image:width, og:image:height, and og:image:alt across all pages including 404', () => {
    function readPngDimensions(filePath) {
      const buf = fs.readFileSync(filePath)
      assert.equal(
        buf.subarray(0, 8).toString('hex'),
        '89504e470d0a1a0a',
        `${filePath} is not a PNG`
      )
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
    }

    const defaultOgPath = path.join(distDir, 'og-image.png')
    assert.ok(fs.existsSync(defaultOgPath), 'Missing dist/og-image.png')
    assert.deepEqual(readPngDimensions(defaultOgPath), { width: 1200, height: 630 })

    const htmlPages = [
      ...ALL_ROUTES.map((route) => ({ label: route, html: readRouteHtml(route) })),
      { label: '/404.html', html: fs.readFileSync(path.join(distDir, '404.html'), 'utf-8') }
    ]

    for (const { label, html } of htmlPages) {
      const ogImage = extractMeta(html, 'property', 'og:image')
      assert.ok(ogImage && ogImage.startsWith(`${SITE_URL}/`), `Invalid og:image on ${label}`)
      assert.ok(
        !ogImage.includes('avatar.jpg'),
        `${label} must not use square avatar.jpg for og:image`
      )

      const localOgPath = path.join(distDir, ogImage.slice(SITE_URL.length + 1))
      assert.ok(fs.existsSync(localOgPath), `og:image asset missing in dist/: ${ogImage}`)
      assert.deepEqual(
        readPngDimensions(localOgPath),
        { width: 1200, height: 630 },
        `og:image on ${label} must be 1200x630`
      )

      assert.equal(
        extractMeta(html, 'property', 'og:image:width'),
        '1200',
        `Wrong og:image:width on ${label}`
      )
      assert.equal(
        extractMeta(html, 'property', 'og:image:height'),
        '630',
        `Wrong og:image:height on ${label}`
      )
      const ogAlt = extractMeta(html, 'property', 'og:image:alt')
      assert.ok(ogAlt && ogAlt.trim().length > 0, `Missing og:image:alt on ${label}`)
    }
  })

  it('serves optimized WebP media within size budgets with explicit width, height, decoding, LCP fetchpriority, and zero orphan dist media', () => {
    function assertValidWebp(filePath, maxBytes) {
      assert.ok(fs.existsSync(filePath), `Missing WebP asset: ${filePath}`)
      const buf = fs.readFileSync(filePath)
      assert.equal(buf.subarray(0, 4).toString('ascii'), 'RIFF', `${filePath} is not valid WebP`)
      assert.equal(buf.subarray(8, 12).toString('ascii'), 'WEBP', `${filePath} is not valid WebP`)
      assert.ok(
        buf.length <= maxBytes,
        `${filePath} exceeded ${maxBytes} byte budget (${buf.length} bytes)`
      )
    }

    assert.equal(
      fs.existsSync(path.join(distDir, 'data/assets/projects/sasrabahu_banner.png')),
      false,
      'Orphan sasrabahu_banner.png must not appear in dist/'
    )
    assertValidWebp(path.join(distDir, 'avatar.webp'), 60 * 1024)

    const projectAssetFiles = fs.readdirSync(path.join(distDir, 'data/assets/projects'))
    const projectWebps = projectAssetFiles.filter((f) => f.endsWith('.webp'))
    assert.equal(projectWebps.length, 5, 'Expected 5 optimized WebP project banners')
    for (const file of projectWebps) {
      assertValidWebp(path.join(distDir, 'data/assets/projects', file), 160 * 1024)
    }

    const articleAssetFiles = fs.readdirSync(path.join(distDir, 'data/assets/articles'))
    assert.ok(
      articleAssetFiles.every((f) => f.endsWith('.webp')),
      `All article thumbnails must be .webp, found: ${articleAssetFiles.join(', ')}`
    )
    for (const file of articleAssetFiles) {
      assertValidWebp(path.join(distDir, 'data/assets/articles', file), 100 * 1024)
    }

    const referencedImgPaths = new Set()
    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route)
      const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
      for (const tag of imgTags) {
        assert.match(tag, /\bwidth=["']\d+["']/i, `<img> missing numeric width on ${route}: ${tag}`)
        assert.match(
          tag,
          /\bheight=["']\d+["']/i,
          `<img> missing numeric height on ${route}: ${tag}`
        )
        assert.match(
          tag,
          /\bdecoding=["']async["']/i,
          `<img> missing decoding="async" on ${route}: ${tag}`
        )
        const srcMatch = tag.match(/\bsrc=["'](\/[^"']+)["']/i)
        if (srcMatch) {
          referencedImgPaths.add(srcMatch[1])
          const target = path.join(distDir, srcMatch[1].replace(/^\//, ''))
          assert.ok(fs.existsSync(target), `Broken <img> src on ${route}: ${srcMatch[1]}`)
        }
      }
    }

    for (const file of projectWebps) {
      assert.ok(
        referencedImgPaths.has(`/data/assets/projects/${file}`),
        `Unreferenced orphan project banner in dist/: ${file}`
      )
    }
    for (const file of articleAssetFiles) {
      assert.ok(
        referencedImgPaths.has(`/data/assets/articles/${file}`),
        `Unreferenced orphan article thumbnail in dist/: ${file}`
      )
    }

    for (const lcpRoute of INDEXABLE_ROUTES) {
      const html = readRouteHtml(lcpRoute)
      assert.match(
        html,
        /<img\b[^>]*\bfetchpriority=["']high["'][^>]*>/i,
        `${lcpRoute} missing fetchpriority="high" on above-the-fold LCP image`
      )
    }
  })

  it('code-splits Legal Pages into separate client chunks without breaking synchronous SSR', () => {
    const assetsDir = path.join(distDir, 'assets')
    const jsFiles = fs.readdirSync(assetsDir).filter((file) => file.endsWith('.js'))

    const homeHtml = readRouteHtml('/')
    const entryMatch = homeHtml.match(
      /<script[^>]*type=["']module["'][^>]*src=["'](\/assets\/[^"']+\.js)["']/i
    )
    assert.ok(entryMatch, 'Missing module entry script in dist/index.html')
    const entryFileName = path.basename(entryMatch[1])
    const nonEntryJsFiles = jsFiles.filter((file) => file !== entryFileName)
    assert.ok(
      nonEntryJsFiles.length >= 3,
      `Expected >= 3 separate code-split chunks alongside ${entryFileName}, found: ${nonEntryJsFiles.join(', ')}`
    )

    const entryBundle = fs.readFileSync(path.join(assetsDir, entryFileName), 'utf-8')
    const splitBundlesCombined = nonEntryJsFiles
      .map((file) => fs.readFileSync(path.join(assetsDir, file), 'utf-8'))
      .join('\n')

    const legalMarkers = [
      'Use of Your Personal Data',
      'DigiVenture built the',
      'March 26, 2023',
      'June 04, 2023'
    ]
    for (const marker of legalMarkers) {
      assert.ok(
        !entryBundle.includes(marker),
        `Main client entry bundle should not inline code-split Legal Page copy: "${marker}"`
      )
      assert.ok(
        splitBundlesCombined.includes(marker),
        `Expected code-split client chunks to contain Legal Page copy: "${marker}"`
      )
    }
  })

  it('ships Cloudflare Pages _headers with immutable asset/font caching and baseline security headers', () => {
    const headersPath = path.join(distDir, '_headers')
    assert.ok(fs.existsSync(headersPath), 'Expected dist/_headers to exist')
    const headers = fs.readFileSync(headersPath, 'utf-8')

    assert.match(headers, /X-Content-Type-Options:\s*nosniff/i)
    assert.match(headers, /Referrer-Policy:\s*strict-origin-when-cross-origin/i)
    assert.match(headers, /X-Frame-Options:\s*DENY/i)
    assert.match(
      headers,
      /^\/assets\/\*\s*\n\s*Cache-Control:\s*public,\s*max-age=31536000,\s*immutable/m
    )
    assert.match(
      headers,
      /^\/fonts\/\*\s*\n\s*Cache-Control:\s*public,\s*max-age=31536000,\s*immutable/m
    )
  })

  it('ships accurate llms.txt and llms-full.txt matching final positioning, canonical links, and curated content', () => {
    for (const file of ['llms.txt', 'llms-full.txt']) {
      const content = fs.readFileSync(path.join(distDir, file), 'utf-8')
      assert.ok(content.includes('3+ years'), `${file} missing 3+ years experience`)
      assert.ok(content.includes('PT. SMBC Indonesia'), `${file} missing PT. SMBC Indonesia`)
      assert.ok(
        content.includes('https://www.linkedin.com/in/syubban/'),
        `${file} missing canonical LinkedIn URL`
      )
      assert.ok(content.includes('mosmatter1@gmail.com'), `${file} missing canonical email`)
      assert.ok(
        !content.includes('hello@mattrmost.com'),
        `${file} must not use hello@mattrmost.com`
      )
      assert.ok(
        !content.includes('Boost Your Productivity with ChatGPT'),
        `${file} must not mention removed ChatGPT post`
      )
      assert.ok(
        !content.includes('/projects/ventfit'),
        `${file} must not link to retired /projects/ventfit`
      )
      assert.ok(
        !content.includes('/projects/react-tailwind-starter'),
        `${file} must not link to retired /projects/react-tailwind-starter`
      )
      assert.ok(!content.includes('—'), `${file} must not contain em-dash prose`)
    }
  })
})
