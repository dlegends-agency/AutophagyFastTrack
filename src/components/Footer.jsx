import { openCookieSettings } from './CookieBanner'
import { Link } from 'react-router-dom'
import './Footer.css'

const footerLinks = {
  app: [
    { label: 'Fasting Tracker', href: '/#features' },
    { label: 'Download App', href: '/#download' },
    { label: 'Autophagy Calculator', to: '/autophagy-calculator' },
    { label: 'Fasting Schedule Generator', to: '/fasting-schedule-generator' },
  ],
  explore: [
    { label: 'App Features', href: '/#features' },
    { label: 'App Preview', href: '/#preview' },
    { label: 'Why Us', href: '/#why-us' },
    { label: 'Blog', to: '/blog' },
  ],
  support: [
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contact Us', to: '/contact-us' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
}

const socialLinks = [
  {
    label: 'Facebook Page',
    href: 'https://www.facebook.com/autophagyfasttrack',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 8.5h2.5V5.6c-.43-.06-1.9-.18-3.62-.18-3.58 0-6.03 2.13-6.03 6.05V14H4.5v3.5H6.85V22h3.85v-4.5h2.9L14.1 14h-3.4v-2.35c0-1.01.28-1.7 1.78-1.7V8.5z" />
      </svg>
    ),
  },
  {
    label: 'Facebook Group',
    href: 'https://www.facebook.com/groups/autophagyfastingsupport',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/autophagyfasttract/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/autophagyfast',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.854 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@autophagyfasttrack',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.28a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.77a8.18 8.18 0 0 0 4.76 1.52V6.86a4.85 4.85 0 0 1-1-.17z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@AutophagyFastTrack',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
      </svg>
    ),
  },
]

function FooterLink({ link }) {
  if (link.to) {
    return <Link to={link.to}>{link.label}</Link>
  }
  return <a href={link.href}>{link.label}</a>
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline">Fasting made smart. Healing made visible.</p>

        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/">
              <img src="/logo.png" alt="Autophagy Fasting Tracker" />
            </Link>
          </div>

          <div className="footer-links">
            <div>
              <h4>Get App</h4>
              <ul>
                {footerLinks.app.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                {footerLinks.explore.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social" aria-label="Social media">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
          <p>
            <button type="button" className="footer-cookie-settings" onClick={openCookieSettings}>
              Cookie settings
            </button>
          </p>
          <p>&copy; {new Date().getFullYear()} Autophagy FastTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
