import { useEffect } from 'react';

export function RobotsTxt() {
  useEffect(() => {
    // Set content type to plain text
    const metaTag = document.querySelector('meta[http-equiv="Content-Type"]');
    if (metaTag) {
      metaTag.setAttribute('content', 'text/plain; charset=utf-8');
    } else {
      const meta = document.createElement('meta');
      meta.httpEquiv = 'Content-Type';
      meta.content = 'text/plain; charset=utf-8';
      document.head.appendChild(meta);
    }

    // Remove all React elements and replace with raw text
    const robotsTxt = `# robots.txt for HME's Berrysland

User-agent: *
Allow: /
Allow: /customer-portal/shop
Allow: /customer-portal/login
Allow: /customer-portal/signup
Allow: /terms
Allow: /privacy
Allow: /refund
Allow: /shipping

# Block protected areas
Disallow: /customer-portal/cart
Disallow: /customer-portal/orders
Disallow: /customer-portal/profile
Disallow: /admin-portal/dashboard
Disallow: /delivery-portal/dashboard

# Sitemap location
Sitemap: https://hmeberrysland.com/sitemap.xml

# Crawl delay (optional)
Crawl-delay: 10

# Block specific bots if needed (optional)
# User-agent: BadBot
# Disallow: /`;

    // Replace the entire document with the text
    document.open();
    document.write(`<pre style="margin:0;padding:0;font-family:monospace;font-size:12px;white-space:pre-wrap;">${robotsTxt}</pre>`);
    document.close();
  }, []);

  return null;
}
