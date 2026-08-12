import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { pageMeta } from '../data/pageMeta'
import { termsSchema } from '../data/schema'
import './LegalPage.css'

export default function TermsConditionsPage() {
  return (
    <>
      <PageMeta {...pageMeta.terms} />
      <JsonLd data={termsSchema()} />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Terms &amp; Conditions</h1>
            <p className="legal-updated">Updated: September 25, 2025</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              These Terms and Conditions set out the legal framework for using the Autophagy
              Fasting Tracker App and the services we provide. Please read them carefully.
            </p>
            <p>
              We, Autophagy Fasting Tracker, aim to support people worldwide in practicing fasting
              in a structured, safe, and effective way. Our products and services create the
              foundation for tracking progress, learning about autophagy, and building healthier
              lifestyle habits.
            </p>
            <p>
              Autophagy Fasting Tracker is a service that makes use of fasting tracking methods
              and wellness tools. The Services are not medical or healthcare services, and no
              physician-patient relationship exists.
            </p>
            <p>
              The Services are intended for use only by individuals who are healthy enough to make
              changes to their diet and lifestyle. They are not intended for minors or for
              individuals with health conditions that make such changes unsafe or inappropriate.
            </p>

            <h2>Scope of Application</h2>

            <h3>Parties to the Contract and Subject Matter</h3>
            <p>
              These Terms form the basis of the user contract between you and us, Autophagy
              Fasting Tracker (operated under Autophagy Tools). The contract covers the use, either
              free or paid, of services we provide via our website and mobile applications
              (together &ldquo;Services&rdquo;).
            </p>

            <h3>Eligibility</h3>
            <p>
              To create a user account and use our Services, you must be at least 18 years old and
              legally capable of entering into binding contracts. The Services are intended
              exclusively for individual consumers. Use for commercial purposes is prohibited.
            </p>

            <h3>Additional Terms</h3>
            <p>
              We may provide additional terms for specific services. If so, you will be informed
              prior to using them.
            </p>

            <h2>Services and Prices</h2>

            <h3>Free and Paid Services</h3>
            <p>
              The scope of services available depends on whether you use the free version or
              subscribe to premium services. Free use grants access to basic tracking and
              informational features. Additional content, such as personalized fasting plans or
              advanced analytics, may require a one-time payment or subscription.
            </p>

            <h3>Prices</h3>
            <p>
              Current pricing and subscription models are published on our website and in the App
              Stores. All prices include applicable taxes.
            </p>

            <h2>Your Health</h2>

            <h3>Health Requirements</h3>
            <p>
              Use of our Services is at your own risk. You must be in good general health to use
              them. If you have pre-existing conditions such as cardiovascular disease, diabetes,
              respiratory issues, neuromuscular disorders, or if you are pregnant or
              breastfeeding, you should consult a doctor before using our Services.
            </p>

            <h3>No Medical Advice</h3>
            <p>
              Our Services are not medical advice and are not a substitute for a medical diagnosis
              or treatment.
            </p>

            <h3>Nutrition and Training</h3>
            <p>
              Information in the app is based on current wellness and nutrition research but may
              not reflect the latest medical findings. We do not guarantee results.
            </p>

            <h2>User Account</h2>

            <h3>Registration</h3>
            <p>
              You must register to use our Services. Registration may occur via our website or
              mobile apps. You will be required to accept these Terms and our Privacy Policy.
              Accounts may also be created through third-party logins such as Facebook or Google.
            </p>

            <h2>Formation of Contract</h2>

            <h3>Website Registration</h3>
            <p>A user contract is formed once the registration process is complete on our website.</p>

            <h3>Mobile App Registration</h3>
            <p>
              When registering via mobile apps, contracts are subject to the terms of the app
              store provider (such as Apple or Google).
            </p>

            <h3>Paid Services</h3>
            <p>
              When purchasing subscriptions or one-off features, the contract is formed upon
              confirmation of purchase through our website or the app store provider.
            </p>

            <h3>Errors</h3>
            <p>
              If errors occur during the purchase process, you may correct them before confirming
              payment on the website. For app store purchases, follow their policies.
            </p>

            <h2>Duration</h2>

            <h3>User Account</h3>
            <p>The user contract continues until terminated by you or us.</p>

            <h3>Paid Services</h3>
            <p>
              Subscriptions renew automatically unless canceled. One-off services end automatically
              at the end of the term.
            </p>

            <h2>Payments</h2>

            <h3>Fees</h3>
            <p>
              Fees for subscriptions or one-off services are due at the time of purchase. Renewals
              are billed in advance.
            </p>

            <h3>Payment Default</h3>
            <p>We reserve the right to claim further damages if payments are late.</p>

            <h3>Taxes</h3>
            <p>
              You are responsible for any taxes, duties, or fees applicable in your jurisdiction.
            </p>

            <h2>Payment Methods</h2>
            <p>
              If you purchase via in-app stores, payments are processed by Apple App Store or
              Google Play. For website purchases, accepted payment methods are listed at checkout.
            </p>

            <h2>Withdrawal Rights</h2>

            <h3>Right to Withdraw</h3>
            <p>
              You have the right to withdraw from the contract within 14 days. Refunds for app store
              purchases must be requested directly from Apple or Google.
            </p>

            <h3>Consequences</h3>
            <p>
              If you withdraw, payments received will be refunded within 14 days using the original
              payment method, unless the service has already been fully provided.
            </p>

            <h3>Lapse of Right</h3>
            <p>
              Your right to withdraw lapses if services are fully provided or digital content
              delivery begins with your consent.
            </p>

            <h2>Defects</h2>
            <p>Statutory provisions apply to defective services.</p>

            <h2>Liability</h2>

            <h3>General</h3>
            <p>Follow all health and safety notices. Use of equipment is your responsibility.</p>

            <h3>Free Services</h3>
            <p>For free services, we are liable only for intentional or gross negligence.</p>

            <h3>Paid Services</h3>
            <p>
              For paid services, we are liable for intentional or gross negligence. For slight
              negligence, liability is limited to foreseeable damages.
            </p>

            <h3>Employees</h3>
            <p>Liability exclusions extend to our employees and agents.</p>

            <h2>Intellectual Property</h2>
            <p>
              We retain rights over all app content. You receive a limited, personal,
              non-commercial license. Distribution or public reproduction is prohibited.
            </p>

            <h2>User-Generated Content</h2>
            <p>
              You are responsible for any content you upload. Content that is unlawful, offensive,
              or infringes on rights of others is prohibited. We reserve the right to remove content
              and suspend accounts.
            </p>

            <h2>Termination</h2>

            <h3>Account</h3>
            <p>You may cancel your account at any time. Paid services will not be refunded.</p>

            <h3>Subscriptions</h3>
            <p>
              Subscriptions must be canceled via the app store or website, depending on where
              purchased.
            </p>

            <h3>For Cause</h3>
            <p>We may terminate your account immediately for violations of these Terms.</p>

            <h2>Data Protection</h2>
            <p>
              We process personal data according to our{' '}
              <Link to="/privacy-policy">Privacy Policy</Link>.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We may update these Terms with notice. Continued use after changes means acceptance.
            </p>

            <h2>Final Provisions</h2>

            <h3>Governing Law</h3>
            <p>These Terms are governed by the laws of New York, USA.</p>

            <h3>Jurisdiction</h3>
            <p>
              Exclusive jurisdiction lies with the courts in New York if you reside outside the EU.
            </p>

            <h3>Language</h3>
            <p>The contract language is English.</p>

            <h3>Severability</h3>
            <p>If any provision is invalid, the rest remains valid.</p>

            <h2>Supplier Information</h2>
            <p>
              <strong>Autophagy Tools / Autophagy Fasting Tracker</strong>
              <br />
              Niagara Falls, New York, United States 14301
              <br />
              Email:{' '}
              <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>
              <br />
              Phone: +1 (424) 321 664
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
