import type { NextConfig } from "next";

// Content Security Policy — allows only the external origins this site actually uses
// (Google Analytics/Tag Manager, Font Awesome CDN, Firebase). Inline scripts/styles are
// permitted because the app injects theme + analytics + JSON-LD inline; everything else
// is locked down. `frame-ancestors 'none'` prevents clickjacking.
const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com",
  "font-src 'self' data: https://cdnjs.cloudflare.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://*.googleapis.com https://*.google-analytics.com https://www.googletagmanager.com https://*.firebaseio.com https://*.firebasedatabase.app wss://*.firebaseio.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: cspHeader },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
];

const nextConfig: NextConfig = {
  images: {
    // Serve modern, smaller formats automatically (cuts image weight ~80%).
    formats: ['image/avif', 'image/webp'],
    // Allow our own trusted SVG diagrams/mockups through the optimizer, sandboxed.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Remote hosts allowed through the Image Optimization pipeline.
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
      { protocol: 'https', hostname: '**.firebasestorage.app' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/wallet-tz/legal', destination: '/gentlestep/legal', permanent: true },
      { source: '/wallet-tz', destination: '/gentlestep/legal', permanent: true },
      { source: '/products/wallet-tz', destination: '/products/gentlestep', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
