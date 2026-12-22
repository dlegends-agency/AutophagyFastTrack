import { useEffect, useRef, useState } from 'react'
import ScrollReveal from './ScrollReveal'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Wendy S.',
    role: 'Fasting User',
    quote:
      'I finally understand when my body enters autophagy. No more guessing — I feel in control of my health for the first time.',
  },
  {
    name: 'Sandy E.',
    role: '16:8 Faster',
    quote:
      'This app changed everything. Knowing my autophagy window kept me motivated through every fast. Truly life-changing.',
  },
  {
    name: 'Marcus T.',
    role: 'App Store Reviewer',
    quote:
      'I tried other fasting apps but none showed me the science. Autophagy FastTrack is the only one that explains what my body is doing.',
  },
  {
    name: 'Priya K.',
    role: 'Extended Faster',
    quote:
      'The calculator told me exactly when healing peaks for my body. My energy and skin have never been better.',
  },
  {
    name: 'Zaldy Co.',
    role: 'Daily Faster',
    quote:
      'Super user-friendly. The check-ins keep me accountable, and the personalized schedule actually fits my busy life.',
  },
]

const SWIPE_THRESHOLD = 72

function Stars() {
  return (
    <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const total = testimonials.length
  const dragStartX = useRef(0)
  const isPointerDown = useRef(false)
  const autoPauseUntil = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() < autoPauseUntil.current) return
      setActive((current) => (current + 1) % total)
    }, 6000)
    return () => clearInterval(timer)
  }, [total])

  function pauseAutoAdvance() {
    autoPauseUntil.current = Date.now() + 8000
  }

  function goTo(index) {
    setActive(index)
    pauseAutoAdvance()
  }

  function goNext() {
    setActive((current) => (current + 1) % total)
    pauseAutoAdvance()
  }

  function goPrev() {
    setActive((current) => (current - 1 + total) % total)
    pauseAutoAdvance()
  }

  function getStackPosition(index) {
    const position = (index - active + total) % total
    return position > 3 ? -1 : position
  }

  function getDragOffsetForCard(position) {
    if (position === 0) return dragOffset
    if (position === 1) return dragOffset * 0.35
    return 0
  }

  function handlePointerDown(event) {
    isPointerDown.current = true
    dragStartX.current = event.clientX
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event) {
    if (!isPointerDown.current) return
    setDragOffset(event.clientX - dragStartX.current)
  }

  function finishDrag(event) {
    if (!isPointerDown.current) return

    const offset = dragOffset
    isPointerDown.current = false
    setIsDragging(false)
    setDragOffset(0)

    if (offset < -SWIPE_THRESHOLD) {
      goNext()
    } else if (offset > SWIPE_THRESHOLD) {
      goPrev()
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function handlePointerCancel(event) {
    isPointerDown.current = false
    setIsDragging(false)
    setDragOffset(0)

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <section id="testimonials" className="testimonials section-dark">
      <div className="container">
        <div className="testimonials-layout">
          <ScrollReveal className="testimonials-intro">
            <span className="section-label">Testimonials</span>
            <h2 className="testimonials-title">Why They Believe In Us</h2>
            <p className="testimonials-desc">
              Real fasters trust Autophagy FastTrack because it shows when healing
              actually starts — not just when a timer runs out.
            </p>
            <div className="testimonials-stat">
              <strong className="testimonials-stat-value">99%</strong>
              <div className="testimonials-stat-meta">
                <span>Positive Reviews</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="testimonials-slider-wrap" delay={120}>
            <div
              className={`testimonial-stack${isDragging ? ' is-dragging' : ''}`}
              aria-live="polite"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={handlePointerCancel}
            >
              {testimonials.map((item, index) => {
                const position = getStackPosition(index)
                if (position < 0) return null

                return (
                  <article
                    key={item.name}
                    className={`testimonial-card${position === 0 ? ' active' : ''}`}
                    style={{
                      '--stack-index': position,
                      '--drag-offset': `${getDragOffsetForCard(position)}px`,
                    }}
                    aria-hidden={position !== 0}
                  >
                    <div className="testimonial-rating">
                      <span className="testimonial-rating-label">Rating</span>
                      <Stars />
                      <span className="testimonial-rating-value">5.0</span>
                    </div>
                    <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                    <div className="testimonial-author">
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="testimonial-dots">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={`testimonial-dot${index === active ? ' active' : ''}`}
                  onClick={() => goTo(index)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={index === active ? 'true' : undefined}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
