// Où trouver chaque module Jacdac : la page du produit chez son fabricant, et la section de
// docs/hardware/ou-se-procurer.md qui donne les boutiques. Les modules se vendent en kit.
export const PAGE_ACHAT = '/docs/hardware/ou-se-procurer';

export const PRODUITS = {
  'kit-a': {
    nom: 'kit A',
    url: 'https://www.kittenbot.cc/products/jacdac-kit-a',
    modules: [
      'keycap-button',
      'rotary-button',
      'slider',
      'light-sensor',
      'magnet-sensor',
      'rgb-ring',
    ],
  },
  'kit-b': {
    nom: 'kit B',
    url: 'https://www.kittenbot.cc/products/jacdac-kit-b-elite-module-suite-redefining-electronic-interfacing',
    modules: [
      'accelerometer',
      'env-sensor',
      'haptic-output',
      'power',
      'relay',
      'rgb-strip',
      'servo',
      'ultrasonic-sensor',
    ],
  },
  'climate-action-kit': {
    nom: 'Climate Action Kit',
    url: 'https://forwardedu.com/products/climate-action-kit',
    modules: [
      'moisture-sensor',
      'solar-sensor',
      'sonar-sensor',
      'line-sensor',
      'dial-button',
      'touch-sensor',
      'led-lights',
    ],
  },
  'capteur-ph': {
    nom: 'Smart Hydroponics Kit',
    url: 'https://forwardedu.com/collections/shop-all/products/smart-hydroponics-kit',
    modules: ['ph-sensor'],
  },
};

// Produits qui contiennent ces modules, sans doublon, dans l'ordre des modules.
export function produitsDe(modules) {
  const ancres = modules.map((module) => {
    const trouve = Object.keys(PRODUITS).find((a) => PRODUITS[a].modules.includes(module));
    if (!trouve) throw new Error(`PhotosJacdac : aucun produit pour « ${module} »`);
    return trouve;
  });
  return [...new Set(ancres)].map((ancre) => ({
    nom: PRODUITS[ancre].nom,
    url: PRODUITS[ancre].url,
    achat: `${PAGE_ACHAT}#${ancre}`,
  }));
}
