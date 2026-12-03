// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Documentation STeaMi',
  tagline: "Carte éducative pour l'IoT — Code. Communicate. Create.",
  favicon: 'img/favicon.ico',

  url: 'https://wiki.steami.cc',
  baseUrl: '/',

  organizationName: 'steamicc',
  projectName: 'wiki_steami',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/steamicc/wiki_steami/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          // remark-micropython-run après remark-code-file : il lit les blocs file= remplis.
          remarkPlugins: [
            require('./plugins/remark-code-file'),
            require('./plugins/remark-micropython-run'),
          ],
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      // Redirections permanentes des pages déplacées : ne jamais en retirer une.
      { redirects: require('./redirections') },
    ],
    // Données du sélecteur MicroPython | Arduino, vides sans le prebuild.
    './plugins/jumelles',
    './plugins/croquis-ble',
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/steami-social-card.png',

      navbar: {
        title: 'Documentation STeaMi',
        logo: {
          alt: 'Logo STeaMi',
          src: 'img/logo-steami.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'overviewSidebar',
            position: 'left',
            label: "📋 Vue d'ensemble",
          },
          {
            type: 'docSidebar',
            sidebarId: 'hardwareSidebar',
            position: 'left',
            label: '🔌 Hardware',
          },
          {
            type: 'docSidebar',
            sidebarId: 'softwareSidebar',
            position: 'left',
            label: '💻 Programmation',
          },
          {
            type: 'docSidebar',
            sidebarId: 'designSidebar',
            position: 'left',
            label: '🏗️ Conception',
          },
          {
            type: 'docSidebar',
            sidebarId: 'manufacturingSidebar',
            position: 'left',
            label: '🏭 Fabrication',
          },
          {
            href: 'https://steami.cc',
            label: 'steami.cc',
            position: 'right',
          },
          {
            href: 'https://github.com/steamicc/micropython-steami-lib',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              { label: "Vue d'ensemble", to: '/docs/overview' },
              { label: 'Hardware', to: '/docs/hardware' },
              { label: 'Programmation', to: '/docs/software' },
              { label: 'Conception', to: '/docs/design' },
              { label: 'Fabrication', to: '/docs/manufacturing' },
            ],
          },
          {
            title: 'Ressources',
            items: [
              { label: 'Site STeaMi', href: 'https://steami.cc' },
              {
                label: 'GitHub',
                href: 'https://github.com/steamicc/micropython-steami-lib',
              },
              {
                label: 'MicroPython',
                href: 'https://docs.micropython.org/',
              },
            ],
          },
        ],
        copyright: `<div class="footer-financeurs">
  <p class="footer-financeurs__texte">Le développement de ce projet a été financé dans le cadre du projet I-NOVMICRO #2. Opération soutenue par l'État dans le cadre de l'AMI Compétences et Métiers d'Avenir du Programme France 2030, opéré par la Caisse des Dépôts, avec le soutien de la Région Sud.</p>
  <div class="footer-financeurs__logos">
    <a href="https://www.gouvernement.fr/france-2030" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/france-2030.png" alt="France 2030"></a>
    <a href="https://www.banquedesterritoires.fr" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/banque-des-territoires.png" alt="Banque des Territoires – Caisse des Dépôts"></a>
    <a href="https://www.maregionsud.fr" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/region-sud.png" alt="Région Sud"></a>
    <a href="https://campus-industriefutur-sud.com" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/campus-excellence-industrie-du-futur.png" alt="Campus d'excellence Industrie du Futur Sud"></a>
  </div>
</div>
Documentation STeaMi © ${new Date().getFullYear()} — Carte éducative pour l'IoT`,
      },

      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
        additionalLanguages: ['python', 'c', 'cpp', 'bash', 'json'],
      },

      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),
};

module.exports = config;
