import { test, expect } from '@playwright/test';

test.describe('SEO & Google Search Console Foundation', () => {
  test('robots.txt serves valid rules, disallows private routes, and links to sitemap.xml', async ({ request }) => {
    const res = await request.get('/robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('User-Agent: *');
    expect(body).toContain('Allow: /');
    expect(body).toContain('Disallow: /admin/');
    expect(body).toContain('Disallow: /api/');
    expect(body).toContain('Disallow: /login');
    expect(body).toContain('Disallow: /pickup/cart');
    expect(body).toContain('Sitemap: https://www.sangeet.hk/sitemap.xml');
  });

  test('sitemap.xml lists all public canonical pages and excludes private routes', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    expect(xml).toContain('<urlset');
    const expectedUrls = [
      'https://www.sangeet.hk',
      'https://www.sangeet.hk/menu',
      'https://www.sangeet.hk/pickup',
      'https://www.sangeet.hk/reservations',
      'https://www.sangeet.hk/location',
      'https://www.sangeet.hk/about',
      'https://www.sangeet.hk/contact',
      'https://www.sangeet.hk/privacy',
      'https://www.sangeet.hk/terms',
    ];
    for (const url of expectedUrls) {
      expect(xml).toContain(`<loc>${url}</loc>`);
    }
    expect(xml).not.toContain('/admin');
    expect(xml).not.toContain('/login');
    expect(xml).not.toContain('/pickup/cart');
  });

  test('homepage has resolved https://www.sangeet.hk metadataBase and accurate Restaurant JSON-LD', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute('content');
    expect(ogImage).toBeTruthy();
    expect(ogImage).toMatch(/^https:\/\/www\.sangeet\.hk\//);
    expect(ogImage).not.toContain('localhost');

    const jsonLdRaw = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(jsonLdRaw).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdRaw || '{}');
    expect(jsonLd['@type']).toBe('Restaurant');
    expect(jsonLd.name).toBe('Sangeet Restaurant');
    expect(jsonLd.url).toBe('https://www.sangeet.hk');
    expect(jsonLd.image).toBe('https://www.sangeet.hk/images/hero-interior.jpg');
    expect(jsonLd.telephone).toBe('+852 26568820');
    expect(jsonLd.telephone).not.toContain('23456789');
    expect(jsonLd.email).toBe('info@sangeet.hk');
    expect(jsonLd.menu).toBe('https://www.sangeet.hk/menu');
    expect(jsonLd.acceptsReservations).toBe('https://www.sangeet.hk/reservations');
  });

  test('/pickup page exposes dedicated SEO title and description', async ({ page }) => {
    await page.goto('/pickup', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/Order Pick-Up \| Sangeet Restaurant Wan Chai/);
    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc).toContain('17 Fenwick Street, Wan Chai');
  });
});
