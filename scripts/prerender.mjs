import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { blogPosts } from '../src/data/blogPosts.js'
import { blogPostMeta, pageMeta } from '../src/data/pageMeta.js'
import {
  blogListingSchema,
  blogPostSchema,
  calculatorSchema,
  contactSchema,
  homeSchema,
  privacySchema,
  scheduleSchema,
  termsSchema,
} from '../src/data/schema.js'
import { SITE, absoluteUrl } from '../src/data/site.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')
const DEFAULT_OG_IMAGE = absoluteUrl('/images/og-image.jpg')

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function replaceMetaByAttr(html, attr, key, content) {
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*\\/?>`, 'i')
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function replaceCanonical(html, url) {
  const pattern = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i
  const tag = `<link rel="canonical" href="${escapeAttr(url)}" />`
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function replaceTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttr(title)}</title>`)
}

function injectJsonLd(html, data) {
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')
  const tag = `<script type="application/ld+json">${json}</script>`
  // Remove any prior build-injected ld+json to keep one graph per page.
  const cleaned = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi,
    '',
  )
  return cleaned.replace('</head>', `    ${tag}\n  </head>`)
}

function applyHead(html, { title, description, path, image, type = 'website', jsonLd }) {
  const url = absoluteUrl(path)
  const imageUrl = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE

  let next = html
  next = replaceTitle(next, title)
  next = replaceMetaByAttr(next, 'name', 'description', description)
  next = replaceCanonical(next, url)

  next = replaceMetaByAttr(next, 'property', 'og:type', type)
  next = replaceMetaByAttr(next, 'property', 'og:site_name', SITE.name)
  next = replaceMetaByAttr(next, 'property', 'og:title', title)
  next = replaceMetaByAttr(next, 'property', 'og:description', description)
  next = replaceMetaByAttr(next, 'property', 'og:url', url)
  next = replaceMetaByAttr(next, 'property', 'og:image', imageUrl)
  next = replaceMetaByAttr(
    next,
    'property',
    'og:image:type',
    imageUrl.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
  )
  next = replaceMetaByAttr(next, 'property', 'og:image:width', '1200')
  next = replaceMetaByAttr(next, 'property', 'og:image:height', '630')
  next = replaceMetaByAttr(next, 'property', 'og:locale', 'en_US')

  next = replaceMetaByAttr(next, 'name', 'twitter:card', 'summary_large_image')
  next = replaceMetaByAttr(next, 'name', 'twitter:title', title)
  next = replaceMetaByAttr(next, 'name', 'twitter:description', description)
  next = replaceMetaByAttr(next, 'name', 'twitter:image', imageUrl)

  if (jsonLd) {
    next = injectJsonLd(next, jsonLd)
  }

  return next
}

function writeRoute(path, html) {
  if (path === '/') {
    writeFileSync(join(distDir, 'index.html'), html)
    return join(distDir, 'index.html')
  }

  const outDir = join(distDir, path.replace(/^\//, ''))
  mkdirSync(outDir, { recursive: true })
  const outFile = join(outDir, 'index.html')
  writeFileSync(outFile, html)
  return outFile
}

const routes = [
  {
    ...pageMeta.home,
    jsonLd: homeSchema(),
  },
  {
    ...pageMeta.calculator,
    jsonLd: calculatorSchema(),
  },
  {
    ...pageMeta.schedule,
    jsonLd: scheduleSchema(),
  },
  {
    ...pageMeta.blog,
    jsonLd: blogListingSchema(blogPosts),
  },
  {
    ...pageMeta.contact,
    jsonLd: contactSchema(),
  },
  {
    ...pageMeta.privacy,
    jsonLd: privacySchema(),
  },
  {
    ...pageMeta.terms,
    jsonLd: termsSchema(),
  },
  ...blogPosts.map((post) => {
    const meta = blogPostMeta[post.slug] ?? {
      path: `/blog/${post.slug}`,
      title: `${post.title} | Autophagy FastTrack`,
      description: post.excerpt,
    }
    return {
      ...meta,
      image: post.image,
      type: 'article',
      jsonLd: blogPostSchema(post, meta),
    }
  }),
]

const template = readFileSync(join(distDir, 'index.html'), 'utf8')

for (const route of routes) {
  const html = applyHead(template, route)
  const outFile = writeRoute(route.path, html)
  console.log(`prerendered ${route.path} -> ${outFile}`)
}

console.log(`Prerendered ${routes.length} routes with page-specific meta + JSON-LD.`)
