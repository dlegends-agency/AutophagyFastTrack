import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { pageMeta } from '../data/pageMeta'
import { contactSchema } from '../data/schema'
import './LegalPage.css'
import './ContactUsPage.css'

const contactDetails = [
  {
    label: 'Email',
    value: 'support@autophagytools.com',
    href: 'mailto:support@autophagytools.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+1 (424) 321 664',
    href: 'tel:+1424321664',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: 'Address',
    value: 'Niagara Falls, New York, United States 14301',
    href: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
]

export default function ContactUsPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      '',
      form.message,
    ].join('\n')

    const mailto = `mailto:support@autophagytools.com?subject=${encodeURIComponent(form.subject || 'Contact from website')}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setSubmitted(true)
  }

  return (
    <>
      <PageMeta {...pageMeta.contact} />
      <JsonLd data={contactSchema()} />
      <Header />
      <div className="legal-page contact-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Contact Us</h1>
            <p className="legal-updated">
              Have a question, feedback, or need support? We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="contact-layout">
            <div className="contact-details">
              <h2>Get in touch</h2>
              <p>
                Reach out anytime — our team typically responds within one to two business days.
              </p>

              <ul className="contact-detail-list">
                {contactDetails.map((item) => (
                  <li key={item.label} className="contact-detail-item">
                    <span className="contact-detail-icon">{item.icon}</span>
                    <div>
                      <span className="contact-detail-label">{item.label}</span>
                      {item.href ? (
                        <a href={item.href}>{item.value}</a>
                      ) : (
                        <span className="contact-detail-value">{item.value}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send a message</h2>

              <label className="contact-field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>

              <label className="contact-field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>

              <label className="contact-field">
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help?"
                />
              </label>

              <label className="contact-field">
                <span>Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us more..."
                />
              </label>

              <button type="submit" className="contact-submit">
                Send Message
              </button>

              {submitted && (
                <p className="contact-form-note">
                  Your email app should open so you can send the message. If it doesn&apos;t, email us
                  directly at{' '}
                  <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>.
                </p>
              )}
            </form>
          </div>

          <div className="contact-back-wrap">
            <Link to="/" className="legal-back">
              ← Back to homepage
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
