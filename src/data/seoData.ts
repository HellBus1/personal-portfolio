import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, MEDIUM_URL } from '@/constants/contact'

export interface RouteSEO {
  path: string
  title: string
  description: string
  canonical: string
  ogImage?: string
  ogImageWidth?: number
  ogImageHeight?: number
  ogImageAlt?: string
  ogType?: 'website' | 'article' | 'profile'
  keywords?: string[]
  schema?: Record<string, unknown>[]
  noindex?: boolean
  sitemap?: {
    priority: string
    changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  }
}

export const SITE_URL = 'https://mattrmost.com'
export const PERSON_ID = `${SITE_URL}/#person`
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`
export const DEFAULT_OG_IMAGE_WIDTH = 1200
export const DEFAULT_OG_IMAGE_HEIGHT = 630
export const DEFAULT_OG_IMAGE_ALT =
  'Syubban Fakhriya, Software Engineer at PT. SMBC Indonesia | mattrmost.com'
export const SITE_AUTHOR = 'Syubban Fakhriya'

// Base Person Schema
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Syubban Fakhriya',
  alternateName: 'fakrii',
  url: SITE_URL,
  image: `${SITE_URL}/avatar.webp`,
  jobTitle: 'Software Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'PT. SMBC Indonesia'
  },
  description:
    'Software Engineer with 3+ years of experience at PT. SMBC Indonesia building Java/Spring Boot payment backends, React/TypeScript web applications, and Kotlin/Flutter mobile apps.',
  sameAs: [GITHUB_URL, LINKEDIN_URL, MEDIUM_URL, INSTAGRAM_URL],
  knowsAbout: [
    'Java',
    'Spring Boot',
    'React',
    'TypeScript',
    'Flutter',
    'Kotlin',
    'Software Engineering',
    'Web Development',
    'Mobile Development',
    'Microservices Architecture'
  ]
}

// Base WebSite Schema
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Syubban Fakhriya Portfolio',
  url: SITE_URL,
  description:
    'Engineering portfolio, technical articles, and software showcases by Syubban Fakhriya.',
  author: {
    '@id': `${SITE_URL}/#person`
  },
  inLanguage: 'en-US'
}

