/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['192.168.1.3', '192.168.1.3:3000', '192.168.1.43', '192.168.1.43:3000'],
  async redirects() {
    const r = (source, destination) => ({ source, destination, statusCode: 301 });
    return [
      r('/brand-strategy', '/services'),
      r('/web-design', '/services'),
      r('/web-application-development', '/services'),
      r('/guide-to-local-seo-building-local-citations', '/blogs/guide-to-local-seo-building-local-citations'),
      r('/ai-isnt-just-changing', '/blogs/ai-isnt-just-changing'),
      r('/success-stories/how-an-educational-consultancy-boosted-traffic-by-40-in-just-2-months', '/success-stories'),
    ];
  },
  async headers() {
    // Production only: upgrade-insecure-requests and HSTS would break http://localhost.
    if (process.env.NODE_ENV !== 'production') return [];
    const csp = [
      "default-src 'self'",
      // Loose on purpose: GSAP/Next inline scripts and third-party embeds must keep working.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:",
      "style-src 'self' 'unsafe-inline' https:",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https:",
      "media-src 'self' blob: https:",
      "connect-src 'self' https: wss:",
      "frame-src 'self' https:",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https:",
      "frame-ancestors 'self'",
      "upgrade-insecure-requests",
    ].join('; ');
    return [{
      source: '/:path*',
      headers: [
        { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Content-Security-Policy', value: csp },
      ],
    }];
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: process.env.NODE_ENV === 'production' 
          ? 'https://webanatomy.in/api/:path*' 
          : 'http://187.127.182.107/api/:path*',
      },
    ];
  },
};

export default nextConfig;
