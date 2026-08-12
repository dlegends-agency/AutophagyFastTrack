import { useState } from 'react'
import './SuccessStories.css'

const stories = [
  {
    name: 'Wendy S.',
    result: '−18 lbs',
    quote:
      'I finally understand when my body enters autophagy. No more guessing — I feel in control of my health for the first time.',
  },
  {
    name: 'Sandy E.',
    result: '−24 lbs',
    quote:
      "This app changed everything. Knowing my autophagy window kept me motivated through every fast. Truly life-changing.",
  },
  {
    name: 'Zaldy Co.',
    result: '16:8 Plan',
    quote:
      'Super user-friendly. The check-ins keep me accountable, and the personalized schedule actually fits my busy life.',
  },
  {
    name: 'Marcus T.',
    result: '−12 lbs',
    quote:
      'I tried other fasting apps but none showed me the science. Autophagy FastTrack is the only one that explains what my body is doing.',
  },
  {
    name: 'Priya K.',
    result: 'Peak at 22h',
    quote:
      'The calculator told me exactly when healing peaks for my body. My energy and skin have never been better.',
  },
]

export default function SuccessStories() {
  const [active, setActive] = useState(0)
  const total = stories.length

  function prev() {
    setActive((i) => (i === 0 ? total - 1 : i - 1))
  }

  function next() {
    setActive((i) => (i === total - 1 ? 0 : i + 1))
  }

  return (
    <section id="reviews" className="success-stories">
      <div className="container">
        <span className="section-label">Our Mission: Your Success</span>
        <h2 className="section-title">Write Your Own Success Story</h2>

        <div className="stories-carousel">
          <div
            className="stories-track"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {stories.map((story) => (
              <article key={story.name} className="story-card">
                <span className="story-name">{story.name}</span>
                <strong className="story-result">{story.result}</strong>
                <p>&ldquo;{story.quote}&rdquo;</p>
              </article>
            ))}
          </div>

          <div className="stories-controls">
            <button type="button" className="story-btn" onClick={prev} aria-label="Previous story">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <div className="stories-dots">
              {stories.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`story-dot ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Go to story ${i + 1}`}
                />
              ))}
            </div>
            <button type="button" className="story-btn" onClick={next} aria-label="Next story">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
