// Logique pure du composant <Blocs> (testée dans logique.test.mjs).

export const ONGLETS = ['blocs', 'micropython'];

// Onglet ouvert au chargement : « Blocs », sauf lien #micropython.
export function ongletInitial(hash) {
  return hash === '#micropython' ? 'micropython' : 'blocs';
}

// Entrée du manifeste (données de plugins/blocs.js) et code du programme ; un
// nom absent fait échouer le build avec un message qui dit où le déclarer.
export function entreeDuManifeste(donnees, nom) {
  const entree = donnees?.manifeste?.[nom];
  if (!entree || typeof donnees.codes?.[nom] !== 'string') {
    throw new Error(
      `<Blocs programme="${nom}"> : « ${nom} » est absent de static/blocs/blocs.json (ou son .py manque).`,
    );
  }
  return { ...entree, code: donnees.codes[nom] };
}
