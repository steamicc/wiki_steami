// Logique pure du sélecteur MicroPython | Arduino : à partir de l'adresse de la
// page courante et de son ancre, trouver l'adresse de la page jumelle dans
// l'autre langage. Les données (src/data/jumelles.json) sont écrites au build
// par scripts/parite.mjs : { "<page>": { jumelle: "<adresse>", ancres: [...] } }.

export const LANGAGES = [
  { id: 'micropython', libelle: 'MicroPython' },
  { id: 'arduino', libelle: 'Arduino' },
];

/** Adresse sans barre finale (sauf la racine). */
export function normaliserChemin(chemin) {
  return chemin.length > 1 ? chemin.replace(/\/+$/, '') : chemin;
}

/** Langage de la page (« micropython », « arduino ») ou null hors des deux arbres. */
export function langageDe(chemin) {
  const m = normaliserChemin(chemin).match(/^\/docs\/software\/(micropython|arduino)(?:\/|$)/);
  return m ? m[1] : null;
}

// « #carte-tenue-inclin%C3%A9e » → « carte-tenue-inclinée ».
function lireAncre(ancre) {
  const brute = (ancre || '').replace(/^#/, '');
  try {
    return decodeURIComponent(brute);
  } catch {
    return brute;
  }
}

/**
 * Cible du sélecteur : { langage, url } de la jumelle, l'ancre gardée seulement
 * si la jumelle a exactement ce même identifiant de titre ; null sans jumelle.
 */
export function cible(cheminCourant, ancre, donnees) {
  if (!donnees || !langageDe(cheminCourant)) return null;
  const entree = donnees[normaliserChemin(cheminCourant)];
  if (!entree) return null;
  const langage = langageDe(entree.jumelle);
  if (!langage) return null;
  const id = lireAncre(ancre);
  const url = id && entree.ancres.includes(id) ? `${entree.jumelle}#${id}` : entree.jumelle;
  return { langage, url };
}
