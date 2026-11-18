import Link from 'next/link';
import Image from 'next/image';
import {
  architectureDocs,
  codeCredibility,
  companyProfile,
  contactFaqs,
  documentationAndHandover,
  domainsServed,
  executiveSummary,
  featuredTestimonials,
  founderNote,
  performanceAndScale,
  productStrategy,
  products,
  repositories,
  securityAndReliability,
  services,
  trustSignals,
  deliveryProcess,
} from '@/lib/siteContent';

import TechStackSelector from '@/components/TechStackSelector';
import ArchitectureVisualizer from '@/components/ArchitectureVisualizer';
import EngagementProcess from '@/components/EngagementProcess';
import FeaturedProductCard from '@/components/FeaturedProductCard';

const featuredSlugs = ['soko-mtaani', 'gene-pharmacy-pos', 'leotap'];
const featuredProducts = featuredSlugs
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is (typeof products)[number] => Boolean(product));

const heroProducts = ['soko-mtaani', 'gene-pharmacy-pos', 'leotap', 'gentlestep']
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is (typeof products)[number] => Boolean(product));

const principleIcons = ['fa-solid fa-diagram-project', 'fa-solid fa-shield-halved', 'fa-solid fa-chart-line'];
const serviceIcons = [
  'fa-solid fa-server',
  'fa-solid fa-sitemap',
  'fa-solid fa-table-columns',
  'fa-solid fa-briefcase',
  'fa-solid fa-lock',
  'fa-solid fa-chart-pie',
];

const standardsBlocks = [
  { title: 'Product strategy', items: productStrategy },
  { title: 'Domains served', items: domainsServed },
  { title: 'Delivery process', items: deliveryProcess, numbered: true },
  { title: 'Security & reliability', items: securityAndReliability },
  { title: 'Performance & scale', items: performanceAndScale },
  { title: 'Documentation & handover', items: documentationAndHandover },
];

const splitAuthor = (author: string) => {
  const [name, ...role] = author.split(' — ');
  return { name, role: role.join(' — ') };
};

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

