import './PhoneMockup.css'

export default function PhoneMockup({ variant = 'dashboard', className = '' }) {
  return (
    <div className={`phone-mockup ${className}`}>
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">
          {variant === 'splash' ? (
            <div className="phone-splash">
              <div className="splash-logo">A</div>
              <p>Autophagy<br />FastTrack</p>
            </div>
          ) : variant === 'calculator' ? (
            <div className="phone-calculator">
              <p className="screen-title">Autophagy Calculator</p>
              <div className="calc-result">
                <span>Healing starts at</span>
                <strong>16h 20m</strong>
              </div>
              <div className="calc-result">
                <span>Peak autophagy</span>
                <strong>24h 00m</strong>
              </div>
              <div className="calc-progress">
                <div className="calc-progress-fill" />
              </div>
            </div>
          ) : (
            <div className="phone-app">
              <p className="app-greeting">Good Day, Guest</p>
              <div className="app-card">
                <span className="app-card-label">Start Your Journey</span>
                <strong>Autophagy Fast</strong>
              </div>
              <ul className="app-menu">
                <li>Autophagy Calculator</li>
                <li>Generate Schedule</li>
                <li>Blogs</li>
                <li>Get Fasting Tips</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
