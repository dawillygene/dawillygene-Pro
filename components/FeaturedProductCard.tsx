import Link from 'next/link';
import Image from 'next/image';
import type { ProductRecord } from '@/lib/siteContent';

interface FeaturedProductCardProps {
  product: ProductRecord;
  index: number;
}

const linkIcon = (label: string) => {
  if (label.startsWith('Google Play')) return 'fa-brands fa-google-play';
  if (label.startsWith('App Store')) return 'fa-brands fa-apple';
  if (label === 'Website') return 'fa-solid fa-globe';
  return 'fa-solid fa-arrow-up-right-from-square';
};

export default function FeaturedProductCard({ product, index }: FeaturedProductCardProps) {
  const reversed = index % 2 === 1;

  return (
    <article className={`glass-card fp-card ${reversed ? 'fp-card-reversed' : ''}`}>
      <div className="fp-body">
        <div className="card-meta-row" style={{ marginBottom: '1.25rem' }}>
          <span className="eyebrow">
            {String(index + 1).padStart(2, '0')} · {product.industryDomain}
          </span>
          <span
            className="status-pill"
            style={
              product.status === 'Production'
                ? { background: 'var(--success-light)', color: 'var(--success)' }
                : undefined
            }
          >
            {product.status === 'Production' && <span className="live-dot" />}
            {product.status === 'Production' ? 'Live' : product.status}
          </span>
        </div>

        <h3 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 1.9rem)', letterSpacing: '-0.03em', marginBottom: '0.35rem' }}>
          {product.name}
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-quaternary)', marginBottom: '1rem' }}>{product.type}</p>
        <p style={{ marginBottom: '1.5rem' }}>{product.shortSummary}</p>

        <dl className="fp-facts">
          <div>
            <dt>Problem</dt>
            <dd>{product.problemSolved}</dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>{product.businessValue}</dd>
          </div>
        </dl>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
          {product.platforms.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>

        <div className="fp-actions">
          <Link href={`/products/${product.slug}`} className="btn-primary">
            Read case study
            <span aria-hidden="true">→</span>
          </Link>
          {product.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary btn-sm"
              aria-label={`${product.name} on ${link.label}`}
            >
              <i className={linkIcon(link.label)} aria-hidden="true" style={{ fontSize: '0.8rem' }} />
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="fp-media">
        <div className="grid-backdrop" aria-hidden="true" style={{ maskImage: 'none', WebkitMaskImage: 'none' }} />
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={680}
          height={820}
          sizes="(max-width: 768px) 80vw, 360px"
          priority={index === 0}
          className="fp-image"
        />
      </div>
    </article>
  );
}
