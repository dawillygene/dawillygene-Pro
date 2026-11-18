import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageShell from '@/components/site/PageShell';
import { companyProfile } from '@/lib/siteContent';

const pageUrl = 'https://dawillygene.com/gentlestep/legal';
const supportEmail = companyProfile.email;
const developerName = 'GeneLabs Software Tz';
const jurisdiction = 'Tanzania';
const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.dawillygene.gentlestep';
const webAppUrl = 'https://walletapi.dawillygene.com/';

export const metadata: Metadata = {
  title: 'Gentlestep Legal, Privacy, and Support',
  description:
    'Gentlestep public product, privacy, terms, account deletion, support, and Google Play compliance information.',
  alternates: { canonical: pageUrl },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Gentlestep Legal, Privacy, and Support',
    description:
      'Public legal and compliance information for Gentlestep, a personal finance tracking app by GeneLabs Software Tz.',
  },
};

const quickLinks = [
  { href: '#product', label: 'Product' },
  { href: '#privacy', label: 'Privacy' },
  { href: '#terms', label: 'Terms' },
  { href: '#deletion', label: 'Deletion' },
  { href: '#support', label: 'Support' },
];

const productFeatures = [
  'Track income and expenses',
  'Manage budgets and spending categories',
  'Track savings goals',
  'Record debts and loans manually',
  'Attach receipt photos when enabled',
  'Export personal data',
  'Delete account and data',
];

const privacySections = [
  {
    title: 'Account information',
    body: 'Gentlestep collects your name, email address, and a hashed password when you register. Passwords are never stored in plain text.',
  },
  {
    title: 'Financial records you enter',
    body: 'The app stores transactions, budgets, goals, debts, account balances, categories, notes, recurring rules, bills, and shared-expense records you create so the service can display and sync your information.',
  },
  {
    title: 'Receipts and split expenses',
    body: 'If you attach receipt photos, they are stored privately and served only to your authenticated account. If you create a split-expense group, Gentlestep stores the group name and member details needed to calculate who owes what.',
  },
  {
    title: 'Security and device data',
    body: 'Gentlestep may process IP address, device/browser information, login history, and optional crash reports to operate the service, protect accounts, and diagnose reliability issues.',
  },
  {
    title: 'No sale or advertising use',
    body: 'Gentlestep does not sell personal data and does not use your financial records for advertising.',
  },
];

const termSections = [
  {
    title: 'What Gentlestep is',
    body: 'Gentlestep is a personal record-keeping tool for tracking income, expenses, budgets, savings goals, debts, and shared expenses. Gentlestep is not a bank, lender, payment processor, tax advisor, legal advisor, or financial advisor.',
  },
  {
    title: 'Your account',
    body: 'You must provide accurate registration information, keep your login credentials confidential, and be at least 18 years old to use Gentlestep.',
  },
  {
    title: 'Acceptable use',
    body: 'You may not use Gentlestep for unlawful activity, fraudulent records, unauthorized access, reverse engineering, automated API abuse, service disruption, or bypassing security controls.',
  },
  {
    title: 'Your content',
    body: 'You retain ownership of data you enter into Gentlestep. You grant us the limited right to store, process, and display that content as needed to provide the service.',
  },
  {
    title: 'Third-party providers',
    body: 'Gentlestep is not affiliated with or endorsed by M-Pesa, Tigo Pesa, Airtel Money, banks, Google, government bodies, or mobile money providers. Any parsed transaction must be reviewed and confirmed by you.',
  },
];

const complianceItems = [
  'The Google Play version of Gentlestep does not request SMS permissions.',
  'Manual SMS text paste, where supported, does not require SMS permission.',
  'Sensitive data is used only for app functionality expected by the user.',
  'Private account data is accessed through authenticated HTTPS API requests.',
  'Feature claims must match the released app and Play Console declarations.',
];

