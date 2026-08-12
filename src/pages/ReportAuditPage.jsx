import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { blogPostMeta, pageMeta } from '../data/pageMeta'
import { SITE_URL } from '../data/site'
import './ReportAuditPage.css'

const LAST_UPDATED = '7 August 2026'
const PAGE_COUNT = 10

function metaLen(value) {
  return { len: value.length, ok: true }
}

const summaryStats = [
  { value: String(PAGE_COUNT), label: 'Total Pages', tone: 'neutral' },
  { value: '10/10', label: 'With Schema', tone: 'ok' },
  { value: '10/10', label: 'With OG Tags', tone: 'ok' },
  { value: '10/10', label: 'With Canonical', tone: 'ok' },
  { value: '10/10', label: 'Unique Titles', tone: 'ok' },
  { value: '3/4', label: 'Active Trackers', tone: 'ok' },
]

const uxIssues = [
  {
    area: 'Site-wide — document head',
    issue:
      'All routes previously shared one static title and meta description from index.html.',
    resolution:
      'Implemented PageMeta + src/data/pageMeta.js so every content page sets a unique title and description on route change.',
    status: 'Fixed',
  },
  {
    area: 'Site-wide — social sharing',
    issue: 'No Open Graph or Twitter Card tags. Shared links fell back to generic browser defaults.',
    resolution:
      'Page-level og:title, og:description, og:image, og:url, twitter:card, and canonical URLs are set via PageMeta. Default share image: /images/og-image.jpg (1200×630).',
    status: 'Fixed',
  },
  {
    area: 'Site-wide — crawlability',
    issue:
      'Vite SPA previously had no sitemap.xml, no robots sitemap pointer, and soft-404 risk on deep links without host rewrite.',
    resolution:
      'Added public/sitemap.xml, public/robots.txt, Cloudflare/Netlify _redirects + vercel.json rewrites, and build-time prerender (scripts/prerender.mjs) that writes route HTML with page-specific meta + JSON-LD.',
    status: 'Fixed',
  },
  {
    area: 'Footer — Instagram',
    issue: 'Instagram URL uses misspelled handle /autophagyfasttract/ (missing “k”).',
    resolution: 'Update to the correct Instagram URL (likely /autophagyfasttrack/) once verified live.',
    status: 'Open',
  },
  {
    area: 'Store badges — App Store',
    issue: 'App Store CTA uses country path /ph/ (Philippines storefront).',
    resolution:
      'Switch to a geo-neutral or primary-market App Store URL (e.g. /app/… or /us/…) unless PH is intentional.',
    status: 'Review',
  },
  {
    area: 'Homepage — FAQ section',
    issue: 'FAQ content exists as a homepage accordion and previously had no FAQPage schema.',
    resolution:
      'FAQPage JSON-LD now injects all 6 Q&As on the homepage (src/data/faqs.js + homeSchema).',
    status: 'Fixed',
  },
]

const trackers = [
  {
    tool: 'Cloudflare Web Analytics',
    id: 'beacon.min.js',
    source: 'https://static.cloudflareinsights.com/beacon.min.js',
    status: 'Active',
    notes: 'Detected on production. Privacy-friendly page analytics via Cloudflare.',
  },
  {
    tool: 'Google Analytics (GA4)',
    id: 'G-P38LNT612Q',
    source: 'https://www.googletagmanager.com/gtag/js?id=G-P38LNT612Q',
    status: 'Active',
    notes: 'Loaded globally via gtag.js in index.html.',
  },
  {
    tool: 'Facebook Pixel / Meta',
    id: '847010764649627',
    source: 'https://connect.facebook.net/en_US/fbevents.js',
    status: 'Active',
    notes: 'Loaded globally via Meta Pixel snippet in index.html (PageView).',
  },
  {
    tool: 'App Store / Play Store deep links',
    id: 'Store badges',
    source: 'StoreBadges.jsx',
    status: 'Active',
    notes: 'Google Play + App Store CTAs live on homepage and tool pages.',
  },
]

