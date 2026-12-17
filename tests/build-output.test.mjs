import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { describe, it } from 'node:test'

const rootDir = path.resolve(import.meta.dirname, '..')
const distDir = path.resolve(rootDir, 'dist')

const SITE_URL = 'https://mattrmost.com'
const PERSON_ID = `${SITE_URL}/#person`

const INDEXABLE_ROUTES = [
  '/',
  '/projects',
  '/projects/ventnote',
  '/projects/ventfit',
  '/projects/investcount',
  '/projects/spring-boot-exploration',
  '/projects/react-tailwind-starter',
  '/articles',
  '/about'
]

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

function extractMeta(html, attr, key) {
  const regex = new RegExp(
    `<meta[^>]*\\b${attr}=["']${key}["'][^>]*\\bcontent=["']([^"']*)["'][^>]*>|<meta[^>]*\\bcontent=["']([^"']*)["'][^>]*\\b${attr}=["']${key}["'][^>]*>`,
    'i'
  )
  const match = html.match(regex)
  return match ? (match[1] ?? match[2] ?? null) : null
}

function extractCanonical(html) {
  const match = html.match(
    /<link[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']*)["'][^>]*>|<link[^>]*\bhref=["']([^"']*)["'][^>]*\brel=["']canonical["'][^>]*>/i
  )
  return match ? (match[1] ?? match[2] ?? null) : null
}

function extractJsonLdScripts(html) {
  const matches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  return matches.map((m) => JSON.parse(m[1]))
}

function referencesPersonId(value) {
  if (!value || typeof value !== 'object') return false
  if (Array.isArray(value)) return value.some(referencesPersonId)
  if (value['@id'] === PERSON_ID && Object.keys(value).length === 1) return true
  return Object.values(value).some(referencesPersonId)
}

describe('Build-output SSG seam (dist/)', () => {
  it('pre-renders every expected route with non-empty root HTML', () => {
    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route)
      const rootMatch = html.match(/<div id="root">([\s\S]*?)<\/div>/)
      assert.ok(rootMatch && rootMatch[1].trim().length > 0, `Route ${route} rendered empty #root`)
    }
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

  it('emits normalized canonical URLs, matching og:url, title, and description on every route', () => {
    for (const route of ALL_ROUTES) {
      const html = readRouteHtml(route)
      const expectedCanonical = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
      assert.equal(extractCanonical(html), expectedCanonical, `Canonical mismatch on ${route}`)
      assert.equal(extractMeta(html, 'property', 'og:url'), expectedCanonical, `og:url mismatch on ${route}`)

      const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
      assert.ok(titleMatch && titleMatch[1].trim().length > 0, `Missing <title> on ${route}`)
      const description = extractMeta(html, 'name', 'description')
      assert.ok(description && description.trim().length > 0, `Missing meta description on ${route}`)
      assert.ok(extractMeta(html, 'property', 'og:image'), `Missing og:image on ${route}`)
      assert.ok(extractMeta(html, 'name', 'twitter:image'), `Missing twitter:image on ${route}`)
    }
  })

  it('emits valid @graph JSON-LD with embedded #person wherever referenced', () => {
    for (const route of INDEXABLE_ROUTES) {
      const html = readRouteHtml(route)
      const scripts = extractJsonLdScripts(html)
      assert.equal(scripts.length, 1, `Expected 1 JSON-LD script on ${route}, found ${scripts.length}`)
      const payload = scripts[0]
      assert.equal(payload['@context'], 'https://schema.org', `Missing @context on ${route}`)
      assert.ok(Array.isArray(payload['@graph']), `Expected @graph array on ${route}`)
      const graph = payload['@graph']
      if (graph.some(referencesPersonId)) {
        const hasPerson = graph.some((node) => node['@id'] === PERSON_ID && node['@type'] === 'Person')
        assert.ok(hasPerson, `Route ${route} references ${PERSON_ID} without embedding the Person node`)
      }
    }

    for (const route of LEGAL_ROUTES) {
      const html = readRouteHtml(route)
      assert.equal(extractJsonLdScripts(html).length, 0, `Legal Page ${route} should not emit JSON-LD`)
    }
  })

  it('sets index, follow on portfolio routes and noindex, follow on Legal Pages', () => {
    for (const route of INDEXABLE_ROUTES) {
      const html = readRouteHtml(route)
      assert.equal(extractMeta(html, 'name', 'robots'), 'index, follow', `Wrong robots on ${route}`)
    }

    for (const route of LEGAL_ROUTES) {
      const html = readRouteHtml(route)
      assert.equal(extractMeta(html, 'name', 'robots'), 'noindex, follow', `Legal Page ${route} must be noindex, follow`)
      assert.equal(extractMeta(html, 'name', 'keywords'), null, `Legal Page ${route} should not inherit homepage keywords`)
    }
  })

  it('generates sitemap.xml containing indexable routes and excluding all Legal Pages', () => {
    const sitemapPath = path.join(distDir, 'sitemap.xml')
    assert.ok(fs.existsSync(sitemapPath), 'dist/sitemap.xml must exist')
    const sitemap = fs.readFileSync(sitemapPath, 'utf-8')

    for (const route of INDEXABLE_ROUTES) {
      const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
      assert.ok(sitemap.includes(`<loc>${loc}</loc>`), `sitemap.xml missing ${loc}`)
    }

    for (const route of LEGAL_ROUTES) {
      const loc = `${SITE_URL}${route}`
      assert.ok(!sitemap.includes(`<loc>${loc}</loc>`), `sitemap.xml must exclude Legal Page ${loc}`)
    }
  })

  it('generates robots.txt and _redirects with expected rules', () => {
    const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf-8')
    assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))

    const redirects = fs.readFileSync(path.join(distDir, '_redirects'), 'utf-8')
    assert.ok(redirects.includes('/transparency'))
    assert.ok(redirects.includes('/*'))
  })

  it('references only existing non-empty JS and CSS assets in built HTML (bundle hygiene)', () => {
    const html = readRouteHtml('/')
    const assetRefs = [
      ...[...html.matchAll(/<script[^>]*\bsrc=["'](\/assets\/[^"']+)["'][^>]*>/gi)].map((m) => m[1]),
      ...[...html.matchAll(/<link[^>]*\bhref=["'](\/assets\/[^"']+\.css)["'][^>]*>/gi)].map((m) => m[1])
    ]
    assert.ok(assetRefs.length >= 2, 'Expected at least 1 built JS bundle and 1 CSS bundle')
    for (const ref of assetRefs) {
      const assetPath = path.join(distDir, ref.replace(/^\//, ''))
      assert.ok(fs.existsSync(assetPath), `Referenced asset missing: ${ref}`)
      assert.ok(fs.statSync(assetPath).size > 0, `Referenced asset is empty: ${ref}`)
    }
  })
})
