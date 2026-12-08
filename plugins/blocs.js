// Données du composant <Blocs> (src/components/Blocs) : lit le manifeste
// static/blocs/blocs.json ({ "<nom>": { page, empreinte, interfaces } }) et le
// code MicroPython régénéré de chaque static/blocs/<nom>.py, puis les publie en
// données globales (usePluginData('wiki-blocs')). Manifeste absent : données vides.
const fs = require('node:fs');
const path = require('node:path');

// Lit le manifeste et les produits de chaque programme ; seul un manifeste
// absent (ENOENT) donne des données vides. Un JSON invalide ou un .py / .svg
// manquant fait échouer le build, avec le chemin dans le message.
function lireBlocs(dossier) {
  const manifeste = path.join(dossier, 'blocs.json');
  let texte;
  try {
    texte = fs.readFileSync(manifeste, 'utf-8');
  } catch (err) {
    if (err.code === 'ENOENT') return { manifeste: {}, codes: {} };
    throw err;
  }
  let liste;
  try {
    liste = JSON.parse(texte);
  } catch (err) {
    throw new Error(`${manifeste} : JSON invalide (${err.message})`);
  }
  const codes = {};
  for (const nom of Object.keys(liste)) {
    const py = path.join(dossier, `${nom}.py`);
    const svg = path.join(dossier, `${nom}.svg`);
    if (!fs.existsSync(svg)) {
      throw new Error(`${svg} manquant (déclaré dans ${manifeste})`);
    }
    try {
      codes[nom] = fs.readFileSync(py, 'utf-8');
    } catch (err) {
      if (err.code === 'ENOENT') throw new Error(`${py} manquant (déclaré dans ${manifeste})`);
      throw err;
    }
  }
  return { manifeste: liste, codes };
}

module.exports = function pluginBlocs(context) {
  const dossier = path.join(context.siteDir, 'static', 'blocs');
  return {
    name: 'wiki-blocs',
    async loadContent() {
      return lireBlocs(dossier);
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
    getPathsToWatch() {
      return [dossier];
    },
  };
};
module.exports.lireBlocs = lireBlocs;
