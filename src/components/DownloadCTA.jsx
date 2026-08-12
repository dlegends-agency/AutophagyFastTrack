import ScrollReveal from './ScrollReveal'
import StoreBadges from './StoreBadges'
import './DownloadCTA.css'

export default function DownloadCTA() {
  return (
    <section id="download" className="download-cta section-dark">
      <div className="container download-cta-inner">
        <ScrollReveal className="download-cta-content">
          <span className="section-label">Don&apos;t wait — start now</span>
          <h2 className="section-title">
            Download the app &amp; take the first step toward a healthier you.
          </h2>
          <p className="section-subtitle">
            Get your personalized autophagy timeline, custom fasting plan,
            and free wellness tips — all in one app.
          </p>
          <StoreBadges />
        </ScrollReveal>

        <ScrollReveal className="download-cta-visual" delay={150}>
          <img
            src="/images/download-the-app.png"
            alt="Autophagy FastTrack app schedule and timeline tracker on a tablet"
            className="download-cta-image"
          />
        </ScrollReveal>
      </div>
    </section>
  )
}
