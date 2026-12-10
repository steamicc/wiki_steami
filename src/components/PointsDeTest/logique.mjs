// Logique de <PointsDeTest> : quels points mettre en avant selon la section choisie et le
// texte cherché. Fonctions pures, testées par logique.test.mjs.

// Minuscules, sans accents ni espaces autour : « Régulateur » et « regulateur » se valent.
export function normaliser(texte) {
  return String(texte ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

// Le point correspond-il au texte cherché ? Un numéro complet (« TP5 ») désigne ce seul point ;
// sinon le texte est cherché dans le numéro, le signal et la description.
export function correspond(tp, info, recherche) {
  const r = normaliser(recherche);
  if (!r) return true;
  if (/^tp\d+$/.test(r)) return normaliser(tp) === r;
  return [tp, info?.signal, info?.description].some((champ) => normaliser(champ).includes(r));
}

function retenu(p, infos, { section, recherche }) {
  const info = infos[p.tp] ?? null;
  if (section && info?.section !== section) return false;
  return correspond(p.tp, info, recherche);
}

// Points d'une face, chacun avec sa fiche (ou null) et « actif » : retenu par le filtre.
export function pointsAffiches(points, infos, filtre) {
  return points.map((p) => ({ ...p, info: infos[p.tp] ?? null, actif: retenu(p, infos, filtre) }));
}

// Nombre de points retenus sur l'autre face (pour proposer d'y passer).
export function autreFace(points, infos, filtre) {
  return points.filter((p) => retenu(p, infos, filtre)).length;
}

// Point dont la fiche s'affiche : le survolé, sinon le choisi, à condition qu'il soit retenu
// par le filtre ; à défaut, le seul point retenu s'il n'y en a qu'un ; sinon aucun.
export function pointCourant(points, survol, choisi) {
  const actifs = points.filter((p) => p.actif);
  for (const tp of [survol, choisi]) {
    const p = actifs.find((a) => a.tp === tp);
    if (p) return p;
  }
  return actifs.length === 1 ? actifs[0] : null;
}
