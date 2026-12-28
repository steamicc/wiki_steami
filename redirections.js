// Redirections permanentes des pages déplacées (@docusaurus/plugin-client-redirects).
// Une entrée ne se retire jamais : des liens figés hors du dépôt (flasher de chaque
// image publiée du Codespace, dépôts d'élèves) passent par elle. La page de
// redirection recopie l'ancre (#…) et la chaîne de requête (?…) vers la cible.
// Vérifié par scripts/redirections.test.mjs et scripts/redirections-build.test.mjs.

// Le 2026-12-22, les dossiers de docs/software sont passés au rangement par intention
// (Démarrer, Apprendre, Explorer la carte, Réaliser un projet, Suivre un parcours) :
// l'ancienne et la nouvelle adresse de chaque page sont dans redirections-dossiers.json.
const dossiers = require('./redirections-dossiers.json');

/** @type {{ from: string, to: string }[]} */
module.exports = [
  ...Object.entries(dossiers).map(([from, to]) => ({ from, to })),
  // Premier essai pas à pas : même place des deux côtés.
  {
    from: '/docs/software/arduino/exemples/premier-essai',
    to: '/docs/software/arduino/demarrer/premier-essai',
  },
  // Installer le logiciel de la carte.
  {
    from: '/docs/software/micropython/install',
    to: '/docs/software/micropython/demarrer/installation',
  },
  {
    from: '/docs/software/arduino/bibliotheques',
    to: '/docs/software/arduino/demarrer/installation',
  },
  // Outils, rangés sous outils/ des deux côtés.
  { from: '/docs/software/micropython/thonny', to: '/docs/software/micropython/outils/thonny' },
  { from: '/docs/software/micropython/mpremote', to: '/docs/software/micropython/outils/mpremote' },
  {
    from: '/docs/software/micropython/vittascience',
    to: '/docs/software/micropython/outils/vittascience',
  },
  { from: '/docs/software/arduino/arduino-ide', to: '/docs/software/arduino/outils/arduino-ide' },
  { from: '/docs/software/arduino/platformio', to: '/docs/software/arduino/outils/platformio' },
  { from: '/docs/software/arduino/codespace', to: '/docs/software/arduino/outils/codespace' },
  // Comment fonctionne Vittascience, rangé dans Utiliser Vittascience.
  {
    from: '/docs/software/blocs/fonctionnement',
    to: '/docs/software/blocs/outils/vittascience/fonctionnement',
  },
  // Essayer le code sur la carte, fondu dans Premier essai pas à pas.
  {
    from: '/docs/software/micropython/essayer',
    to: '/docs/software/micropython/demarrer/premier-essai',
  },
  // LED séparées du servomoteur : les programmes LED sont dans Entrées et sorties,
  // le balayage du servomoteur a sa propre page (l'ancre #pwm-servo-sweep est
  // recopiée : un renvoi vers la page Servomoteur l'attend dans chaque io).
  {
    from: '/docs/software/arduino/activites/led-et-servomoteur',
    to: '/docs/software/arduino/explorer/led-boutons',
  },
  {
    from: '/docs/software/micropython/activites/led-et-servomoteur',
    to: '/docs/software/micropython/explorer/led-boutons',
  },
  {
    from: '/docs/software/blocs/activites/led-et-servomoteur',
    to: '/docs/software/blocs/explorer/led-boutons',
  },
  // Brochage détaillé : le brochage de chaque composant est sur sa page Composants principaux.
  {
    from: '/docs/hardware/pin-mapping/buttons',
    to: '/docs/hardware/main-components/buttons-audio',
  },
  { from: '/docs/hardware/pin-mapping/leds', to: '/docs/hardware/main-components/leds' },
  {
    from: '/docs/hardware/pin-mapping/edge-connector',
    to: '/docs/hardware/main-components/connectors/edge-connector',
  },
  // Connecteurs externes : répartis entre les pages des connecteurs, de l'alimentation et de l'écran.
  {
    from: '/docs/hardware/pin-mapping/external-connectors',
    to: '/docs/hardware/main-components/connectors',
  },
  {
    from: '/docs/hardware/pin-mapping/power-pins',
    to: '/docs/hardware/main-components/power',
  },
  // Pages techniques rangées dans Préparer et dépanner et dans Référence.
  { from: '/docs/software/pile-radio', to: '/docs/software/preparer/pile-radio' },
  { from: '/docs/software/linux-udev', to: '/docs/software/preparer/linux-udev' },
  { from: '/docs/software/daplink', to: '/docs/software/reference/daplink' },
  { from: '/docs/software/compatibility', to: '/docs/software/reference/compatibility' },
  { from: '/docs/software/codal', to: '/docs/software/reference/codal' },
  // Page de travail du bouton « Simuler », retirée une fois le bouton dans les vraies pages.
  {
    from: '/docs/software/micropython/essai-simulateur',
    to: '/docs/software/micropython/apprendre/premiers-programmes/boutons',
  },
  // Bluetooth Low Energy renommé et découpé en sous-pages Radio et Bluetooth.
  {
    from: '/docs/software/micropython/communication/bluetooth',
    to: '/docs/software/micropython/explorer/radio',
  },
  {
    from: '/docs/software/arduino/communication/bluetooth',
    to: '/docs/software/arduino/explorer/radio',
  },
  {
    from: '/docs/software/blocs/communication/bluetooth',
    to: '/docs/software/blocs/explorer/radio',
  },
];
