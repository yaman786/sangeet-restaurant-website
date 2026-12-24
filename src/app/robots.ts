import type { MetadataRoute } from 'next';

const SITE_URL = 'https://www.sangeet.hk';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/login',
          '/dashboard',
          '/kitchen/',
          '/qr/',
          '/order',
          '/order-success',
          '/pickup/cart',
          '/qr-codes',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