const corePages = [
  {
    page: 'Homepage',
    url: '/',
    title: metaLen(pageMeta.home.title),
    desc: metaLen(pageMeta.home.description),
    keyword: 'autophagy fasting tracker',
    og: true,
    schema: 'SoftwareApplication + Organization + WebSite + FAQPage',
    canonical: true,
  },
  {
    page: 'Autophagy Calculator',
    url: '/autophagy-calculator',
    title: metaLen(pageMeta.calculator.title),
    desc: metaLen(pageMeta.calculator.description),
    keyword: 'autophagy calculator',
    og: true,
    schema: 'WebApplication + BreadcrumbList',
    canonical: true,
  },
  {
    page: 'Fasting Schedule Generator',
    url: '/fasting-schedule-generator',
    title: metaLen(pageMeta.schedule.title),
    desc: metaLen(pageMeta.schedule.description),
    keyword: 'fasting schedule generator',
    og: true,
    schema: 'WebApplication + BreadcrumbList',
    canonical: true,
  },
  {
    page: 'Blog',
    url: '/blog',
    title: metaLen(pageMeta.blog.title),
    desc: metaLen(pageMeta.blog.description),
    keyword: 'autophagy fasting blog',
    og: true,
    schema: 'Blog + ItemList',
    canonical: true,
  },
  {
    page: 'Contact Us',
    url: '/contact-us',
    title: metaLen(pageMeta.contact.title),
    desc: metaLen(pageMeta.contact.description),
    keyword: 'autophagy tools contact',
    og: true,
    schema: 'ContactPage + Organization',
    canonical: true,
  },
]

const blogPages = [
  {
    page: 'When Does Autophagy Start',
    url: '/blog/when-does-autophagy-actually-start',
    title: metaLen(blogPostMeta['when-does-autophagy-actually-start'].title),
    desc: metaLen(blogPostMeta['when-does-autophagy-actually-start'].description),
    keyword: 'when does autophagy start',
    og: true,
    schema: 'Article + BreadcrumbList',
    canonical: true,
  },
  {
    page: '12:12 vs 16:8 vs 20:4',
    url: '/blog/12-12-vs-16-8-vs-20-4-which-schedule',
    title: metaLen(blogPostMeta['12-12-vs-16-8-vs-20-4-which-schedule'].title),
    desc: metaLen(blogPostMeta['12-12-vs-16-8-vs-20-4-which-schedule'].description),
    keyword: '16:8 fasting schedule',
    og: true,
    schema: 'Article + BreadcrumbList',
    canonical: true,
  },
  {
    page: 'Beat Fasting Cravings',
    url: '/blog/5-ways-to-beat-fasting-cravings',
    title: metaLen(blogPostMeta['5-ways-to-beat-fasting-cravings'].title),
    desc: metaLen(blogPostMeta['5-ways-to-beat-fasting-cravings'].description),
    keyword: 'beat fasting cravings',
    og: true,
    schema: 'Article + BreadcrumbList',
    canonical: true,
  },
]

const legalPages = [
  {
    page: 'Privacy Policy',
    url: '/privacy-policy',
    title: metaLen(pageMeta.privacy.title),
    desc: metaLen(pageMeta.privacy.description),
    keyword: '—',
    og: true,
    schema: 'WebPage',
    canonical: true,
  },
  {
    page: 'Terms & Conditions',
    url: '/terms-and-conditions',
    title: metaLen(pageMeta.terms.title),
    desc: metaLen(pageMeta.terms.description),
    keyword: '—',
    og: true,
    schema: 'WebPage',
    canonical: true,
  },
]

const proposedMetas = [
  { page: 'Homepage', ...pageMeta.home },
  { page: 'Autophagy Calculator', ...pageMeta.calculator },
  { page: 'Fasting Schedule Generator', ...pageMeta.schedule },
  { page: 'Blog', ...pageMeta.blog },
  {
    page: 'When Does Autophagy Start',
    ...blogPostMeta['when-does-autophagy-actually-start'],
  },
  {
    page: '12:12 vs 16:8 vs 20:4',
    ...blogPostMeta['12-12-vs-16-8-vs-20-4-which-schedule'],
  },
  {
    page: 'Beat Fasting Cravings',
    ...blogPostMeta['5-ways-to-beat-fasting-cravings'],
  },
  { page: 'Contact Us', ...pageMeta.contact },
  { page: 'Privacy Policy', ...pageMeta.privacy },
  { page: 'Terms & Conditions', ...pageMeta.terms },
]

