import './Numbers.css'

const numbers = [
  {
    value: '16',
    unit: 'hrs',
    label: 'Average time until autophagy begins in your body',
  },
  {
    value: '3×',
    unit: '',
    label: 'More consistent fasting with a personalized schedule',
  },
  {
    value: '24',
    unit: 'hrs',
    label: 'When peak cellular healing typically occurs',
  },
  {
    value: '92',
    unit: '%',
    label: 'Of users feel more confident about their fasts',
  },
]

export default function Numbers() {
  return (
    <section className="numbers">
      <div className="container">
        <span className="section-label">Simple Method. Big Results.</span>
        <h2 className="section-title">Autophagy FastTrack: By the Numbers</h2>

        <div className="numbers-grid">
          {numbers.map((item) => (
            <article key={item.label} className="number-card">
              <div className="number-value">
                <strong>{item.value}</strong>
                {item.unit && <span>{item.unit}</span>}
              </div>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
