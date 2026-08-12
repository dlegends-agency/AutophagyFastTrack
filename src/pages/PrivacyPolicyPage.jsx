import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { pageMeta } from '../data/pageMeta'
import { privacySchema } from '../data/schema'
import './LegalPage.css'

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta {...pageMeta.privacy} />
      <JsonLd data={privacySchema()} />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Privacy Policy</h1>
            <p className="legal-updated">Updated: September 25, 2025</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              This Privacy Policy describes how Autophagy FastTrack (&ldquo;we,&rdquo; &ldquo;us,&rdquo;
              or &ldquo;our&rdquo;) collects, uses, shares, and protects personal information when you
              use our website, mobile applications, or interact with our social media accounts
              (Facebook, Instagram, X/Twitter, TikTok, YouTube) or other services provided by us.
            </p>
            <p>
              By using our services, you acknowledge that you have read and agree to the terms of
              this Privacy Policy.
            </p>

            <h2>Information We Collect</h2>

            <h3>Personal Information</h3>
            <p>We may collect information that identifies you, including:</p>
            <ul>
              <li>Name, email address, phone number, and postal address</li>
              <li>Account credentials or login information for the app or website</li>
              <li>Payment information if you purchase premium services</li>
            </ul>

            <h3>Non-Personal Information</h3>
            <p>We may collect information that does not directly identify you, including:</p>
            <ul>
              <li>Device type, operating system, browser type</li>
              <li>IP address and location data</li>
              <li>App usage and analytics data, such as session duration, features used, and crash reports</li>
            </ul>

            <h3>User-Generated Content</h3>
            <p>
              Any content you post, such as app feedback, forum posts, comments, or social media
              interactions, may be publicly visible.
            </p>

            <h3>Children&apos;s Privacy</h3>
            <p>
              We do not knowingly collect personal information from children under 13. If we learn
              we have collected personal information from a child under 13, we will delete it.
            </p>

            <h2>How We Use Your Information</h2>
            <ul>
              <li>To provide, maintain, and improve our app, website, and services</li>
              <li>To respond to your inquiries, requests, or support issues</li>
              <li>To send marketing communications, newsletters, or app updates (with your consent)</li>
              <li>To personalize your experience and track app usage</li>
              <li>To prevent fraud, abuse, or illegal activity</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2>How We Share Your Information</h2>

            <h3>Third-Party Service Providers</h3>
            <p>
              We may use trusted third-party providers to support our services (e.g., hosting,
              analytics, email communication). These providers are required to maintain
              confidentiality and use your data only to perform services for us.
            </p>

            <h3>Legal Requirements</h3>
            <p>
              We may disclose information if required by law or to respond to legal processes,
              court orders, or government requests.
            </p>

            <h3>Aggregate and De-Identified Data</h3>
            <p>
              We may share anonymized or aggregated data with partners, advertisers, or researchers.
              This data cannot be used to identify you personally.
            </p>

            <h3>Social Media Platforms</h3>
            <p>
              Interactions via Facebook, Instagram, X/Twitter, TikTok, or YouTube are subject to
              the platform&apos;s privacy policies. Connecting your account authorizes us to use
              associated information according to this Privacy Policy.
            </p>

            <h2>Cookies and Tracking Technologies</h2>

            <h3>Cookies</h3>
            <p>
              Our websites may use cookies to enhance user experience, remember preferences, and
              track analytics. Cookies do not identify you personally unless you provide information.
            </p>

            <h3>Web Beacons and Analytics</h3>
            <p>
              We may use web beacons or analytics tools (including Google Analytics) to collect data
              on app and website usage.
            </p>

            <h3>Your Choices</h3>
            <p>
              You can manage cookies through your browser settings, but some features of the
              Website or app may be limited if cookies are disabled.
            </p>

            <h2>GDPR (EU Users)</h2>
            <p>If you are in the European Union, you have the following rights:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of personal data (&ldquo;right to be forgotten&rdquo;)</li>
              <li>Restrict or object to processing</li>
              <li>Data portability</li>
              <li>Withdraw consent for marketing communications</li>
            </ul>
            <p>
              To exercise these rights, contact us at{' '}
              <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>.
            </p>

            <h2>CCPA (California Residents)</h2>
            <p>California residents have the following rights:</p>
            <ul>
              <li>Request disclosure of personal information collected</li>
              <li>Request deletion of personal information, subject to exceptions</li>
              <li>Opt out of the sale of personal information (we do not sell personal data)</li>
              <li>Non-discrimination for exercising CCPA rights</li>
            </ul>
            <p>
              Requests can be submitted to{' '}
              <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>.
              Verification may be required.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement reasonable technical, administrative, and physical safeguards to protect
              your information. No system is completely secure, so we cannot guarantee absolute
              security of data transmitted via the internet or stored on our systems.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain personal information only as long as necessary to provide services, comply
              with legal obligations, resolve disputes, and enforce agreements. Data may be
              anonymized or deleted once no longer needed.
            </p>

            <h2>Links to Other Websites</h2>
            <p>
              Our Website and mobile app may contain links to third-party sites. We are not
              responsible for the privacy practices or content of those sites.
            </p>

            <h2>Contact Us</h2>
            <p>For questions, concerns, or to exercise your privacy rights, contact:</p>
            <p>
              <strong>Autophagy FastTrack</strong>
              <br />
              Phone: +1 424 321 664
              <br />
              Address: Niagara Falls, New York, United States 14301
              <br />
              Email:{' '}
              <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>
            </p>

            <h2>Social Media</h2>
            <p>
              We will respond to all inquiries and complaints within a reasonable timeframe.
            </p>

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
