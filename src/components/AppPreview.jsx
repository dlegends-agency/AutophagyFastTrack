import ScrollReveal, { ScrollRevealText } from './ScrollReveal'
import './AppPreview.css'

const previews = [
  {
    step: '01',
    label: 'Autophagy Calculator',
    title: 'Know Exactly When Healing Starts',
    description:
      'Everyone\'s body is different. Enter your weight, age, and activity level to get a personalized timeline — showing when autophagy likely begins, when it peaks, calories burned, and water needs.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    phoneImage: '/images/autophagy-timeline-tracker.png',
  },
  {
    step: '02',
    label: 'Fasting Schedule',
    title: 'A Plan Built Around Your Life',
    description:
      'Whether you\'re starting with 12:12 or going deep with 20:4, choose your goals and eating window. We create a step-by-step plan that grows with you — no burnout, no guesswork.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
    phoneImage: '/images/plan-built-around-your-life.png',
  },
  {
    step: '03',
    label: 'Daily Tracking',
    title: 'Stay on Track, Every Fast',
    description:
      'Precision fasting timers, hydration tracking, and weekly progress insights on fat burn and autophagy milestones — so you always know where you stand.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    phoneImage: '/images/stay-on-track-every-fast.png',
  },
  {
    step: '04',
    label: 'Expert Guidance',
    title: 'Learn As You Heal',
    description:
      'Personalized tips, fasting articles, and daily check-ins based on your body type and goals. Every fast gets smarter than the last.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    phoneImage: '/images/learn-as-you-heal.png',
  },
]

export default function AppPreview() {
  return (
    <section id="preview" className="app-preview section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <span className="section-label">App Preview</span>
        </ScrollReveal>
        <ScrollRevealText
          text="See the Difference. Feel the Change."
          className="section-title section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle">
            A closer look at the tools that make Autophagy FastTrack the smartest
            way to fast.
          </p>
        </ScrollReveal>

        <div className="preview-rows">
          {previews.map((item, index) => (
            <ScrollReveal
              key={item.step}
              as="article"
              className={`preview-row ${index % 2 === 1 ? 'reverse' : ''}`}
              delay={index * 80}
            >
              <div className="preview-visual">
                <img src={item.image} alt="" className="preview-image" />
                <div className="preview-phone">
                  <img
                    src={item.phoneImage}
                    alt={`${item.title} app preview`}
                    className="preview-phone-image"
                  />
                </div>
              </div>
              <div className="preview-content">
                <span className="preview-step">{item.step}</span>
                <span className="preview-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
