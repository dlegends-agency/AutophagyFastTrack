// Data disclosure for the Autophagy FastTrack app and this website.
// Source of truth: the app's package.json / app.config.js and the shared backend
// (AutophagyApp origin/main, checked 2026-12-22). Update this list when an SDK changes.
export default function AppDataDisclosure() {
  return (
    <>
            <h2>Services That Receive Your Data</h2>
            <p>
              To run Autophagy FastTrack we use the following services. Each receives only what is
              listed, for the reason given.
            </p>
            <ul>
              <li>
                <strong>Our own server and database</strong> &mdash; everything you enter in the app (your name and email, profile, fasting schedules and history, weight and height, water intake, goals and reminders, and any photos you upload, such as a profile photo) is stored on our backend, hosted on Render (render.com), so the app works across devices.
              </li>
              <li>
                <strong>Google Sign-In and Sign in with Apple</strong> &mdash; only if you choose them: Google or Apple confirm who you are and share your name and email address (or an Apple relay address), which the app passes to our server to sign you in.
              </li>
              <li>
                <strong>Google Firebase Cloud Messaging</strong> &mdash; a push token and app-instance identifier for your device, to deliver the reminders and notifications you turn on.
              </li>
              <li>
                <strong>Google (Gmail API)</strong> &mdash; your email address and the message, to send you verification codes and password-reset emails.
              </li>
              <li>
                <strong>RevenueCat</strong> &mdash; an app user ID and your subscription and purchase status from the App Store or Google Play, to unlock premium features. Payments are handled by Apple or Google; we never see your card details.
              </li>
              <li>
                <strong>Google Gemini</strong> &mdash; the data listed under &ldquo;AI features&rdquo; below, to generate AI insights and tips and the replies from Sarah, the AI coach.
              </li>
              <li>
                <strong>Meta (Conversions API, from our server)</strong> &mdash; when you view the subscription screen, start a checkout or buy a subscription: a scrambled (SHA-256 hashed) copy of your email address, your IP address, your device&rsquo;s browser/user-agent string and the purchase value and product, to measure our advertising.
              </li>
              <li>
                <strong>Meta (Facebook) SDK in the app</strong> &mdash; app events such as installs, app opens and purchases, logged automatically, together with your device&rsquo;s advertising identifier, to measure our advertising. On iOS the app asks your permission (App Tracking Transparency) before it can access the advertising identifier.
              </li>
              <li>
                <strong>Google AdMob</strong> &mdash; in app versions that show ads: your device&rsquo;s advertising identifier, device information and ad interactions, to show those ads. On iOS the app asks your permission (App Tracking Transparency) before the advertising identifier can be used.
              </li>
              <li>
                <strong>Your calendar</strong> &mdash; only if you choose to add fasts to it; the events are written to the calendar on your device.
              </li>
            </ul>

            <h2>AI Features (Google Gemini)</h2>
            <p>
              Our AI features are powered by Google Gemini (the Gemini 2.5 Flash model, through
              Google&rsquo;s Gemini API). When you use them, our server sends the following data to
              Google to generate the answer:
            </p>
            <ul>
              <li>
                <strong>AI fasting insights:</strong> your fasting schedules and fasting history.
              </li>
              <li>
                <strong>AI tips in the fasting calculator:</strong> the details you enter: fasting
                hours, weight, height, age, gender, activity level and fasting experience.
              </li>
              <li>
                <strong>Sarah, the AI fasting coach (premium):</strong> your first name, your goal, your
                fasting and weight data, and the messages you write in the chat.
              </li>
            </ul>
            <p>
              Please don&rsquo;t include anything in these features that you don&rsquo;t want
              processed this way.
            </p>

            <h2>Website Cookies and Trackers</h2>
            <p>
              This website uses two trackers, and only after you click <strong>Accept</strong> in the
              cookie banner. If you click Reject, or don&rsquo;t choose, neither of them loads and no
              tracking cookies are set.
            </p>
            <ul>
              <li>
                <strong>Google Analytics 4</strong> (Google) &mdash; the pages you visit, your browser
                and device type, and approximate location from your IP address, to understand how the
                site is used. Sets the <code>_ga</code> cookies.
              </li>
              <li>
                <strong>Meta Pixel</strong> (Meta Platforms) &mdash; page views, browser information
                and your IP address, to measure our ads on Facebook and Instagram. Sets the{' '}
                <code>_fbp</code> cookie.
              </li>
            </ul>
            <p>
              You can change your choice at any time with <strong>Cookie settings</strong> in the
              footer. We remember your choice in your browser&rsquo;s local storage.
            </p>

            <h2>How Long We Keep Your Data</h2>
            <p>
              We keep your account data for as long as your account is active. When you delete your
              account, your personal data is deleted or anonymised. Apple, Google and RevenueCat keep
              their own purchase records under their own policies.
            </p>

            <h2>Deleting Your Account</h2>
            <p>
              In the app, open <strong>Account</strong> and tap <strong>Delete Account</strong>. This
              erases your personal data from our systems and keeps only anonymised statistics that
              can&rsquo;t be linked back to you. Uninstalling the app does not delete your account,
              and subscriptions are cancelled in your App Store or Google Play settings.
            </p>
            <p>
              When you delete your account you can choose to stay on our optional &ldquo;keep me
              posted&rdquo; mailing list (the box is unticked unless you tick it). If you opt in, we
              keep only your first name and email address for that purpose, and every email has an
              unsubscribe link.
            </p>
            <p>
              For any other privacy question or request, email{' '}
              <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>.
            </p>
    </>
  )
}
