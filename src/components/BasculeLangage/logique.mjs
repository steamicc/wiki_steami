// Logique pure du sélecteur MicroPython | Arduino | Blocs : à partir de l'adresse
// de la page courante et de son ancre, trouver l'adresse de ses pages jumelles
// dans les autres langages. Les données (src/data/jumelles.json) sont écrites
// au build par scripts/parite.mjs :
// { "<page>": { "<langage>": { url: "<adresse>", ancres: [...] }, ... } },
// une clé par autre langage qui a une page au même chemin.

export const LANGAGES = [
  { id: 'micropython', libelle: 'MicroPython' },
  { id: 'arduino', libelle: 'Arduino' },
  { id: 'blocs', libelle: 'Blocs' },
];

const IDS = LANGAGES.map((l) => l.id).join('|');
const ARBRE = new RegExp(`^/docs/software/(${IDS})(?:/|$)`);

/** Adresse sans barre finale (sauf la racine). */
export function normaliserChemin(chemin) {
  return chemin.length > 1 ? chemin.replace(/\/+$/, '') : chemin;
}

/** Langage de la page (« micropython », « arduino », « blocs ») ou null hors des trois arbres. */
export function langageDe(chemin) {
  const m = normaliserChemin(chemin).match(ARBRE);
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
 * Entrées du sélecteur, une par langage dans l'ordre de LANGAGES :
 * { langage, libelle, courant, url }. `url` vaut null pour la page courante et
 * pour un langage sans jumelle (option grisée). L'ancre est gardée seulement si
 * la jumelle a exactement ce même identifiant de titre. null si la page n'est
 * dans aucun des trois arbres ou n'a aucune jumelle.
 */
export function cibles(cheminCourant, ancre, donnees) {
  const courant = langageDe(cheminCourant);
  if (!donnees || !courant) return null;
  const entree = donnees[normaliserChemin(cheminCourant)];
  if (!entree) return null;
  const id = lireAncre(ancre);
  let jumelles = 0;
  const resultat = LANGAGES.map(({ id: langage, libelle }) => {
    const j = langage === courant ? null : entree[langage];
    let url = null;
    if (j && langageDe(j.url) === langage) {
      url = id && (j.ancres || []).includes(id) ? `${j.url}#${id}` : j.url;
      jumelles += 1;
    }
    return { langage, libelle, courant: langage === courant, url };
  });
  return jumelles ? resultat : null;
}

const DANS_LE_TITRE = { micropython: 'en MicroPython', arduino: 'en Arduino', blocs: 'en blocs' };

/** Titre d'onglet d'une page : le langage est ajouté, sauf s'il y est déjà. */
export function titreAvecLangage(titre, chemin) {
  const langage = langageDe(chemin);
  if (!langage || !titre) return titre;
  const nom = LANGAGES.find((l) => l.id === langage).libelle;
  if (titre.toLowerCase().includes(nom.toLowerCase())) return titre;
  return `${titre} ${DANS_LE_TITRE[langage]}`;
}
