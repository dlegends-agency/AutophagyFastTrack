import { heroPhoneImages } from '../config/heroImages'
import StoreBadges from './StoreBadges'
import './Hero.css'

const floatingCards = [
  {
    className: 'float-card float-card-1',
    blur: false,
    content: (
      <>
        <span className="float-label">Autophagy Starts</span>
        <strong>16h 20m</strong>
        <span className="float-sub">Based on your profile</span>
      </>
    ),
  },
  {
    className: 'float-card float-card-2',
    blur: true,
    content: (
      <>
        <span className="float-label">Fasting Streak</span>
        <strong>7 days</strong>
      </>
    ),
  },
  {
    className: 'float-card float-card-3',
    blur: true,
    content: (
      <>
        <span className="float-label">Peak Healing</span>
        <strong>24h 00m</strong>
      </>
    ),
  },
  {
    className: 'float-card float-card-4',
    blur: false,
    content: (
      <>
        <span className="float-label">Calories Burned</span>
        <strong>1,850</strong>
        <span className="float-sub">During your fast</span>
      </>
    ),
  },
  {
    className: 'float-card float-card-5',
    blur: true,
    content: (
      <>
        <span className="float-label">Hydration</span>
        <strong>2.1L</strong>
      </>
    ),
  },
  {
    className: 'float-card float-card-6',
    blur: false,
    content: (
      <>
        <span className="float-emoji">🔥</span>
        <span className="float-label">Fat Burning Active</span>
      </>
    ),
  },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />

      <div className="hero-floats" aria-hidden="true">
        {floatingCards.map((card, i) => (
          <div
            key={i}
            className={`${card.className}${card.blur ? ' float-card--blur' : ''}`}
          >
            {card.content}
          </div>
        ))}
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-line">Know When Autophagy Starts.</span>
          <span className="hero-title-line hero-title-accent">Not When You Guess.</span>
        </h1>
        <p className="hero-subtitle">
          Forget the guesswork of generic fasting timers. Autophagy FastTrack
          is a science-backed tracker that shows you exactly when your body
          begins healing — personalized to your age, weight, and activity level.
        </p>

        <div className="hero-actions">
          <StoreBadges />
        </div>
      </div>

      {/* Bottom half of phones clipped — swap images in src/config/heroImages.js */}
      <div className="hero-phones-clip">
        <img
          src={heroPhoneImages.main}
          alt="Autophagy FastTrack app — home dashboard, autophagy calculator, and blog screens"
          className="hero-phones-mockup"
        />
      </div>
    </section>
  )
}
