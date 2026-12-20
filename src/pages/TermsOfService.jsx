import '../css/privacy-policy.css';
import { Logo } from '../components/Logo';

const siteUrl = 'https://ambetsatech.vercel.app/';

export default function TermsOfService() {
  return (
    <main className="legal-document container">
      <header className="legal-document-header">
        <Logo className="logo--legal" />
        <p className="legal-document-eyebrow">AmbetsaTech</p>
        <h1>Terms of Service</h1>
        <p><strong>Effective Date:</strong> December 20, 2026</p>
        <p><strong>Website:</strong> <a href={siteUrl}>{siteUrl}</a></p>
        <p><strong>Owner / Operator:</strong> Denis Julius Ambetsa (AmbetsaTech)</p>
        <p>
          Welcome to AmbetsaTech. By accessing or using this Site, you agree to
          be bound by these Terms of Service (&quot;Terms&quot;). If you do not
          agree with any part of these Terms, please do not use this Site.
        </p>
      </header>

      <section>
        <h2>1. Use of the Website</h2>
        <p>
          You agree to use this Site only for lawful purposes and in a manner
          that does not infringe the rights of others or restrict or inhibit
          anyone else&apos;s use and enjoyment of the Site. Prohibited behavior
          includes:
        </p>
        <ul>
          <li>
            Attempting to gain unauthorized access to the Site, its hosting
            infrastructure, contact forms, or backend systems.
          </li>
          <li>
            Submitting spam, malicious code, automated bot submissions, or
            false information through inquiry or quotation forms.
          </li>
          <li>
            Using automated tools such as scrapers, crawlers, or data-mining
            software to copy Site content without prior written permission.
            This restriction does not apply to standard search engine and
            advertising crawlers that access the Site in accordance with
            applicable standards.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Services and Project Agreements</h2>
        <p>
          Information published on AmbetsaTech about web development, data
          analysis, Power BI dashboards, AI integration, and IT support is
          provided for general informational purposes.
        </p>
        <ul>
          <li>
            <strong>No binding contract via inquiry:</strong> Submitting a
            contact form message or requesting a quotation does not establish
            a binding service agreement.
          </li>
          <li>
            <strong>Project terms:</strong> Client engagements, deliverables,
            timelines, pricing, and payment milestones are governed by a
            separate written agreement, quotation, or invoice issued by
            AmbetsaTech.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Intellectual Property Rights</h2>
        <p>
          Unless otherwise stated, AmbetsaTech and/or its licensors own the
          intellectual property rights in original Site content, including
          text, articles, graphics, logos, user interface designs, code
          snippets, and portfolio showcases.
        </p>
        <ul>
          <li>You may view, download, or print Site pages for personal, non-commercial use.</li>
          <li>
            You may not republish, sell, rent, sublicense, reproduce, or
            redistribute Site material without express written consent.
          </li>
          <li>
            Third-party brand names, logos, and frameworks referenced in
            portfolio items or articles remain the property of their respective
            owners.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Third-Party Advertisements and Links</h2>
        <p>
          This Site may display third-party advertisements served by partners
          such as Google AdSense and may link to external websites such as
          GitHub, LinkedIn, Vercel, or client project sites.
        </p>
        <ul>
          <li>
            <strong>No endorsement:</strong> AmbetsaTech does not endorse,
            guarantee, or assume responsibility for the accuracy, content,
            privacy policies, or practices of third-party websites or
            advertised products and services.
          </li>
          <li>
            <strong>Transactions with advertisers:</strong> Any interaction,
            correspondence, or transaction between you and an advertiser found
            on this Site is solely between you and that advertiser.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Disclaimer of Warranties</h2>
        <p>
          All content, tutorials, guides, and information on AmbetsaTech are
          provided on an &quot;as is&quot; and &quot;as available&quot; basis
          without warranties of any kind, express or implied. While we strive
          to keep information accurate and up to date, we do not warrant that:
        </p>
        <ul>
          <li>The Site will be uninterrupted, error-free, or free from harmful components.</li>
          <li>
            Technical guides, code examples, or informational content will
            achieve specific results in every environment.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, Denis Julius Ambetsa and
          AmbetsaTech shall not be liable for direct, indirect, incidental,
          consequential, or punitive damages arising from your access to, use
          of, or inability to use this Site, or reliance on Site content or
          third-party advertisements displayed on it.
        </p>
      </section>

      <section>
        <h2>7. Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless AmbetsaTech and its operator
          from claims, liabilities, damages, losses, or expenses arising from
          your violation of these Terms or misuse of the Site.
        </p>
      </section>

      <section>
        <h2>8. Governing Law</h2>
        <p>
          These Terms of Service are governed by and construed in accordance
          with the laws of the Republic of Kenya. Disputes relating to these
          Terms shall be subject to the jurisdiction of the courts of Kenya.
        </p>
      </section>

      <section>
        <h2>9. Changes to These Terms</h2>
        <p>
          We may modify or replace these Terms at any time. Updated versions
          will be posted on this page with a revised effective date. Your
          continued use of the Site after changes are posted constitutes
          acceptance of the updated Terms.
        </p>
      </section>

      <section>
        <h2>10. Contact Us</h2>
        <p>If you have questions about these Terms of Service, contact:</p>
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
