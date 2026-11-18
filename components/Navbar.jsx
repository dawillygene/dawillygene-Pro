'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeProvider';
import { companyProfile, primaryNavigation } from '@/lib/siteContent';

const navItems = primaryNavigation.filter((item) => item.href !== '/' && item.href !== '/contact');

const isActive = (pathname, href) => pathname === href || (href !== '/' && pathname?.startsWith(href));

const BrandLockup = () => (
  <>
    <span className="brand-mark" aria-hidden="true">DG</span>
    <span className="brand-text">
      <span className="brand-wordmark">{companyProfile.brandName}</span>
      <span className="brand-subtitle">{companyProfile.studioName}</span>
    </span>
  </>
);

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <nav aria-label="Main navigation" id="navbar" className={`site-nav ${scrolled || open ? 'scrolled' : ''}`}>
        <div className="container navbar-shell">
          <Link href="/" aria-label={`${companyProfile.brandName} home`} className="brand-lockup" onClick={() => setOpen(false)}>
            <BrandLockup />
          </Link>

          <div className="desktop-nav">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive(pathname, item.href) ? 'active' : ''}`}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="desktop-actions">
            <ThemeToggle />
            <Link href="/contact" className="btn-primary nav-cta">
              Let&apos;s talk
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mobile-actions">
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((current) => !current)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-overlay ${open ? 'visible' : ''}`} onClick={() => setOpen(false)} />

      <aside id="mobile-drawer" className={`mobile-drawer ${open ? 'open' : ''}`} aria-hidden={!open} inert={!open}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
          <Link href="/" className="brand-lockup" onClick={() => setOpen(false)}>
            <BrandLockup />
          </Link>
          <button type="button" aria-label="Close menu" className="menu-toggle is-open" onClick={() => setOpen(false)}>
            <span />
            <span />
            <span />
          </button>
        </div>

        <div className="eyebrow" style={{ padding: '0 0.9rem', marginBottom: '0.5rem' }}>Navigate</div>
        <div style={{ display: 'grid', gap: '0.15rem' }}>
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-nav-link ${isActive(pathname, item.href) ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <span aria-hidden="true" style={{ color: 'var(--text-quaternary)' }}>→</span>
            </Link>
          ))}
        </div>

        <div className="glass-card" style={{ padding: '1.25rem', marginTop: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
            <span className="live-dot" />
            <strong style={{ fontSize: '0.9rem' }}>Open to new work</strong>
          </div>
          <p style={{ fontSize: '0.86rem', marginBottom: '1rem', color: 'var(--text-tertiary)' }}>
            Product delivery, consulting, and senior engineering roles.
          </p>
          <Link href="/contact" className="btn-primary" style={{ width: '100%' }} onClick={() => setOpen(false)}>
            Start a conversation
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
