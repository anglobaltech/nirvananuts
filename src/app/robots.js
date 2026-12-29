export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin',
        '/api',
        '/apiAdmin',
        '/cart',
        '/wishlist',
        '/customer',
        '/login',
        '/customerSignup',
        '/forget-password',
      ],
    },
    sitemap: 'https://www.nirvananuts.in/sitemap.xml',
    host: 'https://www.nirvananuts.in',
  };
}
