/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  i18n: {
    locales: ['uk', 'ru', 'en', 'pl', 'de', 'es', 'fr', 'pt', 'tr', 'ar', 'zh', 'ja', 'ko'],
    defaultLocale: 'uk',
    localeDetection: true,
  },
}

module.exports = nextConfig
