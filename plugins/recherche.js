// Index de la recherche du site (voir src/components/Recherche). Il est écrit par
// Pagefind à la fin du build, dans build/pagefind/ : aucun service extérieur, et ce que
// l'on tape ne quitte pas le navigateur. L'index est découpé en morceaux, une recherche ne
// charge que ceux de ses mots.
//
// Seules les pages de documentation portent data-pagefind-body (voir
// src/theme/DocItem/Content) : l'accueil et les redirections ne sont pas indexés.
// « npm start » ne construit pas d'index : pour essayer la recherche, lancer
// « npm run build » puis « npm run serve ».
const path = require('node:path');

// Dans une page, ce qui n'aide pas à la trouver : sommaire et boutons.
const HORS_INDEX = ['.table-of-contents', 'button'];

function verifier(etape, { errors = [] }) {
  if (errors.length) throw new Error(`Index de recherche, ${etape} : ${errors.join(' ; ')}`);
}

async function indexer(dossier) {
  const pagefind = await import('pagefind');
  const creation = await pagefind.createIndex({
    forceLanguage: 'fr',
    excludeSelectors: HORS_INDEX,
    // Noms de fonctions et de broches : « set_continuous », « P0 ».
    includeCharacters: '_',
  });
  verifier('création', creation);
  try {
    const ajout = await creation.index.addDirectory({ path: dossier });
    verifier('lecture des pages', ajout);
    if (!ajout.page_count) throw new Error('Index de recherche : aucune page trouvée.');
    verifier(
      'écriture',
      await creation.index.writeFiles({ outputPath: path.join(dossier, 'pagefind') }),
    );
    return ajout.page_count;
  } finally {
    await pagefind.close();
  }
}

module.exports = function pluginRecherche() {
  return {
    name: 'wiki-recherche',
    async postBuild({ outDir }) {
      await indexer(outDir);
    },
  };
};
module.exports.indexer = indexer;