export default function GentlestepLegalPage() {
  return (
    <PageShell>
      <section className="section page-hero">
        <div className="container page-hero-grid">
          <div>
            <div className="section-badge">Gentlestep public legal page</div>
            <h1 style={{ maxWidth: 820 }}>Gentlestep Privacy, Terms, Account Deletion, and Support</h1>
            <p className="page-hero-copy">
              Gentlestep is a personal finance tracking app for recording income, expenses, budgets,
              savings goals, debts, and shared expenses. This page is public so users and app-store
              reviewers can understand the product, data practices, legal terms, deletion process,
              and support contact before using the app.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
              {quickLinks.map((item) => (
                <a key={item.href} href={item.href} className="btn-secondary">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <aside className="page-hero-aside glass-card">
            <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem', textAlign: 'center' }}>
              <div
                style={{
                  width: 'min(220px, 70vw)',
                  aspectRatio: '1',
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: 24,
                  background: '#050505',
                  border: '1px solid rgba(255,255,255,0.08)',
                  overflow: 'hidden',
                }}
              >
                <Image
                  src="/wallettz-logo.png"
                  alt="Gentlestep app logo"
                  width={192}
                  height={192}
                  priority
                  style={{ width: '82%', height: '82%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Gentlestep</h2>
                <p>Personal finance tracking, not banking or payment processing.</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.45rem' }}>
                <span className="tag">Personal finance</span>
                <span className="tag">Privacy policy</span>
                <span className="tag">Terms</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
                <a href={playStoreUrl} target="_blank" rel="noreferrer" className="btn-primary btn-sm">
                  <i className="fa-brands fa-google-play" aria-hidden="true" /> Google Play
                </a>
                <a href={webAppUrl} target="_blank" rel="noreferrer" className="btn-secondary btn-sm">
                  <i className="fa-solid fa-globe" aria-hidden="true" /> Web app
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        <section id="product" className="feature-grid" style={{ marginBottom: '2rem' }}>
          <article className="glass-card product-card">
            <div className="section-badge">Product summary</div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>What Gentlestep does</h2>
            <p style={{ marginBottom: '1rem' }}>
              Gentlestep helps you record and understand your personal finances. You can track
              income, expenses, budgets, savings goals, debts, and shared expenses in one place.
              Entries are created manually by you or by user-confirmed import features.
            </p>
            <ul className="clean-list">
              {productFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>

          <article className="glass-card product-card">
            <div className="section-badge">Important limits</div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>What Gentlestep is not</h2>
            <ul className="clean-list">
              <li>Gentlestep is not a bank.</li>
              <li>Gentlestep is not a lender.</li>
              <li>Gentlestep is not a payment processor.</li>
              <li>Gentlestep does not move money, hold deposits, or initiate payments.</li>
              <li>Gentlestep does not provide banking, lending, tax, legal, or financial advice.</li>
            </ul>
          </article>
        </section>

        <section id="privacy" className="section" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
          <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            <div className="section-badge">Privacy Policy</div>
            <h2>How Gentlestep handles data</h2>
            <p style={{ marginLeft: 0 }}>
              Last updated: 27 July 2026. Gentlestep (formerly WalletTz) is developed and operated by {developerName}.
              For privacy questions, contact{' '}
              <a href={`mailto:${supportEmail}`} style={{ color: 'var(--accent-text)' }}>
                {supportEmail}
              </a>
              .
            </p>
          </div>
          <div className="advanced-grid">
            {privacySections.map((section) => (
              <article key={section.title} className="glass-card product-card">
                <h3 style={{ marginBottom: '0.65rem' }}>{section.title}</h3>
                <p>{section.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="terms" className="section" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
          <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            <div className="section-badge">Terms of Service</div>
            <h2>Terms for using Gentlestep</h2>
            <p style={{ marginLeft: 0 }}>
              Last updated: 27 July 2026. These terms are governed by the laws of {jurisdiction},
              without regard to conflict-of-law principles.
            </p>
          </div>
          <div className="advanced-grid">
            {termSections.map((section) => (
              <article key={section.title} className="glass-card product-card">
                <h3 style={{ marginBottom: '0.65rem' }}>{section.title}</h3>
                <p>{section.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="deletion" className="section" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
          <div className="glass-card final-cta-card" style={{ alignItems: 'flex-start' }}>
            <div style={{ maxWidth: 760 }}>
              <div className="section-badge">Account and data deletion</div>
              <h2 style={{ marginBottom: '0.75rem' }}>Delete your Gentlestep account</h2>
              <p style={{ marginBottom: '1rem' }}>
                You can delete your Gentlestep account from <strong>Profile -&gt; Delete Account</strong>.
                Deleting your account removes your account profile, transactions, budgets, goals,
                receipts, split expenses, sessions, and related records from active systems.
                Backups, logs, legal records, or security records may be retained temporarily where
                required for operational, legal, or security reasons.
              </p>
              <p>
                If you need help deleting your account or personal data, email{' '}
                <a href={`mailto:${supportEmail}`} style={{ color: 'var(--accent-text)' }}>
                  {supportEmail}
                </a>
                .
              </p>
            </div>
            <a href={`mailto:${supportEmail}?subject=Gentlestep account deletion request`} className="btn-primary">
              Request deletion help
            </a>
          </div>
        </section>

        <section id="support" className="feature-grid" style={{ marginBottom: '2rem' }}>
          <article className="glass-card product-card">
            <div className="section-badge">Google Play disclosure</div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Permissions and compliance notes</h2>
            <ul className="clean-list">
              {complianceItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="glass-card product-card">
            <div className="section-badge">Developer identity and support</div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Contact</h2>
            <div className="product-card-grid">
              <div>
                <strong>App</strong>
                <span>Gentlestep</span>
              </div>
              <div>
                <strong>Developer</strong>
                <span>{developerName}</span>
              </div>
              <div>
                <strong>Country</strong>
                <span>{jurisdiction}</span>
              </div>
              <div>
                <strong>Support email</strong>
                <a href={`mailto:${supportEmail}`} style={{ color: 'var(--accent-text)' }}>
                  {supportEmail}
                </a>
              </div>
            </div>
            <p>
              This page is based on the legal drafts (originally prepared under the Gentlestep name) and should be reviewed
              before final store submission if company, jurisdiction, app behavior, permissions, or
              third-party SDK usage changes.
            </p>
          </article>
        </section>

        <section className="glass-card product-card" aria-labelledby="full-drafts-heading">
          <div className="section-badge">Source legal drafts</div>
          <h2 id="full-drafts-heading" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
            Full policy and terms references
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            The public page is prepared from the app's legal source documents (originally published under the Gentlestep name):
          </p>
          <ul className="clean-list">
            <li>Google Play product webpage requirements reviewed on 10 September 2026.</li>
            <li>Terms of Service last updated on 27 July 2026.</li>
            <li>Privacy Policy last updated on 27 July 2026.</li>
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
            <Link href="/contact" className="btn-secondary">
              Contact developer
            </Link>
            <a href={`mailto:${supportEmail}?subject=Gentlestep legal question`} className="btn-primary">
              Email support
            </a>
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Gentlestep',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Android, Web',
            alternateName: 'WalletTz',
            url: webAppUrl,
            installUrl: playStoreUrl,
            description:
              'Gentlestep is a personal finance tracking app for recording income, expenses, budgets, savings goals, debts, and shared expenses.',
            image: 'https://dawillygene.com/wallettz-logo.png',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            publisher: {
              '@type': 'Organization',
              name: developerName,
              url: 'https://dawillygene.com',
              email: supportEmail,
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'TZ',
              },
            },
          }),
        }}
      />
    </PageShell>
  );
}
