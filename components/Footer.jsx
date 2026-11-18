import Link from 'next/link';
import { companyProfile, primaryNavigation, products } from '@/lib/siteContent';

const socialIcons = {
  GitHub: 'fa-brands fa-github',
  LinkedIn: 'fa-brands fa-linkedin-in',
  Instagram: 'fa-brands fa-instagram',
  TikTok: 'fa-brands fa-tiktok',
};

const footerProducts = ['soko-mtaani', 'gene-pharmacy-pos', 'leotap', 'gentlestep', 'zanema']
  .map((slug) => products.find((product) => product.slug === slug))
  .filter(Boolean);

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-shell">
      <div>
        <Link href="/" className="brand-lockup" style={{ marginBottom: '1.1rem' }}>
          <span className="brand-mark" aria-hidden="true">DG</span>
          <span className="brand-text">
            <span className="brand-wordmark">{companyProfile.brandName}</span>
            <span className="brand-subtitle">{companyProfile.studioName}</span>
          </span>
        </Link>
        <p style={{ maxWidth: 360, fontSize: '0.92rem', color: 'var(--text-tertiary)' }}>
          Secure, scalable product engineering for teams that care about business value, operational reliability, and long-term maintainability.
        </p>
        <div className="social-row">
          {companyProfile.socialLinks.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
              <i className={socialIcons[item.label] || 'fa-solid fa-link'} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div>
        <span className="footer-heading">Company</span>
        <div className="footer-link-list">
          {primaryNavigation
            .filter((item) => item.href !== '/')
            .map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
        </div>
      </div>

      <div>
        <span className="footer-heading">Products</span>
        <div className="footer-link-list">
          {footerProducts.map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}`}>
              {product.name}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <span className="footer-heading">Resources</span>
        <div className="footer-link-list">
          <Link href="/resume">Resume</Link>
          <Link href="/labs">Labs</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/testimonials">Testimonials</Link>
        </div>
      </div>

      <div>
        <span className="footer-heading">Contact</span>
        <div className="footer-link-list">
          <a href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a>
          <a href={`tel:${companyProfile.phone.replace(/\s+/g, '')}`}>{companyProfile.phone}</a>
          <span>{companyProfile.location}</span>
        </div>
      </div>
    </div>

    <div className="container footer-bottom">
      <p>
        © {new Date().getFullYear()} {companyProfile.brandName} · {companyProfile.studioName}. All rights reserved.
      </p>
      <p style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
        <span className="live-dot" />
        Available for new projects
      </p>
    </div>
  </footer>
);

export default Footer;
