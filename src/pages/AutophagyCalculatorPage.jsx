import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import StoreBadges from '../components/StoreBadges'
import CustomSelect from '../components/CustomSelect'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { calculateAutophagy } from '../utils/autophagyCalculator'
import { pageMeta } from '../data/pageMeta'
import { calculatorSchema } from '../data/schema'
import './AutophagyCalculator.css'

const activityOptions = [
  { value: 'sedentary', label: 'Sedentary (little or no exercise)' },
  { value: 'light', label: 'Light (exercise 1–3 days/week)' },
  { value: 'moderate', label: 'Moderate (exercise 3–5 days/week)' },
  { value: 'active', label: 'Active (exercise 6–7 days/week)' },
  { value: 'veryActive', label: 'Very Active (intense exercise daily)' },
]

export default function AutophagyCalculatorPage() {
  const [weightUnit, setWeightUnit] = useState('kg')
  const [heightUnit, setHeightUnit] = useState('cm')
  const [form, setForm] = useState({
    fastingHours: '',
    weight: '',
    height: '',
    heightFeet: '',
    heightInches: '',
    age: '',
    gender: '',
    activityLevel: '',
    hasExperience: false,
  })
  const [results, setResults] = useState(null)

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setResults(
      calculateAutophagy({
        ...form,
        weightUnit,
        heightUnit,
      }),
    )
  }

  return (
    <>
      <PageMeta {...pageMeta.calculator} />
      <JsonLd data={calculatorSchema()} />
      <Header />
      <div className="calc-page">
        <section className="calc-hero">
          <div className="container">
            <span className="calc-hero-badge">Personalized Fasting Timeline</span>
            <h1>Smart Autophagy Calculator</h1>
            <p>
              Enter your fasting duration, age, weight, height, gender, and activity level
              to get a science-backed timeline — when autophagy begins, calories burned,
              hydration needs, and fasting difficulty.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="calc-layout">
            <form className="calc-panel" onSubmit={handleSubmit}>
              <h2>Enter Your Details</h2>

              <div className="calc-field">
                <label htmlFor="fastingHours">Fasting Duration (hours)</label>
                <input
                  id="fastingHours"
                  type="number"
                  min="1"
                  max="168"
                  required
                  placeholder="e.g. 24"
                  value={form.fastingHours}
                  onChange={(e) => updateField('fastingHours', e.target.value)}
                />
              </div>

              <div className="calc-row">
                <div className="calc-field">
                  <label htmlFor="weight">Weight</label>
                  <div className="calc-unit-toggle">
                    <button
                      type="button"
                      className={weightUnit === 'kg' ? 'active' : ''}
                      onClick={() => setWeightUnit('kg')}
                    >
                      kg
                    </button>
                    <button
                      type="button"
                      className={weightUnit === 'lbs' ? 'active' : ''}
                      onClick={() => setWeightUnit('lbs')}
                    >
                      lbs
                    </button>
                  </div>
                  <input
                    id="weight"
                    type="number"
                    min="1"
                    step="0.1"
                    required
                    placeholder={weightUnit === 'kg' ? 'e.g. 70' : 'e.g. 154'}
                    value={form.weight}
                    onChange={(e) => updateField('weight', e.target.value)}
                  />
                </div>

                <div className="calc-field">
                  <label>Height</label>
                  <div className="calc-unit-toggle">
                    <button
                      type="button"
                      className={heightUnit === 'cm' ? 'active' : ''}
                      onClick={() => setHeightUnit('cm')}
                    >
                      cm
                    </button>
                    <button
                      type="button"
                      className={heightUnit === 'ftin' ? 'active' : ''}
                      onClick={() => setHeightUnit('ftin')}
                    >
                      ft/in
                    </button>
                  </div>
                  {heightUnit === 'cm' ? (
                    <input
                      id="height"
                      type="number"
                      min="50"
                      max="250"
                      required
                      placeholder="e.g. 170"
                      value={form.height}
                      onChange={(e) => updateField('height', e.target.value)}
                    />
                  ) : (
                    <div className="calc-height-imperial">
                      <input
                        type="number"
                        min="1"
                        max="8"
                        required
                        placeholder="ft"
                        aria-label="Feet"
                        value={form.heightFeet}
                        onChange={(e) => updateField('heightFeet', e.target.value)}
                      />
                      <input
                        type="number"
                        min="0"
                        max="11"
                        required
                        placeholder="in"
                        aria-label="Inches"
                        value={form.heightInches}
                        onChange={(e) => updateField('heightInches', e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="calc-row">
                <div className="calc-field">
                  <label htmlFor="age">Age</label>
                  <input
                    id="age"
                    type="number"
                    min="13"
                    max="120"
                    required
                    placeholder="e.g. 32"
                    value={form.age}
                    onChange={(e) => updateField('age', e.target.value)}
                  />
                </div>

                <div className="calc-field">
                  <label htmlFor="gender">Gender</label>
                  <CustomSelect
                    id="gender"
                    value={form.gender}
                    required
                    placeholder="Select gender"
                    onChange={(value) => updateField('gender', value)}
                    options={[
                      { value: '', label: 'Select gender', disabled: true },
                      { value: 'male', label: 'Male' },
                      { value: 'female', label: 'Female' },
                      { value: 'other', label: 'Other / Prefer not to say' },
                    ]}
                  />
                </div>
              </div>

              <div className="calc-field">
                <label htmlFor="activityLevel">Activity Level</label>
                <CustomSelect
                  id="activityLevel"
                  value={form.activityLevel}
                  required
                  placeholder="Select activity level"
                  onChange={(value) => updateField('activityLevel', value)}
                  options={[
                    { value: '', label: 'Select activity level', disabled: true },
                    ...activityOptions.map((opt) => ({
                      value: opt.value,
                      label: opt.label,
                    })),
                  ]}
                />
              </div>

              <label className="calc-checkbox">
                <input
                  type="checkbox"
                  checked={form.hasExperience}
                  onChange={(e) => updateField('hasExperience', e.target.checked)}
                />
                <span>I have previous fasting experience</span>
              </label>

              <button type="submit" className="calc-submit">
                Calculate Autophagy
              </button>
              <p className="calc-disclaimer">
                This tool provides educational estimates only and is not medical advice.
              </p>
            </form>

            <div className="calc-panel">
              <h2>Your Autophagy Results</h2>

              {results ? (
                <>
                  <div className="calc-results-grid">
                    <div className="calc-result-card">
                      <span>Autophagy Start</span>
                      <strong>{results.autophagyStart} hours</strong>
                      <small>into your fast</small>
                    </div>
                    <div className="calc-result-card calc-result-card--peak">
                      <span>Peak Autophagy</span>
                      <strong>{results.peakAutophagy} hours</strong>
                      <small>into your fast</small>
                    </div>
                    <div className="calc-result-card">
                      <span>Calories Burned</span>
                      <strong>{results.caloriesBurned.toLocaleString()} kcal</strong>
                    </div>
                    <div className="calc-result-card">
                      <span>Water Intake</span>
                      <strong>{results.waterLiters} liters</strong>
                    </div>
                  </div>

                  <div className="calc-difficulty">
                    <label>Difficulty Level</label>
                    <div
                      className="calc-difficulty-bar"
                      style={{ '--difficulty-pos': `${results.difficultyPercent}%` }}
                    />
                    <div className="calc-difficulty-labels">
                      <span>Easy</span>
                      <span>{results.difficulty}</span>
                    </div>
                  </div>

                  <div className="calc-tips">
                    <h3>Tips for Your Fast</h3>
                    <ol>
                      {results.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ol>
                  </div>
                </>
              ) : (
                <div className="calc-empty">
                  <div className="calc-empty-icon" aria-hidden="true">🧮</div>
                  <h3>Your Results Will Appear Here</h3>
                  <p>
                    Fill out the form and click &ldquo;Calculate Autophagy&rdquo; to see
                    your personalized results.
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
