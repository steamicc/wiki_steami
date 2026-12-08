// Données du composant <Blocs> (src/components/Blocs) : lit le manifeste
// static/blocs/blocs.json ({ "<nom>": { page, empreinte, interfaces } }) et le
// code MicroPython régénéré de chaque static/blocs/<nom>.py, puis les publie en
// données globales (usePluginData('wiki-blocs')). Manifeste absent : données vides.
const fs = require('node:fs');
const path = require('node:path');

module.exports = function pluginBlocs(context) {
  const dossier = path.join(context.siteDir, 'static', 'blocs');
  const manifeste = path.join(dossier, 'blocs.json');
  return {
    name: 'wiki-blocs',
    async loadContent() {
      let liste = {};
      try {
        liste = JSON.parse(fs.readFileSync(manifeste, 'utf-8'));
      } catch {
        return { manifeste: {}, codes: {} };
      }
      const codes = {};
      for (const nom of Object.keys(liste)) {
        try {
          codes[nom] = fs.readFileSync(path.join(dossier, `${nom}.py`), 'utf-8');
        } catch {
          throw new Error(`static/blocs/${nom}.py manquant (déclaré dans static/blocs/blocs.json)`);
        }
      }
      return { manifeste: liste, codes };
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
    getPathsToWatch() {
      return [dossier];
    },
  };
};