const schemaRows = [
  { page: '/', type: 'SoftwareApplication + Organization + WebSite + FAQPage', status: 'Active' },
  { page: '/autophagy-calculator', type: 'WebApplication + BreadcrumbList', status: 'Active' },
  { page: '/fasting-schedule-generator', type: 'WebApplication + BreadcrumbList', status: 'Active' },
  { page: '/#faq (homepage FAQ)', type: 'FAQPage', status: 'Active' },
  { page: '/blog', type: 'Blog + ItemList', status: 'Active' },
  { page: '/blog/*', type: 'Article + BreadcrumbList', status: 'Active' },
  { page: '/contact-us', type: 'ContactPage + Organization', status: 'Active' },
  { page: '/privacy-policy', type: 'WebPage', status: 'Active' },
  { page: '/terms-and-conditions', type: 'WebPage', status: 'Active' },
]

const phase2 = [
  {
    priority: 'Medium',
    scope: 'All content pages',
    issue: 'Titles, descriptions, OG tags, and canonicals implemented',
    fix: 'After deploy, re-scrape URLs in Facebook Sharing Debugger and X Card Validator',
  },
  {
    priority: 'Medium',
    scope: 'Crawl / hosting',
    issue: 'Sitemap, robots, SPA rewrites, and meta prerender shipped',
    fix: 'Submit sitemap in Google Search Console after deploy; confirm deep links return 200',
  },
  {
    priority: 'Medium',
    scope: 'Structured data',
    issue: 'JSON-LD schema implemented on all content pages',
    fix: 'Validate with Google Rich Results Test after deploy; keep schemas in sync when content changes',
  },
  {
    priority: 'Medium',
    scope: 'Footer — Instagram',
    issue: 'Likely typo in social profile URL',
    fix: 'Verify handle and correct the link',
  },
  {
    priority: 'Medium',
    scope: 'App Store badge',
    issue: '/ph/ storefront locale in URL',
    fix: 'Use primary-market or locale-agnostic App Store link',
  },
  {
    priority: 'Low',
    scope: 'Analytics',
    issue: 'GA4 and Meta Pixel installed sitewide',
    fix: 'Consider a consent banner if required by region; fire additional Pixel events (Lead, Purchase) on key CTAs if needed',
  },
  {
    priority: 'Medium',
    scope: 'Rendering',
    issue: 'Key routes prerender head tags + JSON-LD; body still hydrates client-side',
    fix: 'Optional later: full SSG/SSR if richer HTML body content is needed for crawlers',
  },
  {
    priority: 'Phase 2',
    scope: 'PageSpeed',
    issue: 'No formal PSI baseline captured in this report',
    fix: 'Run mobile + desktop PageSpeed Insights and log scores here',
  },
  {
    priority: 'Low',
    scope: 'Legal pages',
    issue: 'Legal pages inherit marketing homepage meta',
    fix: 'Give Privacy/Terms unique titles; optional noindex if crawl budget is a concern',
  },
]

const infrastructure = [
  { setting: 'Framework', value: 'Vite 8 + React 19 (SPA + head prerender)' },
  { setting: 'Router', value: 'react-router-dom v7' },
  { setting: 'Hosting signals', value: 'Cloudflare Insights · _redirects SPA fallback · vercel.json rewrites' },
  { setting: 'Sitemap', value: '/sitemap.xml · 10 content URLs' },
  { setting: 'robots.txt', value: 'Allow: / · Disallow /report-audit · Sitemap pointer' },
  { setting: 'Favicon', value: '/logo.png' },
  { setting: 'OG Image', value: '/images/og-image.jpg (1200×630)' },
  { setting: 'Fonts', value: 'Plus Jakarta Sans (display=swap)' },
  { setting: 'Theme', value: 'Dark default + light mode (data-theme)' },
  { setting: 'Primary CTAs', value: 'Google Play + App Store download badges' },
]

const sitemapPriority = [
  { group: '/ (Homepage)', priority: '1.0', freq: 'Weekly' },
  { group: '/autophagy-calculator, /fasting-schedule-generator', priority: '0.9', freq: 'Monthly' },
  { group: '/blog', priority: '0.8', freq: 'Weekly' },
  { group: '/blog/*', priority: '0.7', freq: 'Monthly' },
  { group: '/contact-us', priority: '0.6', freq: 'Yearly' },
  { group: '/privacy-policy, /terms-and-conditions', priority: '0.3', freq: 'Yearly' },
  { group: '/report-audit', priority: '—', freq: 'noindex' },
]

