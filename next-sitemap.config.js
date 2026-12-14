/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://nexagpt.in').replace(/\/$/, ''),
  generateRobotsTxt: true,
  sitemapSize: 5000,
  exclude: ['/api/*'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'anthropic-ai', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Applebot', allow: '/' },
      { userAgent: 'cohere-ai', allow: '/' },
    ],
  },
  transform: async (config, path) => {
    const now = new Date().toISOString();

    if (path === '/') return { loc: path, changefreq: 'daily', priority: 1.0, lastmod: now };

    const tier2 = ['/pricing', '/features', '/sign-up', '/book-a-demo', '/integrations'];
    if (tier2.includes(path)) return { loc: path, changefreq: 'weekly', priority: 0.9, lastmod: now };

    if (
      path.startsWith('/features/') ||
      path.startsWith('/solutions/') ||
      path.startsWith('/comparison/') ||
      path === '/sitegpt-alternative' ||
      path === '/best-ai-chatbot-builder' ||
      path === '/free-ai-chatbot' ||
      path === '/drift-alternative' ||
      path === '/intercom-alternative' ||
      path === '/chatbase-alternative' ||
      path === '/tidio-alternative' ||
      path === '/freshchat-alternative' ||
      path === '/crisp-alternative' ||
      path === '/livechat-alternative' ||
      path === '/tawk-to-alternative' ||
      path === '/zendesk-alternative' ||
      path === '/chatbot-for-shopify' ||
      path === '/chatbot-for-wordpress' ||
      path === '/chatbot-for-wix' ||
      path === '/ai-chatbot-for-customer-service' ||
      path === '/white-label-chatbot-agencies' ||
      path.startsWith('/blog/')
    ) return { loc: path, changefreq: 'weekly', priority: 0.8, lastmod: now };

    if (path === '/faqs' || path === '/about') return { loc: path, changefreq: 'monthly', priority: 0.6, lastmod: now };

    return { loc: path, changefreq: 'monthly', priority: 0.3, lastmod: now };
  },
};