export default function HomeExperience() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="home-hero">
        <div className="grid-backdrop" aria-hidden="true" />
        <div className="container home-hero-grid">
          <div>
            <div className="hero-status">
              <span className="live-dot" />
              Available for product engineering &amp; senior roles
            </div>
            <h1 style={{ maxWidth: 820 }}>
              Software engineer building <span className="text-gradient">secure, scalable products</span> for real business operations.
            </h1>
            <p className="page-hero-copy" style={{ maxWidth: 620, marginTop: '1.5rem' }}>
              {companyProfile.subheadline}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '2rem' }}>
              <Link href={companyProfile.primaryCta.href} className="btn-primary">
                Explore products
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="btn-secondary">
                Start a project
              </Link>
            </div>

            <div className="trust-grid" style={{ marginTop: '3rem' }}>
              {trustSignals.map((item) => (
                <div key={item.label} className="trust-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card hero-preview">
            <div className="preview-header">
              <span className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="eyebrow">Shipped &amp; live</span>
            </div>
            <div className="preview-stack">
              {heroProducts.map((product) => (
                <Link key={product.slug} href={`/products/${product.slug}`} className="hero-product-row">
                  <Image src={product.image} alt="" width={88} height={88} />
                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.industryDomain}</small>
                  </span>
                  <span className="status-pill" style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
                    <span className="live-dot" />
                    Live
                  </span>
                </Link>
              ))}
            </div>
            <div style={{ padding: '1rem 1.1rem', borderTop: '1px solid var(--border-primary)', background: 'var(--bg-secondary)' }}>
              <Link href="/products" className="btn-ghost" style={{ fontSize: '0.86rem' }}>
                View full product catalog <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="section divider-top">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">How I approach work</div>
            <h2>Engineering for operations, not just screens.</h2>
            <p>Every engagement is shaped around the workflows, permissions, and decisions the software has to support after launch.</p>
          </div>

          <div className="feature-grid">
            {executiveSummary.map((item, idx) => (
              <article key={item.title} className="glass-card product-card">
                <span className="card-icon">
                  <i className={principleIcons[idx % principleIcons.length]} aria-hidden="true" />
                </span>
                <h3 style={{ marginBottom: '0.6rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-tertiary)' }}>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured products ── */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-secondary)', borderBottom: '1px solid var(--border-secondary)' }}>
        <div className="container">
          <div className="split-header">
            <div className="section-header">
              <div className="section-badge">Selected work</div>
              <h2>Products in production across commerce, healthcare, and mobility.</h2>
              <p>Live platforms used by real customers — on the web, Google Play, and the App Store.</p>
            </div>
            <Link href="/products" className="btn-secondary">
              All products <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {featuredProducts.map((product, idx) => (
              <FeaturedProductCard key={product.slug} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="section">
        <div className="container">
          <div className="split-header">
            <div className="section-header">
              <div className="section-badge">Capabilities</div>
              <h2>Engineering capabilities for operational software.</h2>
              <p>From API contracts to admin dashboards — the building blocks of systems teams rely on every day.</p>
            </div>
            <Link href="/services" className="btn-secondary">
              View services <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="feature-grid">
            {services.slice(0, 6).map((service, idx) => (
              <article key={service.title} className="glass-card product-card">
                <span className="card-icon">
                  <i className={serviceIcons[idx % serviceIcons.length]} aria-hidden="true" />
                </span>
                <h3 style={{ marginBottom: '0.6rem' }}>{service.title}</h3>
                <p style={{ marginBottom: '1.25rem', fontSize: '0.94rem', color: 'var(--text-tertiary)' }}>{service.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                  {service.capabilities.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <TechStackSelector />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ArchitectureVisualizer />
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-secondary)', borderBottom: '1px solid var(--border-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Engagement process</div>
            <h2>A structured path from first call to production.</h2>
            <p>Scoping, build, private staging, and verified deployment — every phase has clear deliverables.</p>
          </div>
          <EngagementProcess />
        </div>
      </section>

      {/* ── Standards ── */}
      <section className="section">
        <div className="container">
          <div className="split-header">
            <div className="section-header">
              <div className="section-badge">Engineering standards</div>
              <h2>Strategy, security, scale, and handover — built in from day one.</h2>
            </div>
            <Link href="/standards" className="btn-secondary">
              Read the standards <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="bento-list">
            {standardsBlocks.map((block) => (
              <article key={block.title}>
                <h3>{block.title}</h3>
                {block.numbered ? (
                  <ol className="clean-list numbered">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <ul className="clean-list">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founder note ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="glass-card founder-card">
            <div>
              <div className="section-badge">Founder note</div>
              <h2 style={{ marginBottom: '1rem' }}>{founderNote.heading}</h2>
              <p style={{ maxWidth: 640, fontSize: '1.02rem' }}>{founderNote.body}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1.75rem' }}>
                <span className="brand-mark" aria-hidden="true">DG</span>
                <span>
                  <strong style={{ display: 'block', fontSize: '0.92rem' }}>Elia William Mariki</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)' }}>Founder, {companyProfile.studioName}</span>
                </span>
              </div>
            </div>
            <ul className="clean-list" style={{ gap: '0.75rem' }}>
              {founderNote.focusAreas.map((item) => (
                <li
                  key={item}
                  style={{
                    padding: '1rem 1.1rem 1rem 2.4rem',
                    border: '1px solid var(--border-primary)',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--bg-secondary)',
                  }}
                >
                  <span style={{ position: 'absolute', left: '1.1rem', top: '1.05rem', color: 'var(--accent-text)' }}>
                    <i className="fa-solid fa-check" aria-hidden="true" style={{ fontSize: '0.8rem' }} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-secondary)', borderBottom: '1px solid var(--border-secondary)' }}>
        <div className="container">
          <div className="split-header">
            <div className="section-header">
              <div className="section-badge">Testimonials</div>
              <h2>Trusted by founders, operators, and educators.</h2>
            </div>
            <Link href="/testimonials" className="btn-secondary">
              More testimonials <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="feature-grid">
            {featuredTestimonials.map((testimonial) => {
              const { name, role } = splitAuthor(testimonial.author);
              return (
                <figure key={testimonial.author} className="glass-card testimonial-card">
                  <i className="fa-solid fa-quote-left" aria-hidden="true" style={{ color: 'var(--accent)', fontSize: '1.1rem' }} />
                  <blockquote>{testimonial.quote}</blockquote>
                  <figcaption>
                    <span className="testimonial-avatar" aria-hidden="true">
                      {initials(name)}
                    </span>
                    <span>
                      <strong>{name}</strong>
                      <span>{role}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Code credibility ── */}
      <section className="section">
        <div className="container">
          <div className="split-header">
            <div className="section-header">
              <div className="section-badge">Open source &amp; code</div>
              <h2>Repositories, patterns, and architecture notes.</h2>
              <p>{codeCredibility.intro}</p>
            </div>
            <a href="https://github.com/dawillygene" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fa-brands fa-github" aria-hidden="true" /> GitHub profile
            </a>
          </div>
          <div className="feature-grid" style={{ marginBottom: '1rem' }}>
            {repositories.slice(0, 3).map((repository) => (
              <a key={repository.name} href={repository.href} className="glass-card product-card" target="_blank" rel="noreferrer">
                <div className="card-meta-row">
                  <span className="eyebrow">{repository.category}</span>
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" style={{ color: 'var(--text-quaternary)', fontSize: '0.75rem' }} />
                </div>
                <h3 style={{ marginBottom: '0.6rem', fontFamily: 'var(--font-mono)', fontSize: '1rem', letterSpacing: '-0.01em' }}>
                  {repository.name}
                </h3>
                <p style={{ marginBottom: '1.25rem', fontSize: '0.92rem', color: 'var(--text-tertiary)' }}>{repository.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                  {repository.stack.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
          <div className="feature-grid">
            <article className="glass-card product-card">
              <h3 style={{ marginBottom: '0.9rem' }}>Quality rules</h3>
              <ul className="clean-list">
                {codeCredibility.qualityRules.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="glass-card product-card">
              <h3 style={{ marginBottom: '0.9rem' }}>Architecture docs</h3>
              <ul className="clean-list" style={{ marginBottom: '1.25rem' }}>
                {architectureDocs.slice(0, 3).map((item) => (
                  <li key={item.title}>{item.title}</li>
                ))}
              </ul>
              <Link href="/docs" className="btn-ghost" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Open docs library <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </article>
            <article className="glass-card product-card">
              <h3 style={{ marginBottom: '0.9rem' }}>Labs &amp; R&amp;D</h3>
              <p style={{ marginBottom: '1.25rem', fontSize: '0.94rem', color: 'var(--text-tertiary)' }}>
                Reusable patterns, blueprints, and engineering experiments kept separate from client case studies.
              </p>
              <Link href="/labs" className="btn-ghost" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                Explore labs <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container faq-layout">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-badge">FAQ</div>
            <h2>Before you reach out.</h2>
            <p>Common questions about engagements, scope, and how projects get started.</p>
          </div>
          <div className="faq-list">
            {contactFaqs.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="section final-cta-section">
        <div className="container">
          <div className="glass-card final-cta-card">
            <div style={{ position: 'relative' }}>
              <div className="section-badge">Let&apos;s build</div>
              <h2 style={{ marginBottom: '0.75rem', maxWidth: 640 }}>Need a product engineer who thinks in systems?</h2>
              <p style={{ maxWidth: 560 }}>
                Hiring, client projects, product demos, or technical collaboration. Share the workflow you want to improve and we can scope the next step together.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', position: 'relative' }}>
              <Link href="/contact" className="btn-primary">
                Start a conversation <span aria-hidden="true">→</span>
              </Link>
              <Link href="/resume" className="btn-secondary">
                View resume
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
