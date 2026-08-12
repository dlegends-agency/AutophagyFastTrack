import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './AppFeatures.css'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="12" y2="14" />
      </svg>
    ),
    title: 'Autophagy Calculator',
    description: 'Enter your stats and get a personalized timeline showing when autophagy begins, peaks, and how many calories you burn.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: 'Fasting Schedule Generator',
    description: 'Custom plans from 12:12 to 20:4 — built around your goals, experience level, and preferred eating window.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Fasting Tracker',
    description: 'Track fasting and eating windows with precision timers, smart reminders, and real-time autophagy phase indicators.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Autophagy Timeline',
    description: 'Visual timeline showing when healing starts, when it peaks, and how your body responds throughout your fast.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
    title: 'Hydration Tracker',
    description: 'Stay properly hydrated during fasts with daily water intake goals tailored to your body and fasting duration.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: 'Progress Insights',
    description: 'Weekly reports on fat burn, hydration, autophagy milestones, and streaks to keep you motivated long-term.',
  },
]

export default function AppFeatures() {
  return (
    <section id="features" className="app-features section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <span className="section-label">App Features</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Everything You Need to Fast Smarter"
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            Powerful autophagy tools packed into a beautifully simple interface.
            Built for smarter fasting and deeper healing.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="features-grid" stagger={90}>
          {features.map((feature) => (
            <article key={feature.title} className="feature-card scroll-reveal-item">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}
