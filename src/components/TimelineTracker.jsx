import { useCallback, useEffect, useRef, useState } from 'react'
import ScrollReveal, { ScrollRevealText } from './ScrollReveal'
import './TimelineTracker.css'

const STAGE_DURATION = 5000

const stages = [
  {
    id: 'glucose',
    label: 'Glucose Burn',
    time: '0 – 12 h',
    progress: 0,
    color: '#9b7fd4',
    headline: 'Your body is now burning sugar',
    explanation:
      'After your last meal, your body uses glucose from the bloodstream and glycogen stored in your liver and muscles. Insulin levels start to drop as this easy fuel gets used up.',
    tip: 'Most of your energy still comes from carbs at this stage.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2c1 3 3 5 3 8a3 3 0 1 1-6 0c0-3 2-5 3-8z" />
        <path d="M8 22h8M12 14v8" />
      </svg>
    ),
  },
  {
    id: 'ketosis',
    label: 'Ketosis Start',
    time: '12 – 16 h',
    progress: 33.33,
    color: '#8b5cf6',
    headline: 'Your body switches to burning fat',
    explanation:
      'As glycogen runs low, your liver begins converting fat into ketones — an alternative fuel source. This metabolic shift is called ketosis, and it\'s a sign your fast is working.',
    tip: 'You may notice reduced hunger and clearer mental focus.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M21 12a9 9 0 1 1-9-9" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    ),
  },
  {
    id: 'autophagy',
    label: 'Autophagy Active',
    time: '18 – 24 h',
    progress: 66.66,
    color: '#c026d3',
    headline: 'Cellular cleanup begins',
    explanation:
      'Autophagy activates — your cells start breaking down and recycling damaged proteins and organelles. This is the body\'s natural "self-eating" repair process that fasting is famous for.',
    tip: 'This is when healing, anti-aging, and immune benefits ramp up.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3v18M8 7c2-2 8-2 8 0s-6 2-8 0M8 17c2 2 8 2 8 0s-6-2-8 0" />
      </svg>
    ),
  },
  {
    id: 'deep',
    label: 'Deep Autophagy',
    time: '36 – 48 h',
    progress: 100,
    color: '#e91e8c',
    headline: 'Peak healing and regeneration',
    explanation:
      'Autophagy reaches its deepest level. Your body maximizes cellular repair, stem cell regeneration, and fat burning. Extended fasters often report the most profound health benefits here.',
    tip: 'Only attempt extended fasts with proper guidance and hydration.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" />
        <path d="M5 16l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" opacity="0.7" />
        <path d="M19 14l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.4z" opacity="0.7" />
      </svg>
    ),
  },
]

export default function TimelineTracker() {
  const sectionRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [timerKey, setTimerKey] = useState(0)

  const stage = stages[current]

  const goToStage = useCallback((index) => {
    setCurrent(index)
    setTimerKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % stages.length)
      setTimerKey((k) => k + 1)
    }, STAGE_DURATION)

    return () => clearTimeout(timer)
  }, [started, current, timerKey])

  return (
    <section
      ref={sectionRef}
      className={`timeline-tracker${started ? ' timeline-tracker--started' : ''}`}
      aria-label="Autophagy Timeline Tracker"
    >
      <div className="container">
        <ScrollReveal className="timeline-header">
          <span className="section-label">Learn As You Fast</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Autophagy Timeline Tracker"
          className="timeline-title timeline-header-title"
        />
        <ScrollReveal className="timeline-header" delay={100}>
          <p className="timeline-subtitle">
            Watch what happens inside your body at each stage of your fast
          </p>
        </ScrollReveal>

        <ScrollReveal className="timeline-panel" delay={100}>
          {/* Progress bar with markers */}
          <div className="timeline-bar-wrap">
            <div className="timeline-bar-track">
              <div
                className="timeline-bar-fill"
                style={{ width: `${stage.progress}%` }}
              />
              <div
                className="timeline-bar-thumb"
                style={{ left: `${stage.progress}%` }}
              />
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`timeline-marker${i === current ? ' active' : ''}${i < current ? ' done' : ''}`}
                  style={{ left: `${s.progress}%` }}
                  onClick={() => goToStage(i)}
                  aria-label={`Go to ${s.label}`}
                />
              ))}
            </div>
          </div>

          {/* Stage labels */}
          <div className="timeline-stages">
            {stages.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`timeline-stage${i === current ? ' timeline-stage--active' : ''}${i < current ? ' timeline-stage--done' : ''}`}
                onClick={() => goToStage(i)}
                style={{ '--stage-color': s.color }}
              >
                <div className="timeline-stage-icon">{s.icon}</div>
                <span className="timeline-stage-label">{s.label}</span>
                <span className="timeline-stage-time">{s.time}</span>
              </button>
            ))}
          </div>

          {/* Educational explanation card */}
          <div className="timeline-explainer" key={stage.id}>
            <div
              className="timeline-explainer-glow"
              style={{ background: stage.color }}
            />
            <div className="timeline-explainer-inner">
              <div
                className="timeline-explainer-icon"
                style={{ color: stage.color, background: `${stage.color}18` }}
              >
                {stage.icon}
              </div>
              <div className="timeline-explainer-body">
                <div className="timeline-explainer-meta">
                  <span className="timeline-explainer-badge">{stage.label}</span>
                  <span className="timeline-explainer-time">{stage.time}</span>
                </div>
                <h3 className="timeline-explainer-headline">{stage.headline}</h3>
                <p className="timeline-explainer-text">{stage.explanation}</p>
                <p className="timeline-explainer-tip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  {stage.tip}
                </p>
              </div>
            </div>

            {/* 5-second countdown bar */}
            <div className="timeline-timer" key={timerKey}>
              <div className="timeline-timer-fill" />
            </div>
          </div>

          <p className="timeline-hint">
            Auto-advances every 5 seconds · Tap a stage to jump
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
