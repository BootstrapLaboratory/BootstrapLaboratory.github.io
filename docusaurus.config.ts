import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';

const config: Config = {
  title: 'BootstrapLaboratory',
  tagline: 'Modern web systems built for long-term ownership.',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  url: 'https://bootstraplaboratory.github.io',
  baseUrl: '/',
  organizationName: 'BootstrapLaboratory',
  projectName: 'BootstrapLaboratory.github.io',
  trailingSlash: true,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/logo.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'BootstrapLaboratory',
      logo: {
        alt: 'BootstrapLaboratory logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/services', label: 'Services', position: 'left'},
        {to: '/portfolio', label: 'Portfolio', position: 'left'},
        {to: '/pricing', label: 'Pricing', position: 'left'},
        {to: '/contact', label: 'Contact', position: 'left'},
        {
          href: 'https://github.com/BootstrapLaboratory',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Company',
          items: [
            {label: 'Services', to: '/services'},
            {label: 'Portfolio', to: '/portfolio'},
            {label: 'Pricing', to: '/pricing'},
            {label: 'Contact', to: '/contact'},
          ],
        },
        {
          title: 'Open Source',
          items: [
            {
              label: 'Rush Delivery',
              href: 'https://github.com/BootstrapLaboratory/rush-delivery',
            },
            {
              label: 'Labkit',
              href: 'https://github.com/BootstrapLaboratory/labkit',
            },
            {
              label: 'Reference App',
              href: 'https://github.com/BootstrapLaboratory/typescript_monorepo_nestjs_relay_trunk',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'AWS Lambda With Rust',
              href: 'https://bootstraplaboratory.github.io/aws_lambda_rust_runtime/',
            },
            {
              label: 'GitHub Organization',
              href: 'https://github.com/BootstrapLaboratory',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BootstrapLaboratory.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
