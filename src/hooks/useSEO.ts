import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getRouteSEO, resolveRouteHead, RouteSEO } from '@/data/seoData'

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

function updateJsonLd(graph: Record<string, unknown> | null) {
  if (typeof document === 'undefined') return
  const existingScripts = document.head.querySelectorAll('script[type="application/ld+json"]')
  existingScripts.forEach((script) => script.remove())

  if (graph) {
    const script = document.createElement('script')
    script.id = 'route-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(graph)
    document.head.appendChild(script)
  }
}

function mergeDefinedSEO(baseSEO: RouteSEO, customSEO?: Partial<RouteSEO>): RouteSEO {
  if (!customSEO) return baseSEO
  const definedOverrides = Object.fromEntries(
    Object.entries(customSEO).filter(([, value]) => value !== undefined)
  ) as Partial<RouteSEO>
  return {
    ...baseSEO,
    ...definedOverrides
  }
}

export function useSEO(customSEO?: Partial<RouteSEO>) {
  const location = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    const baseSEO = getRouteSEO(location.pathname)
    const mergedSEO = mergeDefinedSEO(baseSEO, customSEO)
    const hasRefParam = new URLSearchParams(location.search).has('ref')
    const head = resolveRouteHead(mergedSEO, { hasRefParam })

    document.title = head.title

    updateMetaTag('name', 'description', head.description)
    if (head.keywords.length > 0) {
      updateMetaTag('name', 'keywords', head.keywords.join(', '))
    } else {
      removeMetaTag('name', 'keywords')
    }
    updateMetaTag('name', 'author', head.author)
    updateMetaTag('name', 'robots', head.robots)

    updateLinkTag('canonical', head.canonical)

    updateMetaTag('property', 'og:title', head.title)
    updateMetaTag('property', 'og:description', head.description)
    updateMetaTag('property', 'og:url', head.canonical)
    updateMetaTag('property', 'og:type', head.ogType)
    updateMetaTag('property', 'og:image', head.ogImage)
    updateMetaTag('property', 'og:image:width', String(head.ogImageWidth))
    updateMetaTag('property', 'og:image:height', String(head.ogImageHeight))
    updateMetaTag('property', 'og:image:alt', head.ogImageAlt)

    updateMetaTag('name', 'twitter:card', 'summary_large_image')
    updateMetaTag('name', 'twitter:title', head.title)
    updateMetaTag('name', 'twitter:description', head.description)
    updateMetaTag('name', 'twitter:image', head.ogImage)
    updateMetaTag('name', 'twitter:image:alt', head.ogImageAlt)

    updateJsonLd(head.jsonLdGraph)
  }, [location.pathname, location.search, customSEO])
}
