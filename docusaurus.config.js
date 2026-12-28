// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Documentation STeaMi',
  tagline: "Carte éducative pour l'IoT — Code. Communicate. Create.",
  // Écran rond de la carte, commun au wiki, à steami.cc et à l'éditeur python.steami.cc.
  // Les navigateurs récents prennent le SVG ; favicon.ico reste en repli pour les autres.
  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'icon', href: '/img/favicon.ico', sizes: '32x32' },
    },
    {
      tagName: 'link',
      attributes: { rel: 'icon', href: '/img/favicon.svg', type: 'image/svg+xml' },
    },
  ],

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
          async sidebarItemsGenerator(args) {
            const items = await args.defaultSidebarItemsGenerator(args);
            const { dirName } = args.item;
            if (dirName === 'design' || dirName === 'manufacturing') {
              // La page d'index est déjà le lien de la rubrique dans Matériel.
              return items.filter((item) => item.type !== 'doc' || item.id !== `${dirName}/index`);
            }
            return items;
          },
          editUrl: 'https://github.com/steamicc/wiki_steami/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          // Greffons du paquet commun. remark/micropython-run après remark/code-file : il lit les blocs file= remplis.
          remarkPlugins: [
            [
              require('@steamicc/docusaurus-steami/remark/code-file'),
              { conseil: '"npm run lint:arduino-examples" lists the Arduino ones.' },
            ],
            require('@steamicc/docusaurus-steami/remark/micropython-run'),
            require('@steamicc/docusaurus-steami/remark/exemple-encadre'),
            // Rend au texte de remplacement des images les signes que Docusaurus échappe deux fois.
            require('@steamicc/docusaurus-steami/remark/texte-images'),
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
    // Données du sélecteur MicroPython | Arduino | Blocs, vides sans le prebuild.
    './plugins/jumelles',
    '@steamicc/docusaurus-steami/greffon/croquis-ble',
    // Manifeste et code des programmes en blocs (static/blocs/), pour <Blocs>.
    '@steamicc/docusaurus-steami/greffon/blocs',
    // Bibliothèques MicroPython que le bouton « Essayer » installe, pour <EssayerMicroPython>.
    '@steamicc/docusaurus-steami/greffon/bibliotheques',
    // Sondes MicroPython et Arduino pour le composant <EcouteurRadio>.
    '@steamicc/docusaurus-steami/greffon/sonde-ecouteur',
    // Index de la recherche, écrit à la fin du build, pour src/components/Recherche.
    './plugins/recherche',
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/steami-social-card.png',

      navbar: {
        title: 'Documentation STeaMi',
        logo: {
          alt: 'Logo STeaMi',
          src: 'img/logo-steami.svg',
        },
        items: [
          {
            type: 'doc',
            docId: 'premiers-pas',
            position: 'left',
            label: 'Premiers pas',
          },
          {
            type: 'docSidebar',
            sidebarId: 'softwareSidebar',
            position: 'left',
            label: 'Programmation',
          },
          {
            type: 'docSidebar',
            sidebarId: 'hardwareSidebar',
            position: 'left',
            label: 'Matériel',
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
        copyright: `<div class="footer-financeurs">
  <p class="footer-financeurs__texte">Le développement de ce projet a été financé dans le cadre du projet I-NOVMICRO #2. Opération soutenue par l'État dans le cadre de l'AMI Compétences et Métiers d'Avenir du Programme France 2030, opéré par la Caisse des Dépôts, avec le soutien de la Région Sud.</p>
  <div class="footer-financeurs__logos">
    <a href="https://www.gouvernement.fr/france-2030" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/france-2030.png" alt="France 2030"></a>
    <a href="https://www.banquedesterritoires.fr" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/banque-des-territoires.png" alt="Banque des Territoires – Caisse des Dépôts"></a>
    <a href="https://www.maregionsud.fr" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/region-sud.png" alt="Région Sud"></a>
    <a href="https://campus-industriefutur-sud.com" target="_blank" rel="noopener noreferrer"><img src="/img/financeurs/campus-excellence-industrie-du-futur.png" alt="Campus d'excellence Industrie du Futur Sud"></a>
  </div>
  <p class="footer-financeurs__copyright">Documentation STeaMi © ${new Date().getFullYear()}</p>
</div>`,
      },

      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
        additionalLanguages: ['typescript', 'python', 'c', 'cpp', 'bash', 'json'],
      },

      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),
};

module.exports = config;
