import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './WhyUs.css'

const reasons = [
  {
    stat: '16h',
    statLabel: 'avg. autophagy start',
    title: 'Science-Backed, Not Generic',
    description:
      'Most fasting apps only count hours. We show you when cellular healing actually begins in YOUR body — based on real biology, not one-size-fits-all timers.',
  },
  {
    stat: '1K+',
    statLabel: 'active fasters',
    title: 'Trusted by Real People',
    description:
      'Over 1,000 fasters use Autophagy FastTrack to take control of their health. Real reviews, real results, real transformation.',
  },
  {
    stat: '100%',
    statLabel: 'personalized',
    title: 'Built for Your Body',
    description:
      'Your age, weight, and activity level all affect when autophagy starts. Our calculator and schedule generator adapt to you — not the other way around.',
  },
  {
    stat: '4.8★',
    statLabel: 'app rating',
    title: 'Simple Enough to Stick With',
    description:
      'No complicated dashboards or calorie counting. Just clear timelines, smart reminders, and guidance that keeps you consistent without burnout.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="why-us section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <span className="section-label">Why Us</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Why Autophagy FastTrack?"
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            The only fasting app focused on when your body actually heals —
            not just when the timer runs out.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="why-grid" stagger={100}>
          {reasons.map((reason) => (
            <article key={reason.title} className="why-card scroll-reveal-item">
              <div className="why-stat">
                <strong>{reason.stat}</strong>
                <span>{reason.statLabel}</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>

        <ScrollReveal className="why-cta" delay={200}>
          <a href="#download" className="btn btn-primary">
            Download Free App
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
