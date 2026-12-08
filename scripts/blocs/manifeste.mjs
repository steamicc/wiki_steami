// Manifeste des blocs (static/blocs/blocs.json) et fichiers publiés
// static/blocs/<nom>.py (code régénéré par Vittascience) et <nom>.svg (image
// des blocs).
//
// Le manifeste associe à chaque programme marqué `blocs=<nom>` la page qui le
// porte, l'empreinte (sha256) du code de la page et le commit de
// steamicc/interfaces qui a produit ses fichiers :
//   { "<nom>": { "page": "...", "empreinte": "<sha256>", "interfaces": "<commit>" } }
//
// Usage (appelé par scripts/blocs/generer.sh) :
//   node scripts/blocs/manifeste.mjs <dossier-de-travail> <commit-interfaces>
// Le dossier de travail contient rapport.json (rapport de py2vitta.py),
// vitta/<nom>_vitta.py (projets Vittascience) et svg/<nom>.svg (rendus).
// Écrit static/blocs/ et blocs-echecs.md (liste des échecs pour le corps de PR).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraireProgrammes } from './extraire.mjs';

const MANIFESTE = 'static/blocs/blocs.json';
const DOSSIER_BLOCS = 'static/blocs';
const ECHECS = 'blocs-echecs.md';

/** Raison de l'échec d'une entrée du rapport de py2vitta, ou null si elle a réussi. */
function raisonEchec(entree) {
  if (!entree) return 'absent du rapport de py2vitta';
  if (entree.error) return entree.error;
  if (entree.generic?.length) return `blocs génériques : ${entree.generic.join(' ; ')}`;
  if (entree.equal !== true) return 'code régénéré différent du code de la page';
  return null;
}

const trier = (objet) =>
  Object.fromEntries(
    Object.keys(objet)
      .sort()
      .map((cle) => [cle, objet[cle]]),
  );

/**
 * Nouveau manifeste à partir de l'ancien, des programmes extraits du wiki et du
 * rapport de py2vitta (entrées reconnues au nom de fichier `<nom>.py`).
 * Un programme en échec garde son ancienne entrée (s'il en avait une) et est
 * listé dans `echecs` ; une entrée dont le programme a disparu est retirée.
 * Les clés du manifeste sont triées.
 */
export function majManifeste(ancien, programmes, rapport, commit) {
  const parNom = new Map(rapport.map((e) => [path.basename(e.input, '.py'), e]));
  const manifeste = {};
  const echecs = [];
  for (const { nom, page, empreinte } of programmes) {
    const raison = raisonEchec(parNom.get(nom));
    if (raison === null) {
      manifeste[nom] = { page, empreinte, interfaces: commit };
    } else {
      echecs.push({ nom, raison });
      if (ancien[nom]) manifeste[nom] = ancien[nom];
    }
  }
  echecs.sort((a, b) => a.nom.localeCompare(b.nom));
  return { manifeste: trier(manifeste), echecs };
}

/** JSON du manifeste : clés triées, indentation de 2 espaces, fin de ligne finale. */
export function serialiserManifeste(manifeste) {
  return `${JSON.stringify(trier(manifeste), null, 2)}\n`;
}

/** Code d'un projet Vittascience (sortie de py2vitta) sans sa docstring d'en-tête. */
export function codeRegenere(projet) {
  const fin = projet.startsWith('"""\n') ? projet.indexOf('\n"""\n', 3) : -1;
  if (fin < 0) throw new Error('en-tête """…""" du projet Vittascience introuvable');
  return `${projet
    .slice(fin + 5)
    .replace(/^\n+/, '')
    .replace(/\n*$/, '')}\n`;
}

function lireJson(chemin, defaut) {
  return fs.existsSync(chemin) ? JSON.parse(fs.readFileSync(chemin, 'utf-8')) : defaut;
}

function texteEchecs(echecs, programmes) {
  if (echecs.length === 0) return 'Aucun programme en échec.\n';
  const pages = new Map(programmes.map((p) => [p.nom, p.page]));
  const lignes = echecs.map(
    ({ nom, raison }) => `- \`${nom}\` (\`${pages.get(nom)}\`) : ${raison.replace(/\s+/g, ' ')}`,
  );
  return (
    'Programmes en échec (ancienne version gardée s’il y en avait une) :\n\n' +
    `${lignes.join('\n')}\n`
  );
}

async function principal(travail, commit) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const programmes = await extraireProgrammes(site);
  const rapport = lireJson(path.join(travail, 'rapport.json'), []);
  // Un rendu SVG manquant fait échouer le programme comme une conversion ratée.
  for (const entree of rapport) {
    const nom = path.basename(entree.input, '.py');
    if (raisonEchec(entree) === null && !fs.existsSync(path.join(travail, 'svg', `${nom}.svg`))) {
      entree.error = 'rendu SVG impossible (render-blocks.mjs)';
    }
  }
  const cheminManifeste = path.join(site, MANIFESTE);
  const ancien = lireJson(cheminManifeste, {});
  const { manifeste, echecs } = majManifeste(ancien, programmes, rapport, commit);

  const dossier = path.join(site, DOSSIER_BLOCS);
  fs.mkdirSync(dossier, { recursive: true });
  const enEchec = new Set(echecs.map((e) => e.nom));
  for (const { nom } of programmes) {
    if (enEchec.has(nom)) continue;
    const projet = fs.readFileSync(path.join(travail, 'vitta', `${nom}_vitta.py`), 'utf-8');
    fs.writeFileSync(path.join(dossier, `${nom}.py`), codeRegenere(projet));
    fs.copyFileSync(path.join(travail, 'svg', `${nom}.svg`), path.join(dossier, `${nom}.svg`));
  }
  // Programme disparu des pages : ses fichiers partent avec son entrée.
  // Nom hors [a-z0-9-]+ (manifeste modifié à la main) : aucun fichier touché.
  for (const nom of Object.keys(ancien)) {
    if (nom in manifeste || !/^[a-z0-9-]+$/.test(nom)) continue;
    for (const ext of ['py', 'svg'])
      fs.rmSync(path.join(dossier, `${nom}.${ext}`), { force: true });
  }
  fs.writeFileSync(cheminManifeste, serialiserManifeste(manifeste));
  fs.writeFileSync(path.join(site, ECHECS), texteEchecs(echecs, programmes));

  console.log(
    `${programmes.length} programme(s), ${programmes.length - echecs.length} régénéré(s), ` +
      `${echecs.length} en échec`,
  );
  for (const { nom, raison } of echecs) console.log(`  échec ${nom} : ${raison}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [travail, commit] = process.argv.slice(2);
  if (!travail || !commit) {
    console.error(
      'Usage : node scripts/blocs/manifeste.mjs <dossier-de-travail> <commit-interfaces>',
    );
    process.exit(2);
  }
  await principal(travail, commit);
}
