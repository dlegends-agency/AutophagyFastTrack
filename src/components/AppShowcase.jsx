import PhoneMockup from './PhoneMockup'
import StoreBadges from './StoreBadges'
import './AppShowcase.css'

const sections = [
  {
    step: '01',
    label: 'Autophagy Calculator',
    title: 'Know Exactly When Healing Starts',
    description:
      'Enter your weight, age, and activity level — get a personalized timeline showing when autophagy begins, when it peaks, calories burned, and hydration needs.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    phone: 'calculator',
  },
  {
    step: '02',
    label: 'Fasting Schedule',
    title: 'A Plan Built Around Your Life',
    description:
      'From 12:12 beginners to 20:4 deep fasts — choose your goals and eating window. We build a step-by-step plan that grows with you, no burnout.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
    phone: 'dashboard',
  },
  {
    step: '03',
    label: 'Daily Tracking',
    title: 'Stay on Track, Every Fast',
    description:
      'Precision fasting timers, hydration tracking, and progress insights keep you consistent. See weekly data on fat burn, water intake, and healing milestones.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    phone: 'dashboard',
  },
  {
    step: '04',
    label: 'Expert Guidance',
    title: 'Learn As You Heal',
    description:
      'Get fasting tips, blog articles, and personalized guidance based on your body type and goals — so every fast is smarter than the last.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    phone: 'splash',
  },
]

export default function AppShowcase() {
  return (
    <section id="features" className="app-showcase">
      <div className="container">
        <div className="showcase-header">
          <span className="section-label">The Autophagy FastTrack App</span>
          <h2 className="section-title">See the Difference. Feel the Change.</h2>
        </div>

        <div className="showcase-sections">
          {sections.map((section, index) => (
            <article
              key={section.step}
              className={`showcase-row ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="showcase-visual">
                <img src={section.image} alt="" className="showcase-image" />
                <div className="showcase-phone">
                  <PhoneMockup variant={section.phone} />
                </div>
              </div>
              <div className="showcase-content">
                <span className="showcase-step">{section.step}</span>
                <span className="showcase-label">{section.label}</span>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="showcase-cta">
          <StoreBadges variant="outline" />
        </div>
      </div>
    </section>
  )
}
