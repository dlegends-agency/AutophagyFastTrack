import './StoreBadges.css'

const badges = [
  {
    href: 'https://play.google.com/store/apps/details?id=com.digitallegends.autophagyplatform',
    src: '/images/badges/google-play.png',
    label: 'Get it on Google Play',
  },
  {
    href: 'https://apps.apple.com/ph/app/autophagy-fasting-tracker/id6747587753',
    src: '/images/badges/app-store.png',
    label: 'Download on the App Store',
  },
]

export default function StoreBadges({ className = '' }) {
  return (
    <div className={`store-badges${className ? ` ${className}` : ''}`}>
      {badges.map((badge) => (
        <a
          key={badge.label}
          href={badge.href}
          className="store-badge"
          aria-label={badge.label}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={badge.src} alt="" className="store-badge-img" />
        </a>
      ))}
    </div>
  )
}
