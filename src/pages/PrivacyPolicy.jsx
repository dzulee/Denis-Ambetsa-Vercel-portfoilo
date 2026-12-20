import '../css/privacy-policy.css';
import { Logo } from '../components/Logo';

const siteUrl = 'https://ambetsatech.vercel.app/';

export default function PrivacyPolicy() {
  return (
    <main className="legal-document container">
      <header className="legal-document-header">
        <Logo className="logo--legal" />
        <p className="legal-document-eyebrow">AmbetsaTech</p>
        <h1>Privacy Policy</h1>
        <p><strong>Effective Date:</strong> December 20, 2026</p>
        <p><strong>Website:</strong> <a href={siteUrl}>{siteUrl}</a></p>
        <p><strong>Owner / Operator:</strong> Denis Julius Ambetsa (AmbetsaTech)</p>
        <p>
          At AmbetsaTech, protecting the privacy of our visitors is a top priority.
          This Privacy Policy explains the information we collect, how we use it,
          and your rights regarding your personal data.
        </p>
      </header>

      <section>
        <h2>1. Information We Collect</h2>
        <p>We may collect information from you in the following ways:</p>
        <ul>
          <li>
            <strong>Information you provide directly:</strong> When you submit a
            message through our contact form, request a quotation, or verify an
            email address using a one-time password (OTP), we may collect your
            name, email address, phone number, and project details you choose to
            share.
          </li>
          <li>
            <strong>Automated log data:</strong> Our hosting provider (Vercel)
            and analytics tools may collect technical information such as your
            IP address, browser type, Internet Service Provider (ISP), date and
            time stamps, referring and exit pages, and click counts. This
            information may be personal data depending on the circumstances. It
            is used to analyze trends, administer the site, and improve
            performance.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Operate, maintain, and improve our website and services.</li>
          <li>Respond to inquiries, service requests, and project quotations.</li>
          <li>Send verification codes (OTP) or confirmations for contact form use.</li>
          <li>Prevent spam, fraud, and security abuse.</li>
          <li>
            Deliver relevant advertising and measure ad performance through
            third-party partners such as Google AdSense.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Cookies and Web Beacons</h2>
        <p>
          AmbetsaTech and third-party services may use cookies, small text files
          stored on your device, to remember preferences, understand which pages
          are accessed, and customize content or advertising. You can manage or
          disable cookies through your browser settings. Disabling cookies may
          affect some site or advertising features.
        </p>
      </section>

      <section>
        <h2>4. Google AdSense and Third-Party Advertising Cookies</h2>
        <p>
          AmbetsaTech uses Google AdSense, an advertising service provided by
          Google LLC, to display ads on our site. Third-party vendors,
          including Google, may use cookies to serve ads based on a user&apos;s
          prior visits to this website or other websites. Google&apos;s
          advertising cookies, including the DoubleClick cookie (also known as
          the DART cookie), may enable Google and its partners to serve ads
          based on visits to this site and/or other sites on the Internet.
        </p>
        <p>You can opt out of personalized advertising through:</p>
        <ul>
          <li>
            <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">
              Google Ads Settings
            </a>
          </li>
          <li>
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">
              aboutads.info choices
            </a>
          </li>
          <li>
            <a href="https://www.youronlinechoices.com/" target="_blank" rel="noreferrer">
              Your Online Choices
            </a>{' '}
            for visitors in Europe
          </li>
        </ul>
        <p>
          Third-party ad servers or networks may use technologies such as
          cookies, JavaScript, or web beacons in advertisements and links
          displayed on AmbetsaTech. These technologies may automatically
          receive your IP address and may be used to measure advertising
          effectiveness or personalize ads. AmbetsaTech does not control
          cookies used by third-party advertisers.
        </p>
      </section>

      <section>
        <h2>5. Third-Party Services and Links</h2>
        <p>
          Our website may use third-party tools and services, such as Vercel
          (hosting) and email delivery services for contact form messages. It
          may also link to platforms such as GitHub, LinkedIn, or client
          portfolios. Each third-party service operates under its own privacy
          policy; we encourage you to review those policies when you use their
          services.
        </p>
      </section>

      <section>
        <h2>6. Data Protection Rights</h2>
        <p>
          Depending on your location and the laws that apply, including
          Kenya&apos;s Data Protection Act (2019), the EU General Data
          Protection Regulation (GDPR), and the California Consumer Privacy
          Act (CCPA), you may have the right to:
        </p>
        <ul>
          <li><strong>Access:</strong> Request a copy of personal data we hold about you.</li>
          <li><strong>Rectification:</strong> Request correction of inaccurate or incomplete data.</li>
          <li><strong>Erasure:</strong> Request deletion, subject to legal or operational obligations.</li>
          <li>
            <strong>Withdraw consent or object:</strong> Object to processing or
            withdraw consent where applicable.
          </li>
        </ul>
        <p>To exercise these rights, contact us using the details below.</p>
      </section>

      <section>
        <h2>7. Children&apos;s Information</h2>
        <p>
          AmbetsaTech does not knowingly collect personally identifiable
          information from children under the age of 13. If you believe a
          child has provided personal information on our website, contact us
          and we will take steps to remove it from our records.
        </p>
      </section>

      <section>
        <h2>8. Changes to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy to reflect changes in our
          practices, legal requirements, or third-party services. Updates will
          be posted on this page with a revised effective date.
        </p>
      </section>

      <section>
        <h2>9. Contact Us</h2>
        <p>If you have questions or suggestions about this Privacy Policy, contact:</p>
        <address>
          <strong>Denis Julius Ambetsa (AmbetsaTech)</strong><br />
          Utawala, Nairobi, Kenya<br />
          Email: <a href="mailto:dennisambetsa63@gmail.com">dennisambetsa63@gmail.com</a><br />
          Phone: <a href="tel:+254799964580">+254 799 964 580</a>
        </address>
      </section>
    </main>
  );
}
