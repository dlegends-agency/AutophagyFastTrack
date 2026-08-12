import PhoneMockup from './PhoneMockup'
import StoreBadges from './StoreBadges'
import './Download.css'

export default function Download() {
  return (
    <section id="download" className="download">
      <div className="container download-inner">
        <div className="download-content">
          <span className="section-label">Don't wait for change — start now</span>
          <h2 className="download-title">
            Download the app &amp; take the first step toward a healthier, more confident you.
          </h2>
          <StoreBadges variant="dark" />
        </div>

        <div className="download-phones" aria-hidden="true">
          <PhoneMockup variant="dashboard" className="phone-left" />
          <PhoneMockup variant="calculator" className="phone-right" />
        </div>
      </div>
    </section>
  )
}
