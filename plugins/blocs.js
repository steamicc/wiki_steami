// Données du composant <Blocs> (src/components/Blocs) : lit le manifeste
// static/blocs/blocs.json ({ "<page>/<exemple>": { page, source, empreinte,
// interfaces } }, une entrée par sample de micropython-steami-sample cité par
// <Blocs sample="…">) et le code MicroPython régénéré de chaque
// static/blocs/<page>__<exemple>.py, puis les publie en données globales
// (usePluginData('wiki-blocs')), par chemin de sample. Manifeste absent :
// données vides.
const fs = require('node:fs');
const path = require('node:path');

/** Chemin d'un sample : `<page>/<exemple>` (dossier examples/<page>/<exemple>/). */
const SAMPLE_VALIDE = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Nom (sans extension) des produits d'un sample : `carte/version` → `carte__version`. */
function fichierBlocs(sample) {
  return sample.replace('/', '__');
}

// Lit le manifeste et les produits de chaque programme ; seul un manifeste
// absent (ENOENT) donne des données vides. Un JSON invalide, une clé qui n'est
// pas un chemin de sample ou un .py / .svg manquant fait échouer le build, avec
// le chemin dans le message.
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
  for (const sample of Object.keys(liste)) {
    if (!SAMPLE_VALIDE.test(sample)) {
      throw new Error(`${manifeste} : clé « ${sample} » invalide, attendu <page>/<exemple>`);
    }
    const py = path.join(dossier, `${fichierBlocs(sample)}.py`);
    const svg = path.join(dossier, `${fichierBlocs(sample)}.svg`);
    if (!fs.existsSync(svg)) {
      throw new Error(`${svg} manquant (déclaré dans ${manifeste})`);
    }
    try {
      codes[sample] = fs.readFileSync(py, 'utf-8');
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
module.exports.fichierBlocs = fichierBlocs;
module.exports.SAMPLE_VALIDE = SAMPLE_VALIDE;
