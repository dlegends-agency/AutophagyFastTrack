import { useEffect } from 'react'
import { SITE, SITE_URL, absoluteUrl } from '../data/site'

const DEFAULT_OG_IMAGE = absoluteUrl('/images/og-image.jpg')

function upsertMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
  return el
}

function upsertLink(rel, href) {
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
  return el
}

export default function PageMeta({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  noindex = false,
}) {
  useEffect(() => {
    const url = absoluteUrl(path)
    const imageUrl = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE

    const previousTitle = document.title
    const descriptionEl = document.querySelector('meta[name="description"]')
    const previousDescription = descriptionEl?.getAttribute('content') ?? null
    const robotsEl = document.querySelector('meta[name="robots"]')
    const previousRobots = robotsEl?.getAttribute('content') ?? null
    const createdRobots = noindex && !robotsEl
    const canonicalEl = document.querySelector('link[rel="canonical"]')
    const previousCanonical = canonicalEl?.getAttribute('href') ?? null
    const createdCanonical = !canonicalEl

    document.title = title
    upsertMeta('name', 'description', description)

    if (noindex) {
      upsertMeta('name', 'robots', 'noindex, nofollow')
    }

    upsertLink('canonical', url)

    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', SITE.name)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:type', imageUrl.endsWith('.jpg') ? 'image/jpeg' : 'image/png')
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta('property', 'og:locale', 'en_US')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)

    return () => {
      document.title = previousTitle

      if (descriptionEl && previousDescription != null) {
        descriptionEl.setAttribute('content', previousDescription)
      }

      const canonical = document.querySelector('link[rel="canonical"]')
      if (createdCanonical && canonical) {
        canonical.remove()
      } else if (canonical && previousCanonical != null) {
        canonical.setAttribute('href', previousCanonical)
      }

      if (noindex) {
        const robots = document.querySelector('meta[name="robots"]')
        if (createdRobots && robots) {
          robots.remove()
        } else if (robots && previousRobots != null) {
          robots.setAttribute('content', previousRobots)
        } else if (robots && previousRobots == null) {
          robots.remove()
        }
      }
    }
  }, [title, description, path, image, type, noindex])

  return null
}

export { DEFAULT_OG_IMAGE }
