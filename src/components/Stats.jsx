import './Stats.css'

const stats = [
  {
    badge: 'The #1 Autophagy App',
    value: '1K+',
    label: 'Active Fasters',
    sub: '4.8 star rating',
  },
  {
    badge: null,
    value: '16h',
    label: 'Avg. Autophagy Start',
    sub: 'Personalized to your body',
  },
  {
    badge: null,
    value: '100%',
    label: 'Science-Backed',
    sub: 'Real biology, real timelines',
  },
]

function Laurel() {
  return (
    <svg className="stat-laurel" viewBox="0 0 80 40" fill="none" aria-hidden="true">
      <path d="M40 8C30 8 20 14 12 22M40 8C50 8 60 14 68 22" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 28C16 20 28 14 40 14M72 28C64 20 52 14 40 14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        {stats[0].badge && (
          <span className="stats-badge">{stats[0].badge}</span>
        )}
        <div className="stats-grid">
          {stats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <Laurel />
              <strong className="stat-value">{stat.value}</strong>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-sub">{stat.sub}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
