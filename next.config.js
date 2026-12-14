/**
 * @file next.config.js
 * Next.js configuration for this project.
 */

const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*'
      }
    ],
    imageSizes: [16, 32, 40, 48, 65, 96, 120, 128, 135, 256, 384]
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en'
  },
  async headers() {
    return [
      {
        source: '/:path(e|embed|listen)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300'
          }
        ]
      },
      {
        source: '/api/proxy/rss',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=90'
          }
        ]
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: '/e',
        destination: '/embed'
      },
      {
        source: '/preview',
        destination: '/embed/preview'
      }
    ];
  },
  /**
   * Builds currently use webpack (`--webpack` flag in package.json scripts).
   * Turbopack does not support the ICSS `:export` blocks our SCSS modules use
   * to expose theme custom properties to `ThemeVars`. This config resolves
   * aliases and SVGs correctly under Turbopack, for when that is migrated.
   */
  turbopack: {
    resolveAlias: {
      '@components/*': './components/*',
      '@config': './config',
      '@config/*': './config/*',
      '@contexts/*': './contexts/*',
      '@interfaces': './interfaces',
      '@interfaces/*': './interfaces/*',
      '@lib/*': './lib/*',
      '@states': './states',
      '@states/*': './states/*',
      '@styles/*': './styles/*',
      '@svg/*': './assets/svg/*'
    },
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js'
      }
    }
  },
  webpack(config) {
    const newConfig = {
      ...config,
      resolve: {
        ...config.resolve,
        alias: {
          ...config.resolve.alias,
          '@components': path.join(__dirname, 'components'),
          '@config': path.join(__dirname, 'config'),
          '@contexts': path.join(__dirname, 'contexts'),
          '@interfaces': path.join(__dirname, 'interfaces'),
          '@lib': path.join(__dirname, 'lib'),
          '@states': path.join(__dirname, 'states'),
          '@svg': path.join(__dirname, 'assets', 'svg')
        }
      }
    };

    newConfig.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack']
    });

    return newConfig;
  }
};

module.exports = nextConfig;
