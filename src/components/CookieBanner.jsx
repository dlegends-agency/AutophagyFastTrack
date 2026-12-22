import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './CookieBanner.css'

// Consent banner for Google Analytics + Meta Pixel. The loader lives in index.html
// (window.dlConsent); nothing tracks until the visitor clicks Accept.

function getConsent() {
  if (typeof window === 'undefined') return null
  const api = window.dlConsent
  return api ? api.get() : null
}

export function openCookieSettings() {
  window.dispatchEvent(new Event('dl-cookie-settings'))
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(getConsent() === null)
    const reopen = () => setOpen(true)
    window.addEventListener('dl-cookie-settings', reopen)
    return () => window.removeEventListener('dl-cookie-settings', reopen)
  }, [])

  if (!open) return null

  const choose = (value) => {
    const api = window.dlConsent
    if (api) api.set(value)
    setOpen(false)
  }

  return (
    <div className="cookie-banner" role="region" aria-label="Cookie consent">
      <p className="cookie-banner-text">
        We use Google Analytics and the Meta Pixel to measure visits and our ads, but only if
        you say yes. Nothing is loaded until you choose.{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>
      </p>
      <div className="cookie-banner-actions">
        <button type="button" className="cookie-btn cookie-btn--secondary" onClick={() => choose('denied')}>
          Reject
        </button>
        <button type="button" className="cookie-btn cookie-btn--primary" onClick={() => choose('granted')}>
          Accept
        </button>
      </div>
    </div>
  )
}
