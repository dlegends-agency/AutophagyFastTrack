import { faqs } from './faqs.js'
import { pageMeta } from './pageMeta.js'
import { SITE, SITE_URL, absoluteUrl } from './site.js'

function orgNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: SITE.logo,
    },
    email: SITE.email,
    telephone: SITE.telephone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    sameAs: SITE.sameAs,
  }
}

function appNode() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: SITE.name,
    alternateName: 'Autophagy Fasting Tracker',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, Android',
    url: SITE_URL,
    description: pageMeta.home.description,
    image: SITE.logo,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    downloadUrl: [SITE.playStoreUrl, SITE.appStoreUrl],
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    description: pageMeta.home.description,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

function webPageNode({ path, name, description, type = 'WebPage' }) {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#app` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

function breadcrumbNode(items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${items[items.length - 1].url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

function graph(nodes) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}

function toIsoDate(dateLabel) {
  const parsed = new Date(dateLabel)
  if (Number.isNaN(parsed.getTime())) return undefined
  return parsed.toISOString().slice(0, 10)
}

export function homeSchema() {
  return graph([
    orgNode(),
    appNode(),
    websiteNode(),
    webPageNode({
      path: '/',
      name: pageMeta.home.title,
      description: pageMeta.home.description,
    }),
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      url: `${SITE_URL}/#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
      isPartOf: { '@id': `${absoluteUrl('/')}#webpage` },
    },
  ])
}

export function calculatorSchema() {
  const path = '/autophagy-calculator'
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pageMeta.calculator.title,
      description: pageMeta.calculator.description,
    }),
    {
      '@type': 'WebApplication',
      '@id': `${absoluteUrl(path)}#webapp`,
      name: 'Autophagy Calculator',
      url: absoluteUrl(path),
      description: pageMeta.calculator.description,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      provider: { '@id': `${SITE_URL}/#organization` },
    },
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Autophagy Calculator', url: absoluteUrl(path) },
    ]),
  ])
}

export function scheduleSchema() {
  const path = '/fasting-schedule-generator'
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pageMeta.schedule.title,
      description: pageMeta.schedule.description,
    }),
    {
      '@type': 'WebApplication',
      '@id': `${absoluteUrl(path)}#webapp`,
      name: 'Fasting Schedule Generator',
      url: absoluteUrl(path),
      description: pageMeta.schedule.description,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      provider: { '@id': `${SITE_URL}/#organization` },
    },
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Fasting Schedule Generator', url: absoluteUrl(path) },
    ]),
  ])
}

export function blogListingSchema(posts) {
  const path = '/blog'
  return graph([
    orgNode(),
    websiteNode(),
    {
      '@type': 'Blog',
      '@id': `${absoluteUrl(path)}#blog`,
      url: absoluteUrl(path),
      name: pageMeta.blog.title,
      description: pageMeta.blog.description,
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      blogPost: posts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
        datePublished: toIsoDate(post.date),
        image: absoluteUrl(post.image),
      })),
    },
    {
      '@type': 'ItemList',
      '@id': `${absoluteUrl(path)}#itemlist`,
      name: 'Autophagy FastTrack blog posts',
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/blog/${post.slug}`),
        name: post.title,
      })),
    },
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Blog', url: absoluteUrl(path) },
    ]),
  ])
}

export function blogPostSchema(post, meta) {
  const path = `/blog/${post.slug}`
  const url = absoluteUrl(path)
  const published = toIsoDate(post.date)

  return graph([
    orgNode(),
    websiteNode(),
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: meta.title,
      description: meta.description,
      image: [absoluteUrl(post.image)],
      datePublished: published,
      dateModified: published,
      author: {
        '@type': 'Organization',
        name: SITE.legalName,
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE.legalName,
        logo: {
          '@type': 'ImageObject',
          url: SITE.logo,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
      },
      articleSection: post.tag,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    webPageNode({
      path,
      name: meta.title,
      description: meta.description,
    }),
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Blog', url: absoluteUrl('/blog') },
      { name: meta.title, url },
    ]),
  ])
}

export function contactSchema() {
  const path = '/contact-us'
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pageMeta.contact.title,
      description: pageMeta.contact.description,
      type: 'ContactPage',
    }),
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Contact Us', url: absoluteUrl(path) },
    ]),
  ])
}

export function privacySchema() {
  const path = '/privacy-policy'
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pageMeta.privacy.title,
      description: pageMeta.privacy.description,
    }),
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Privacy Policy', url: absoluteUrl(path) },
    ]),
  ])
}

export function termsSchema() {
  const path = '/terms-and-conditions'
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pageMeta.terms.title,
      description: pageMeta.terms.description,
    }),
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Terms & Conditions', url: absoluteUrl(path) },
    ]),
  ])
}
