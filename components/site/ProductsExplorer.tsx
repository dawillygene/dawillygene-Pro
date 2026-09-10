'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ProductRecord } from '@/lib/siteContent';

interface ProductsExplorerProps {
  products: ProductRecord[];
}

type ViewMode = 'grid' | 'list';

const sorters = {
  featured: (a: ProductRecord, b: ProductRecord) => Number(b.featured) - Number(a.featured) || b.year - a.year,
  newest: (a: ProductRecord, b: ProductRecord) => b.year - a.year,
  name: (a: ProductRecord, b: ProductRecord) => a.name.localeCompare(b.name),
  links: (a: ProductRecord, b: ProductRecord) => b.links.length - a.links.length || b.year - a.year,
};

function getLinkKind(label: string, href: string) {
  const normalized = `${label} ${href}`.toLowerCase();

  if (normalized.includes('play.google.com')) return 'Play Store';
  if (normalized.includes('apps.apple.com')) return 'App Store';
  if (normalized.includes('.apk') || normalized.includes('download')) return 'Download';
  if (normalized.includes('github.com')) return 'Source';
  if (normalized.includes('legal') || normalized.includes('privacy') || normalized.includes('terms')) return 'Legal';
  if (normalized.includes('packagist.org')) return 'Package';

  return label;
}

function isInternalLink(href: string) {
  return href.startsWith('/');
}

export default function ProductsExplorer({ products }: ProductsExplorerProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [platform, setPlatform] = useState('All');
  const [sortBy, setSortBy] = useState<keyof typeof sorters>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filters = useMemo(
    () => ({
      categories: ['All', ...new Set(products.map((product) => product.category))],
      statuses: ['All', ...new Set(products.map((product) => product.status))],
      platforms: ['All', ...new Set(products.flatMap((product) => product.platforms))],
    }),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return [...products]
      .filter((product) => {
        if (normalizedQuery.length === 0) return true;

        const searchableText = [
          product.name,
          product.type,
          product.shortSummary,
          product.category,
          product.industryDomain,
          product.status,
          product.year.toString(),
          ...product.platforms,
          ...product.techStack,
          ...product.links.flatMap((link) => [link.label, link.href]),
        ]
          .join(' ')
          .toLowerCase();

        return searchableText.includes(normalizedQuery);
      })
      .filter((product) => (category === 'All' ? true : product.category === category))
      .filter((product) => (status === 'All' ? true : product.status === status))
      .filter((product) => (platform === 'All' ? true : product.platforms.includes(platform)))
      .sort(sorters[sortBy]);
  }, [category, platform, products, query, sortBy, status]);

  return (
    <div id="product-catalog" className="container products-page-shell">
      <section className="glass-card products-filter-panel">
        <div className="products-filter-header">
          <div>
            <h3>Products</h3>
            <p>{filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'} shown</p>
          </div>

          <div className="products-view-toggle" aria-label="Product view mode">
            <button
              type="button"
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
            >
              Grid
            </button>
            <button
              type="button"
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
            >
              List
            </button>
          </div>
        </div>

        <div className="site-form-grid">
          <label className="field-label products-search-field">
            <span>Search</span>
            <input
              className="site-input"
              type="search"
              placeholder="Search by name, platform, technology, or link"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="field-label">
            <span>Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="site-select">
              {filters.categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">
            <span>Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="site-select">
              {filters.statuses.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">
            <span>Platform</span>
            <select value={platform} onChange={(event) => setPlatform(event.target.value)} className="site-select">
              {filters.platforms.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">
            <span>Sort</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value as keyof typeof sorters)} className="site-select">
              <option value="featured">Featured first</option>
              <option value="newest">Newest</option>
              <option value="name">A-Z</option>
              <option value="links">Most links</option>
            </select>
          </label>
        </div>
      </section>

      {filteredProducts.length === 0 ? (
        <section className="section" style={{ paddingTop: '2rem' }}>
          <div className="glass-card product-card">
            <h3 style={{ marginBottom: '0.5rem' }}>No products match the current filters</h3>
            <p>Try a broader search, category, status, or platform selection.</p>
          </div>
        </section>
      ) : (
        <section className={viewMode === 'grid' ? 'products-catalog-grid' : 'products-catalog-list'}>
          {filteredProducts.map((product) => (
            <article key={product.slug} className="glass-card products-catalog-card">
              <div className="products-catalog-media">
                <Image src={product.image} alt={product.imageAlt} width={360} height={360} className="products-catalog-image" />
              </div>

              <div className="products-catalog-body">
                <div className="products-catalog-heading">
                  <div>
                    <div className="products-catalog-meta">
                      <span>{product.type}</span>
                      <span>{product.year}</span>
                    </div>
                    <h3>{product.name}</h3>
                  </div>
                  <span className="status-pill">{product.status}</span>
                </div>

                <p>{product.shortSummary}</p>

                <div className="products-platform-row">
                  {product.platforms.slice(0, 4).map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="products-link-row">
                  <Link href={`/products/${product.slug}`} className="btn-primary">
                    Read More
                  </Link>
                  {product.links.map((link) =>
                    isInternalLink(link.href) ? (
                      <Link key={link.href} href={link.href} className="btn-secondary">
                        {getLinkKind(link.label, link.href)}
                      </Link>
                    ) : (
                      <a key={link.href} href={link.href} className="btn-secondary" target="_blank" rel="noreferrer">
                        {getLinkKind(link.label, link.href)}
                      </a>
                    ),
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
