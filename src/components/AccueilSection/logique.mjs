// Logique pure des composants de l'accueil de section (testée dans
// logique.test.mjs) : chaque liste passée par la page est vérifiée au rendu,
// une entrée incomplète fait échouer le build avec un message qui la désigne.

export const CHAMPS_CARTE = ['titre', 'texte', 'image', 'alt', 'lien'];
export const CHAMPS_ETAPE = ['titre', 'texte', 'lien'];
export const CHAMPS_PHOTO = ['titre', 'sousTitre', 'image', 'alt', 'lien'];
const CHAMPS_APERCU = ['id', 'label', 'image', 'alt'];

// Champs qui doivent être des chemins absolus du site (Link et useBaseUrl).
const CHEMINS = ['lien', 'image'];

export function cleEntree({ lien, titre }) {
  return JSON.stringify([lien, titre]);
}

function verifierChampTexte(etiquette, entree, champ) {
  const valeur = entree?.[champ];
  if (typeof valeur !== 'string' || valeur.trim() === '') {
    throw new Error(`<AccueilSection> : ${etiquette} n'a pas de « ${champ} ».`);
  }
  if (CHEMINS.includes(champ) && !valeur.startsWith('/')) {
    throw new Error(
      `<AccueilSection> : ${etiquette}, « ${champ} » doit commencer par / (reçu « ${valeur} »).`,
    );
  }
}

export function verifierEntrees(nom, entrees, champs) {
  if (!Array.isArray(entrees) || entrees.length === 0) {
    throw new Error(`<AccueilSection> : la liste « ${nom} » est vide ou absente.`);
  }
  const cles = new Set();
  entrees.forEach((entree, i) => {
    const aApercus = nom === 'cartes' && entree?.apercus !== undefined;
    for (const champ of champs) {
      if (aApercus && (champ === 'image' || champ === 'alt')) {
        continue;
      }
      verifierChampTexte(`${nom}[${i}]`, entree, champ);
    }
    if (aApercus) {
      if (!Array.isArray(entree.apercus) || entree.apercus.length === 0) {
        throw new Error(`<AccueilSection> : ${nom}[${i}] a une liste « apercus » vide.`);
      }
      entree.apercus.forEach((apercu, j) => {
        for (const champ of CHAMPS_APERCU) {
          verifierChampTexte(`${nom}[${i}].apercus[${j}]`, apercu, champ);
        }
      });
    }
    const cle = cleEntree(entree);
    if (cles.has(cle)) {
      throw new Error(
        `<AccueilSection> : ${nom}[${i}] répète le lien et le titre d'une autre entrée.`,
      );
    }
    cles.add(cle);
  });
  return entrees;
}