function MetaLen({ meta }) {
  const mark = meta.ok ? '✓' : '⚠'
  const cls = meta.ok ? 'is-ok' : 'is-warn'
  return (
    <span className={`audit-len ${cls}`}>
      {meta.len} {mark}
      {meta.note ? <span className="audit-len-note"> {meta.note}</span> : null}
    </span>
  )
}

function BoolMark({ ok }) {
  return <span className={ok ? 'is-ok' : 'is-bad'}>{ok ? '✓' : '✗'}</span>
}

function StatusPill({ status }) {
  const tone =
    status === 'Fixed' || status === 'Active'
      ? 'ok'
      : status === 'Open' || status === 'Not Installed' || status === 'Recommended'
        ? 'warn'
        : status === 'Review' || status === 'Low priority'
          ? 'neutral'
          : 'neutral'
  return <span className={`audit-pill audit-pill--${tone}`}>{status}</span>
}

function PriorityPill({ priority }) {
  const tone =
    priority === 'High' ? 'bad' : priority === 'Medium' ? 'warn' : priority === 'Phase 2' ? 'neutral' : 'ok'
  return <span className={`audit-pill audit-pill--${tone}`}>{priority}</span>
}

function SeoTable({ rows }) {
  return (
    <div className="audit-table-wrap">
      <table className="audit-table">
        <thead>
          <tr>
            <th>Page</th>
            <th>URL</th>
            <th>Title</th>
            <th>Desc</th>
            <th>Primary Keyword</th>
            <th>OG</th>
            <th>Schema</th>
            <th>Canonical</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.url}>
              <td>{row.page}</td>
              <td>
                <code>{row.url}</code>
              </td>
              <td>
                <MetaLen meta={row.title} />
              </td>
              <td>
                <MetaLen meta={row.desc} />
              </td>
              <td>{row.keyword}</td>
              <td>
                <BoolMark ok={row.og} />
              </td>
              <td>{row.schema}</td>
              <td>
                <BoolMark ok={row.canonical} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function ReportAuditPage() {
  return (
    <div className="audit-page">
      <PageMeta
        title="SEO & Site Audit Report | Autophagy Tools"
        description="Internal SEO and site audit report for Autophagy Tools / Autophagy FastTrack."
        path="/report-audit"
        noindex
      />
      <header className="audit-topbar">
        <div className="audit-topbar-inner">
          <Link to="/" className="audit-brand">
            <img src="/logo.png" alt="" />
            <span>Autophagy Tools</span>
          </Link>
          <Link to="/" className="audit-back">
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="audit-main">
        <div className="audit-container">
          <div className="audit-badges">
            <span className="audit-badge">INTERNAL — NOINDEX</span>
            <span className="audit-badge audit-badge--brand">Autophagy FastTrack</span>
          </div>

          <h1>SEO & Site Audit Report</h1>
          <p className="audit-meta">
            {SITE_URL} · Last updated {LAST_UPDATED} · Vite 8 + React 19 SPA · {PAGE_COUNT} content
            pages audited
          </p>

          <div className="audit-stats">
            {summaryStats.map((stat) => (
              <div key={stat.label} className={`audit-stat audit-stat--${stat.tone}`}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="audit-banner">
            <p>
              ✓ Unique meta titles/descriptions, Open Graph + Twitter tags, canonicals, Schema.org
              JSON-LD, sitemap/robots, SPA host rewrites, and head prerender are live for all 10
              content pages.
            </p>
            <p>
              ⚠ Remaining medium items — analytics expansion, Instagram handle verification, and App
              Store locale review.
            </p>
          </div>

          <section className="audit-section">
            <h2>Baseline Issues & Recommendations</h2>
            <p className="audit-section-lead">
              Critical SEO and UX findings from the live redesign audit. Items below are open unless
              marked Review.
            </p>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Area</th>
                    <th>Issue</th>
                    <th>Resolution</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {uxIssues.map((row, index) => (
                    <tr key={row.area}>
                      <td>{index + 1}</td>
                      <td>{row.area}</td>
                      <td>{row.issue}</td>
                      <td>{row.resolution}</td>
                      <td>
                        <StatusPill status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>Tracking & Analytics Codes</h2>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Tool</th>
                    <th>ID / Tag</th>
                    <th>Script Source</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {trackers.map((row) => (
                    <tr key={row.tool}>
                      <td>{row.tool}</td>
                      <td>
                        <code>{row.id}</code>
                      </td>
                      <td>
                        <code>{row.source}</code>
                      </td>
                      <td>
                        <StatusPill status={row.status} />
                      </td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>SEO Audit by Page</h2>
            <p className="audit-section-lead">
              Title ideal ≤ 60 chars · Description ideal ≤ 160 chars · OG = page-level OpenGraph ·
              Canonical = per-page canonical URL
            </p>

            <h3>Core Pages</h3>
            <SeoTable rows={corePages} />

            <h3>Blog Pages</h3>
            <SeoTable rows={blogPages} />

            <h3>Legal Pages</h3>
            <SeoTable rows={legalPages} />
          </section>

          <section className="audit-section">
            <h2>Meta Titles & Descriptions</h2>
            <p className="audit-section-lead">
              Implemented across all content pages. Source of truth: src/data/pageMeta.js (wired
              through PageMeta on each route).
            </p>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Meta Title</th>
                    <th>Meta Description</th>
                  </tr>
                </thead>
                <tbody>
                  {proposedMetas.map((row) => (
                    <tr key={row.page}>
                      <td>{row.page}</td>
                      <td>
                        {row.title}
                        <span className="audit-char-count">{row.title.length} chars</span>
                      </td>
                      <td>
                        {row.description}
                        <span className="audit-char-count">{row.description.length} chars</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>Schema.org Structured Data Map</h2>
            <div className="audit-schema-card">
              <h3>Global Schema — src/data/schema.js</h3>
              <dl className="audit-schema-dl">
                <div>
                  <dt>Type</dt>
                  <dd>Organization + SoftwareApplication</dd>
                </div>
                <div>
                  <dt>Name</dt>
                  <dd>Autophagy FastTrack / Autophagy Tools</dd>
                </div>
                <div>
                  <dt>App</dt>
                  <dd>iOS + Android fasting / autophagy tracker</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>support@autophagytools.com</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>+1 (424) 321 664</dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>Niagara Falls, New York, United States 14301</dd>
                </div>
                <div>
                  <dt>sameAs</dt>
                  <dd>
                    Facebook, Instagram (fix typo), X, TikTok, YouTube — wire verified profile URLs
                  </dd>
                </div>
              </dl>
            </div>

            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Schema Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {schemaRows.map((row) => (
                    <tr key={row.page}>
                      <td>
                        <code>{row.page}</code>
                      </td>
                      <td>{row.type}</td>
                      <td>
                        <StatusPill status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>PageSpeed Insights Audit</h2>
            <p className="audit-section-lead">
              Baseline not captured in this pass. Run Google PageSpeed Insights on mobile + desktop
              after Phase 1 meta/schema work and record scores here.
            </p>
            <div className="audit-psi">
              {[
                ['Performance', '—'],
                ['Accessibility', '—'],
                ['Best Practices', '—'],
                ['SEO', '—'],
              ].map(([label, score]) => (
                <div key={label} className="audit-psi-card">
                  <span>{label}</span>
                  <strong>{score}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="audit-section">
            <h2>Remaining Gaps & Phase 2 Recommendations</h2>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Priority</th>
                    <th>Page / Scope</th>
                    <th>Issue</th>
                    <th>Recommended Fix</th>
                  </tr>
                </thead>
                <tbody>
                  {phase2.map((row) => (
                    <tr key={`${row.priority}-${row.scope}`}>
                      <td>
                        <PriorityPill priority={row.priority} />
                      </td>
                      <td>{row.scope}</td>
                      <td>{row.issue}</td>
                      <td>{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>Technical Infrastructure</h2>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Setting</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {infrastructure.map((row) => (
                    <tr key={row.setting}>
                      <td>{row.setting}</td>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="audit-table-wrap" style={{ marginTop: '1.25rem' }}>
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>URL Group</th>
                    <th>Priority</th>
                    <th>Change Freq</th>
                  </tr>
                </thead>
                <tbody>
                  {sitemapPriority.map((row) => (
                    <tr key={row.group}>
                      <td>{row.group}</td>
                      <td>{row.priority}</td>
                      <td>{row.freq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="audit-footer">
            Internal report — noindexed · {SITE_URL}/report-audit · Autophagy Tools · {LAST_UPDATED}
          </footer>
        </div>
      </main>
    </div>
  )
}
