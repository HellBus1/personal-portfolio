import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buildJsonLdGraph, DEFAULT_OG_IMAGE, getRouteSEO, RouteSEO } from '@/data/seoData'

function updateMetaTag(attribute: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return
  let element = document.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function removeMetaTag(attribute: 'name' | 'property', key: string) {
  if (typeof document === 'undefined') return
  const element = document.querySelector(`meta[${attribute}="${key}"]`)
  if (element) {
    element.remove()
  }
}

function updateLinkTag(rel: string, href: string) {
  if (typeof document === 'undefined') return
  let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function updateJsonLd(schemas: Record<string, unknown>[] | undefined) {
  if (typeof document === 'undefined') return
  const existingScripts = document.head.querySelectorAll('script[type="application/ld+json"]')
  existingScripts.forEach((script) => script.remove())

  const graph = buildJsonLdGraph(schemas)
  if (graph) {
    const script = document.createElement('script')
    script.id = 'route-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(graph)
    document.head.appendChild(script)
  }
}

export function useSEO(customSEO?: Partial<RouteSEO>) {
  const location = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    const baseSEO = getRouteSEO(location.pathname)
    const seo: RouteSEO = {
      ...baseSEO,
      ...customSEO,
      canonical: customSEO?.canonical || baseSEO.canonical
    }
    const ogImage = seo.ogImage || DEFAULT_OG_IMAGE
    const hasRefParam = new URLSearchParams(location.search).has('ref')

    // Title
    document.title = seo.title

    // Standard meta tags
    updateMetaTag('name', 'description', seo.description)
    if (seo.keywords && seo.keywords.length > 0) {
      updateMetaTag('name', 'keywords', seo.keywords.join(', '))
    } else {
      removeMetaTag('name', 'keywords')
    }
    updateMetaTag('name', 'author', 'Syubban Fakhriya')

    // Canonical link
    updateLinkTag('canonical', seo.canonical)

    // OpenGraph
    updateMetaTag('property', 'og:title', seo.title)
    updateMetaTag('property', 'og:description', seo.description)
    updateMetaTag('property', 'og:url', seo.canonical)
    updateMetaTag('property', 'og:type', seo.ogType || 'website')
    updateMetaTag('property', 'og:image', ogImage)

    // Twitter
    updateMetaTag('name', 'twitter:card', 'summary_large_image')
    updateMetaTag('name', 'twitter:title', seo.title)
    updateMetaTag('name', 'twitter:description', seo.description)
    updateMetaTag('name', 'twitter:image', ogImage)

    // Robots
    if (seo.noindex || hasRefParam) {
      updateMetaTag('name', 'robots', 'noindex, follow')
    } else {
      updateMetaTag('name', 'robots', 'index, follow')
    }

    // Structured data
    updateJsonLd(seo.schema)
  }, [location.pathname, location.search, customSEO])
}
