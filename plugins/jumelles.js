// Données du sélecteur « MicroPython | Arduino | Blocs » (src/components/BasculeLangage) :
// lit src/data/jumelles.json, écrit par scripts/parite.mjs dans le prebuild, et
// le publie en données globales (usePluginData('wiki-jumelles')). Sans ce
// fichier, par exemple avec docusaurus start lancé sans le prebuild, les
// données sont vides : le sélecteur ne s'affiche pas et le site se lance.
const fs = require('node:fs');
const path = require('node:path');

module.exports = function pluginJumelles(context) {
  const fichier = path.join(context.siteDir, 'src', 'data', 'jumelles.json');
  return {
    name: 'wiki-jumelles',
    async loadContent() {
      try {
        return JSON.parse(fs.readFileSync(fichier, 'utf-8'));
      } catch {
        return {};
      }
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
    getPathsToWatch() {
      return [fichier];
    },
  };
};
