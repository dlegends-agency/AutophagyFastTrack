import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import StoreBadges from '../components/StoreBadges'
import CustomSelect from '../components/CustomSelect'
import PageMeta from '../components/PageMeta'
import {
  DAY_NAMES,
  downloadScheduleIcs,
  generateFastingSchedule,
} from '../utils/fastingScheduleGenerator'
import { pageMeta } from '../data/pageMeta'
import { scheduleSchema } from '../data/schema'
import JsonLd from '../components/JsonLd'
import './AutophagyCalculator.css'
import './FastingSchedule.css'

const fastingTypes = [
  { value: 'daily', label: 'Daily Intermittent Fasting (e.g., 16:8, 18:6)' },
  { value: 'alternate', label: 'Alternate Day Fasting' },
  { value: 'extended', label: 'Extended Fasting (36+ hours)' },
  { value: '52', label: '5:2 Diet (5 days normal, 2 days restricted)' },
]

const weekdayOptions = DAY_NAMES.slice(1).concat(DAY_NAMES.slice(0, 1))

export default function FastingSchedulePage() {
  const [form, setForm] = useState({
    fastingType: '',
    fastingWindow: '',
    startDate: '',
    endDate: '',
    startTime: '',
    fastingDays: [],
  })
  const [results, setResults] = useState(null)

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function toggleFastingDay(day) {
    setForm((prev) => {
      const selected = prev.fastingDays.includes(day)
        ? prev.fastingDays.filter((d) => d !== day)
        : prev.fastingDays.length < 2
          ? [...prev.fastingDays, day]
          : prev.fastingDays
      return { ...prev, fastingDays: selected }
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (form.fastingType === '52' && form.fastingDays.length !== 2) {
      return
    }

    setResults(generateFastingSchedule(form))
  }

  const showFastingDays = form.fastingType === '52'
  const windowHint =
    form.fastingType === 'extended'
      ? 'Recommended: 36+ hours'
      : 'Recommended: 16–20 hours'

  return (
    <>
      <PageMeta {...pageMeta.schedule} />
      <JsonLd data={scheduleSchema()} />
      <Header />
      <div className="calc-page">
        <section className="calc-hero">
          <div className="container">
            <span className="calc-hero-badge">Personalized Fasting Schedule</span>
            <h1>Smart Fasting Schedule Generator</h1>
            <p>
              Create a personalized fasting schedule based on your goals and preferences.
              Set your fasting type, window, dates, and start time to build a daily plan
              you can follow and export to your calendar.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="calc-layout">
            <form className="calc-panel" onSubmit={handleSubmit}>
              <h2>Create Your Schedule</h2>

              <div className="calc-field">
                <label htmlFor="fastingType">Fasting Type</label>
                <CustomSelect
                  id="fastingType"
                  value={form.fastingType}
                  required
                  placeholder="Select fasting type"
                  onChange={(value) => updateField('fastingType', value)}
                  options={[
                    { value: '', label: 'Select fasting type', disabled: true },
                    ...fastingTypes.map((type) => ({
                      value: type.value,
                      label: type.label,
                    })),
                  ]}
                />
              </div>

              <div className="calc-field">
                <label htmlFor="fastingWindow">Fasting Window (hours)</label>
                <input
                  id="fastingWindow"
                  type="number"
                  min="1"
                  max="168"
                  required
                  placeholder="Enter fasting window hours"
                  value={form.fastingWindow}
                  onChange={(e) => updateField('fastingWindow', e.target.value)}
                />
                <p className="schedule-field-hint">{windowHint}</p>
              </div>

              <div className="calc-row">
                <div className="calc-field">
                  <label htmlFor="startDate">Start Date</label>
                  <input
                    id="startDate"
                    type="date"
                    required
                    value={form.startDate}
                    onChange={(e) => updateField('startDate', e.target.value)}
                  />
                </div>

                <div className="calc-field">
                  <label htmlFor="endDate">End Date</label>
                  <input
                    id="endDate"
                    type="date"
                    required
                    min={form.startDate || undefined}
                    value={form.endDate}
                    onChange={(e) => updateField('endDate', e.target.value)}
                  />
                </div>
              </div>

              <div className="calc-field">
                <label htmlFor="startTime">Start Time</label>
                <input
                  id="startTime"
                  type="time"
                  required
                  value={form.startTime}
                  onChange={(e) => updateField('startTime', e.target.value)}
                />
              </div>

              {showFastingDays && (
                <div className="calc-field">
                  <label>Fasting Days</label>
                  <div className="schedule-days">
                    {weekdayOptions.map((day) => (
                      <label key={day} className="schedule-day">
                        <input
                          type="checkbox"
                          checked={form.fastingDays.includes(day)}
                          onChange={() => toggleFastingDay(day)}
                        />
                        <span>{day}</span>
                      </label>
                    ))}
                  </div>
                  <p className="schedule-days-hint">Select 2 days for the 5:2 diet</p>
                </div>
              )}

              <button type="submit" className="calc-submit schedule-submit">
                Generate Schedule
              </button>
            </form>

            <div className="calc-panel">
              <h2>Your Fasting Schedule</h2>

              {results ? (
                <>
                  <div className="schedule-summary-grid">
                    <div className="schedule-summary-card">
                      <span>Total Fasting Hours</span>
                      <strong>{results.totalFastingHours}</strong>
                    </div>
                    <div className="schedule-summary-card">
                      <span>Daily Average</span>
                      <strong>{results.dailyAverage} hours</strong>
                    </div>
                  </div>

                  <div className="schedule-details">
                    <h3>Schedule Details</h3>
                    <div className="schedule-list">
                      {results.entries.map((entry) => (
                        <div
                          key={`${entry.type}-${entry.start.getTime()}`}
                          className={`schedule-item schedule-item--${entry.type}`}
                        >
                          <span className="schedule-item-icon" aria-hidden="true">
                            {entry.type === 'fasting' ? '⏱️' : '✅'}
                          </span>
                          <div className="schedule-item-body">
                            <strong>{entry.title}</strong>
                            <span>{entry.label}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="schedule-export"
                    onClick={() => downloadScheduleIcs(results.entries)}
                  >
                    Export Schedule (.ics)
                  </button>
                </>
              ) : (
                <div className="calc-empty">
                  <div className="calc-empty-icon" aria-hidden="true">📅</div>
                  <h3>Your Schedule Will Appear Here</h3>
                  <p>
                    Fill out the form and click &ldquo;Generate Schedule&rdquo; to create
                    your personalized fasting plan.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="calc-cta container">
          <div className="calc-cta-inner">
            <h2>Download the App Now</h2>
            <p>Track your fasts, get personalized timelines, and reach your goals faster.</p>
            <StoreBadges />
            <Link to="/" className="calc-back-link">
              ← Back to homepage
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
