import { useEffect } from 'react';

export function SitemapXml() {
  useEffect(() => {
    // Set content type to XML
    const metaTag = document.querySelector('meta[http-equiv="Content-Type"]');
    if (metaTag) {
      metaTag.setAttribute('content', 'application/xml; charset=utf-8');
    } else {
      const meta = document.createElement('meta');
      meta.httpEquiv = 'Content-Type';
      meta.content = 'application/xml; charset=utf-8';
      document.head.appendChild(meta);
    }

    // Remove all React elements and replace with raw XML
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

  <!-- Homepage -->
  <url>
    <loc>https://hmeberrysland.com/</loc>
    <lastmod>2025-01-15</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Customer Portal - Public Pages -->
  <url>
    <loc>https://hmeberrysland.com/customer-portal/login</loc>
    <lastmod>2025-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://hmeberrysland.com/customer-portal/signup</loc>
    <lastmod>2025-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://hmeberrysland.com/customer-portal/shop</loc>
    <lastmod>2025-01-15</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- Admin Portal -->
  <url>
    <loc>https://hmeberrysland.com/admin-portal/login</loc>
    <lastmod>2025-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <!-- Delivery Portal -->
  <url>
    <loc>https://hmeberrysland.com/delivery-portal/login</loc>
    <lastmod>2025-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <!-- Legal & Policy Pages -->
  <url>
    <loc>https://hmeberrysland.com/terms</loc>
    <lastmod>2024-11-15</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://hmeberrysland.com/privacy</loc>
    <lastmod>2024-11-15</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://hmeberrysland.com/refund</loc>
    <lastmod>2024-11-15</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://hmeberrysland.com/shipping</loc>
    <lastmod>2024-11-15</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>

</urlset>`;

    // Replace the entire document with the XML
    document.open();
    document.write(sitemapXml);
    document.close();
  }, []);

  return null;
}
