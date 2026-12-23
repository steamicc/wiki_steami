// Logique pure de la recherche : langage proposé, filtres de Pagefind, mise en forme des
// résultats. L'index vient de plugins/recherche.js.
import { LANGAGES, langageDe, normaliserChemin } from '../BasculeLangage/logique.mjs';

// Langage des pages communes (matériel, premiers pas, pour la classe).
export const COMMUN = 'commun';
export const TOUS = 'tous';

// Entre deux rubriques du fil d'Ariane.
export const SEPARATEUR = ' › ';

/** Boutons de choix, dans l'ordre d'affichage. */
export const CHOIX = [{ id: TOUS, libelle: 'Tout le wiki' }, ...LANGAGES];

/** Valeur du filtre « langage » d'une page, écrite dans l'index. */
export function langageIndexe(chemin) {
  return langageDe(chemin) ?? COMMUN;
}

/** Choix proposé à l'ouverture : le langage de la page en cours, sinon tout le wiki. */
export function choixInitial(chemin) {
  return langageDe(chemin) ?? TOUS;
}

/** Filtres de Pagefind : les pages communes servent dans tous les langages. */
export function filtres(choix) {
  return choix === TOUS ? {} : { langage: { any: [choix, COMMUN] } };
}

/** « /docs/x/#titre » → « /docs/x#titre », l'adresse que le site emploie dans ses liens. */
export function adresse(url) {
  const [chemin, ancre] = url.split('#');
  return normaliserChemin(chemin) + (ancre ? `#${ancre}` : '');
}

/** Résultat de Pagefind → ce que la fenêtre affiche. */
export function presenter(donnees, nbSections = 2) {
  const { url, meta, excerpt, filters, sub_results: sections = [] } = donnees;
  const id = filters?.langage?.[0];
  const langage = LANGAGES.find((l) => l.id === id)?.libelle ?? null;
  // « Blocs (Vittascience) › Explorer la carte » : dans un des trois langages, la première
  // rubrique le nomme, et il est déjà affiché à côté du titre.
  const rubriques = (meta.fil || '').split(SEPARATEUR).slice(langage ? 1 : 0);
  return {
    url: adresse(url),
    titre: meta.title,
    fil: rubriques.join(SEPARATEUR),
    langage,
    extrait: excerpt,
    sections: sections
      .filter((s) => s.url.includes('#') && s.title !== meta.title)
      .slice(0, nbSections)
      .map((s) => ({ url: adresse(s.url), titre: s.title })),
  };
}

/** Annonce du nombre de pages trouvées. */
export function annonce(nombre) {
  if (nombre === 0) return 'Aucune page trouvée';
  return nombre === 1 ? '1 page trouvée' : `${nombre} pages trouvées`;
}