export const routeSeoRegistry: Record<string, RouteSEO> = {
  '/': {
    path: '/',
    title: 'Syubban Fakhriya | Software Engineer (Java, Spring Boot, React, Kotlin)',
    description:
      'Portfolio of Syubban Fakhriya, a Software Engineer with 3+ years of experience at PT. SMBC Indonesia building Java/Spring Boot payment backends, React/TypeScript web apps, and Kotlin/Flutter mobile apps.',
    canonical: `${SITE_URL}/`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    sitemap: { priority: '1.0', changefreq: 'weekly' },
    keywords: [
      'Syubban Fakhriya',
      'Full-Stack Developer',
      'Software Engineer',
      'Java',
      'Spring Boot',
      'React',
      'Flutter',
      'Kotlin',
      'TypeScript',
      'Web Development',
      'Indonesia'
    ],
    schema: [personSchema, websiteSchema]
  },
  '/projects': {
    path: '/projects',
    title: 'Projects & Engineering Archive | Syubban Fakhriya',
    description:
      'Explore production-ready applications, open-source repositories, and native mobile utilities built with Java, Kotlin, Flutter, and React by Syubban Fakhriya.',
    canonical: `${SITE_URL}/projects`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    sitemap: { priority: '0.9', changefreq: 'weekly' },
    keywords: [
      'Software Projects',
      'Engineering Archive',
      'VentNote',
      'VentFit',
      'InvestCount',
      'Spring Boot'
    ],
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Projects & Engineering Archive',
        url: `${SITE_URL}/projects`,
        description: 'Curated archive of software engineering projects and applications.',
        author: { '@id': `${SITE_URL}/#person` }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` }
        ]
      }
    ]
  },
  '/projects/ventnote': {
    path: '/projects/ventnote',
    title: 'VentNote: Privacy-Focused Offline Android Note App | Syubban Fakhriya',
    description:
      'VentNote is an offline-first Android app built with Kotlin, Jetpack Compose, Material 3, Clean Architecture, and Room SQLite (~2.95 MB release APK, 5,000+ Play Store downloads).',
    canonical: `${SITE_URL}/projects/ventnote`,
    ogImage: `${SITE_URL}/data/assets/projects/ventnote_og.png`,
    ogImageAlt: 'VentNote Flagship Case Study: offline-first Android note app by Syubban Fakhriya',
    ogType: 'article',
    sitemap: { priority: '0.8', changefreq: 'monthly' },
    keywords: [
      'VentNote',
      'Android App',
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'Clean Architecture',
      'Room Database',
      'Note Taking App',
      'Google Play Store'
    ],
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'VentNote',
        operatingSystem: 'Android',
        applicationCategory: 'ProductivityApplication',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '3.4',
          ratingCount: '92'
        },
        downloadUrl: 'https://play.google.com/store/apps/details?id=com.digiventure.ventnote',
        author: { '@id': `${SITE_URL}/#person` }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'VentNote',
            item: `${SITE_URL}/projects/ventnote`
          }
        ]
      }
    ]
  },
  '/projects/investcount': {
    path: '/projects/investcount',
    title: 'InvestCount: Indonesian Deposit & Rate Calculator | Syubban Fakhriya',
    description:
      'InvestCount compares 35 Indonesian bank and BPR deposit rates with 20% PPh Final tax, LPS guarantee limits, and monthly budget planning.',
    canonical: `${SITE_URL}/projects/investcount`,
    ogImage: `${SITE_URL}/data/assets/projects/investcount_og.png`,
    ogImageAlt:
      'InvestCount Flagship Case Study: Indonesian deposit and rate calculator by Syubban Fakhriya',
    ogType: 'article',
    sitemap: { priority: '0.8', changefreq: 'monthly' },
    keywords: [
      'InvestCount',
      'Deposit Calculator',
      'Kalkulator Deposito',
      'LPS',
      'React',
      'TypeScript'
    ],
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'InvestCount',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        url: 'https://investcount.mattrmost.com/',
        author: { '@id': `${SITE_URL}/#person` }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'InvestCount',
            item: `${SITE_URL}/projects/investcount`
          }
        ]
      }
    ]
  },
  '/projects/spring-boot-exploration': {
    path: '/projects/spring-boot-exploration',
    title: 'Spring Boot Exploration: Transactions & JVM GC Lab | Syubban Fakhriya',
    description:
      'A modular Java 21 and Spring Boot 3.4 laboratory isolating @Transactional rollback and locking failure modes alongside containerized JVM garbage collector benchmarks.',
    canonical: `${SITE_URL}/projects/spring-boot-exploration`,
    ogImage: `${SITE_URL}/data/assets/projects/springboot_exploration_og.png`,
    ogImageAlt:
      'Spring Boot Exploration Flagship Case Study: Java 21 transactions and JVM GC lab by Syubban Fakhriya',
    ogType: 'article',
    sitemap: { priority: '0.8', changefreq: 'monthly' },
    keywords: [
      'Spring Boot',
      'Java 21',
      'Spring Transactional',
      'JVM Garbage Collection',
      'PostgreSQL',
      'Prometheus',
      'JPA'
    ],
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'Spring Boot Exploration',
        codeRepository: 'https://github.com/HellBus1/spring-playground',
        programmingLanguage: 'Java',
        author: { '@id': `${SITE_URL}/#person` }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Spring Boot Exploration',
            item: `${SITE_URL}/projects/spring-boot-exploration`
          }
        ]
      }
    ]
  },
  '/articles': {
    path: '/articles',
    title: 'Technical Articles | Syubban Fakhriya',
    description:
      'Engineering articles on Spring Boot database transactions, JVM garbage collection tuning, and cross-platform mobile architecture.',
    canonical: `${SITE_URL}/articles`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    sitemap: { priority: '0.9', changefreq: 'weekly' },
    keywords: [
      'Technical Articles',
      'Spring Boot Tutorials',
      'Garbage Collector',
      'Database Transactions',
      'Mobile Architecture'
    ],
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Technical Articles',
        url: `${SITE_URL}/articles`,
        description:
          'Curated engineering articles on backend systems, Spring Boot, and mobile architecture by Syubban Fakhriya.',
        author: { '@id': `${SITE_URL}/#person` }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/articles` }
        ]
      }
    ]
  },
  '/about': {
    path: '/about',
    title: 'About Syubban Fakhriya | Software Engineer & Background',
    description:
      'Learn about Syubban Fakhriya, a Software Engineer in Jakarta with 3+ years of experience building resilient payment systems and applications with Java, Spring Boot, React, TypeScript, and Kotlin.',
    canonical: `${SITE_URL}/about`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'profile',
    sitemap: { priority: '0.8', changefreq: 'monthly' },
    keywords: [
      'About Syubban Fakhriya',
      'Software Engineer',
      'PT SMBC Indonesia',
      'Java Spring Boot Engineer',
      'Freelance Software Engineer'
    ],
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        mainEntity: { '@id': `${SITE_URL}/#person` },
        url: `${SITE_URL}/about`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` }
        ]
      }
    ]
  },
  '/ventnote-privacy-policy': {
    path: '/ventnote-privacy-policy',
    title: 'VentNote Privacy Policy | Syubban Fakhriya',
    description: 'Privacy Policy for the VentNote Android application.',
    canonical: `${SITE_URL}/ventnote-privacy-policy`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: true
  },
  '/ventnote-oauth-privacy-policy': {
    path: '/ventnote-oauth-privacy-policy',
    title: 'VentNote Google Drive OAuth Privacy Policy | Syubban Fakhriya',
    description:
      'Privacy policy and disclosure regarding Google Drive OAuth integration for VentNote backup synchronization.',
    canonical: `${SITE_URL}/ventnote-oauth-privacy-policy`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: true
  },
  '/ventfit-privacy-policy': {
    path: '/ventfit-privacy-policy',
    title: 'VentFit Privacy Policy | Syubban Fakhriya',
    description: 'Privacy Policy for the VentFit Flutter application.',
    canonical: `${SITE_URL}/ventfit-privacy-policy`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: true
  }
}

export interface ResolvedRouteHead {
  title: string
  description: string
  author: string
  canonical: string
  ogImage: string
  ogImageWidth: number
  ogImageHeight: number
  ogImageAlt: string
  ogType: 'website' | 'article' | 'profile'
  keywords: string[]
  robots: 'index, follow' | 'noindex, follow'
  jsonLdGraph: Record<string, unknown> | null
}

function stripContext(node: Record<string, unknown>): Record<string, unknown> {
  const rest = { ...node }
  delete rest['@context']
  return rest
}

export function normalizePath(path: string): string {
  const trimmed = path.trim()
  if (!trimmed || trimmed === '/') return '/'
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return withLeadingSlash.replace(/\/+$/, '') || '/'
}

function normalizeCanonicalUrl(url: string): string {
  if (url === `${SITE_URL}/` || url === SITE_URL) return `${SITE_URL}/`
  return url.replace(/\/+$/, '')
}

function referencesPersonId(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  if (Array.isArray(value)) return value.some(referencesPersonId)
  const record = value as Record<string, unknown>
  if (record['@id'] === PERSON_ID) {
    return true
  }
  return Object.values(record).some(referencesPersonId)
}

export function buildJsonLdGraph(
  schemas: Record<string, unknown>[] | undefined
): Record<string, unknown> | null {
  if (!schemas || schemas.length === 0) return null

  const nodes = schemas.map(stripContext)
  const hasPersonNode = nodes.some(
    (node) => node['@id'] === PERSON_ID && node['@type'] === 'Person'
  )
  const needsPersonNode =
    !hasPersonNode &&
    nodes.some((node) => {
      if (node['@id'] === PERSON_ID) return false
      return referencesPersonId(node)
    })
  const graph = needsPersonNode ? [stripContext(personSchema), ...nodes] : nodes

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  }
}

export function resolveRouteHead(
  seo: RouteSEO,
  options?: { hasRefParam?: boolean }
): ResolvedRouteHead {
  const hasRefParam = Boolean(options?.hasRefParam)
  return {
    title: seo.title,
    description: seo.description,
    author: SITE_AUTHOR,
    canonical: normalizeCanonicalUrl(seo.canonical),
    ogImage: seo.ogImage || DEFAULT_OG_IMAGE,
    ogImageWidth: seo.ogImageWidth ?? DEFAULT_OG_IMAGE_WIDTH,
    ogImageHeight: seo.ogImageHeight ?? DEFAULT_OG_IMAGE_HEIGHT,
    ogImageAlt: seo.ogImageAlt || DEFAULT_OG_IMAGE_ALT,
    ogType: seo.ogType || 'website',
    keywords: seo.keywords ? [...seo.keywords] : [],
    robots: seo.noindex || hasRefParam ? 'noindex, follow' : 'index, follow',
    jsonLdGraph: buildJsonLdGraph(seo.schema)
  }
}

export function getPrerenderRoutes(): RouteSEO[] {
  return Object.values(routeSeoRegistry)
}

export function getSitemapRoutes(): RouteSEO[] {
  return Object.values(routeSeoRegistry).filter((route) => !route.noindex && Boolean(route.sitemap))
}

export function getNotFoundSEO(path = '/404'): RouteSEO {
  const normalizedPath = normalizePath(path)
  return {
    path: normalizedPath,
    title: 'Page Not Found | Syubban Fakhriya',
    description: 'The requested page could not be found on mattrmost.com.',
    canonical: `${SITE_URL}${normalizedPath}`,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: true
  }
}

export function getRouteSEO(path: string): RouteSEO {
  const normalizedPath = normalizePath(path)
  if (routeSeoRegistry[normalizedPath]) {
    return routeSeoRegistry[normalizedPath]
  }

  return getNotFoundSEO(normalizedPath)
}
