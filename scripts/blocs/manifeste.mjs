// Manifeste des blocs (static/blocs/blocs.json) et fichiers publiés
// static/blocs/<page>__<exemple>.py (code régénéré par Vittascience) et
// <page>__<exemple>.svg (image des blocs).
//
// Le manifeste associe à chaque sample cité par <Blocs sample="<page>/<exemple>">
// la première page Blocs qui le cite, le fichier lu dans le sample
// (main-vittascience.py ou main.py), l'empreinte (sha256) de son code sans
// docstring et le commit de steamicc/interfaces qui a produit ses fichiers :
//   { "<page>/<exemple>": { "page": "...", "source": "main.py",
//                           "empreinte": "<sha256>", "interfaces": "<commit>" } }
//
// Usage (appelé par scripts/blocs/generer.sh), en deux temps :
//   node scripts/blocs/manifeste.mjs trier <dossier-de-travail> <commit-interfaces>
//     retire de <dossier-de-travail>/programmes/ les programmes inchangés (même
//     empreinte, même commit d'interfaces, fichiers présents) : ni conversion
//     ni rendu pour eux, leurs fichiers restent tels quels ;
//   node scripts/blocs/manifeste.mjs maj <dossier-de-travail> <commit-interfaces>
//     lit rapport.json (rapport de py2vitta.py), vitta/<fichier>_vitta.py
//     (projets Vittascience) et svg/<fichier>.svg (rendus), puis écrit
//     static/blocs/ et blocs-echecs.md (liste des échecs pour le corps de PR).
// `maj` sort avec le code 1 si tous les programmes cités (au moins un) sont
// en échec : c'est alors l'outillage qui est en panne (navigateur, py2vitta…).
// Dans GitHub Actions, chaque échec est aussi signalé par un ::warning::.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { extraireProgrammes } from './extraire.mjs';

const { fichierBlocs, SAMPLE_VALIDE } = createRequire(import.meta.url)('../../plugins/blocs.js');

const MANIFESTE = 'static/blocs/blocs.json';
const DOSSIER_BLOCS = 'static/blocs';
const ECHECS = 'blocs-echecs.md';

/** Raison de l'échec d'une entrée du rapport de py2vitta, ou null si elle a réussi. */
function raisonEchec(entree) {
  if (!entree) return 'absent du rapport de py2vitta';
  if (entree.error) return entree.error;
  if (entree.generic?.length) return `blocs génériques : ${entree.generic.join(' ; ')}`;
  if (entree.equal !== true) return 'code régénéré différent du code du sample';
  return null;
}

const trier = (objet) =>
  Object.fromEntries(
    Object.keys(objet)
      .sort()
      .map((cle) => [cle, objet[cle]]),
  );

/**
 * Samples inchangés depuis le manifeste `ancien` : même empreinte, même commit
 * d'interfaces, et `fichiersPresents(fichier)` vrai (<fichier>.py et
 * <fichier>.svg publiés). Ils ne sont ni reconvertis ni rendus.
 */
export function programmesInchanges(ancien, programmes, commit, fichiersPresents) {
  return new Set(
    programmes
      .filter(
        ({ sample, fichier, empreinte }) =>
          ancien[sample]?.empreinte === empreinte &&
          ancien[sample]?.interfaces === commit &&
          fichiersPresents(fichier),
      )
      .map(({ sample }) => sample),
  );
}

/**
 * Nouveau manifeste à partir de l'ancien, des programmes extraits du wiki et du
 * rapport de py2vitta (entrées reconnues au nom de fichier `<fichier>.py`).
 * Un sample de `inchanges` (voir programmesInchanges) garde son entrée sans
 * passer par le rapport. Un programme en échec garde son ancienne entrée (s'il
 * en avait une) et est listé dans `echecs` ; une entrée dont le sample n'est
 * plus cité est retirée. Les clés du manifeste sont triées.
 */
export function majManifeste(ancien, programmes, rapport, commit, inchanges = new Set()) {
  const parFichier = new Map(rapport.map((e) => [path.basename(e.input, '.py'), e]));
  const manifeste = {};
  const echecs = [];
  for (const { sample, fichier, page, source, empreinte } of programmes) {
    const raison = inchanges.has(sample) ? null : raisonEchec(parFichier.get(fichier));
    if (raison === null) {
      manifeste[sample] = { page, source, empreinte, interfaces: commit };
    } else {
      echecs.push({ sample, raison });
      if (ancien[sample]) manifeste[sample] = ancien[sample];
    }
  }
  echecs.sort((a, b) => a.sample.localeCompare(b.sample));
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
  const pages = new Map(programmes.map((p) => [p.sample, p.page]));
  const lignes = echecs.map(
    ({ sample, raison }) =>
      `- \`${sample}\` (\`${pages.get(sample)}\`) : ${raison.replace(/\s+/g, ' ')}`,
  );
  return (
    'Programmes en échec (ancienne version gardée s’il y en avait une) :\n\n' +
    `${lignes.join('\n')}\n`
  );
}

async function principal(action, travail, commit) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const programmes = await extraireProgrammes(site);
  const cheminManifeste = path.join(site, MANIFESTE);
  const ancien = lireJson(cheminManifeste, {});
  const dossier = path.join(site, DOSSIER_BLOCS);
  const inchanges = programmesInchanges(ancien, programmes, commit, (fichier) =>
    ['py', 'svg'].every((ext) => fs.existsSync(path.join(dossier, `${fichier}.${ext}`))),
  );

  if (action === 'trier') {
    for (const sample of inchanges) {
      fs.rmSync(path.join(travail, 'programmes', `${fichierBlocs(sample)}.py`));
    }
    console.log(`${inchanges.size} programme(s) inchangé(s) : ni conversion ni rendu`);
    return;
  }

  const rapport = lireJson(path.join(travail, 'rapport.json'), []);
  // Un rendu SVG manquant fait échouer le programme comme une conversion ratée.
  for (const entree of rapport) {
    const fichier = path.basename(entree.input, '.py');
    if (
      raisonEchec(entree) === null &&
      !fs.existsSync(path.join(travail, 'svg', `${fichier}.svg`))
    ) {
      entree.error = 'rendu SVG impossible (render-blocks.mjs)';
    }
  }
  const { manifeste, echecs } = majManifeste(ancien, programmes, rapport, commit, inchanges);

  fs.mkdirSync(dossier, { recursive: true });
  const enEchec = new Set(echecs.map((e) => e.sample));
  for (const { sample, fichier } of programmes) {
    if (enEchec.has(sample) || inchanges.has(sample)) continue;
    const projet = fs.readFileSync(path.join(travail, 'vitta', `${fichier}_vitta.py`), 'utf-8');
    fs.writeFileSync(path.join(dossier, `${fichier}.py`), codeRegenere(projet));
    fs.copyFileSync(
      path.join(travail, 'svg', `${fichier}.svg`),
      path.join(dossier, `${fichier}.svg`),
    );
  }
  // Sample qui n'est plus cité : ses fichiers partent avec son entrée.
  // Clé hors <page>/<exemple> (manifeste modifié à la main) : aucun fichier touché.
  for (const sample of Object.keys(ancien)) {
    if (sample in manifeste || !SAMPLE_VALIDE.test(sample)) continue;
    for (const ext of ['py', 'svg']) {
      fs.rmSync(path.join(dossier, `${fichierBlocs(sample)}.${ext}`), { force: true });
    }
  }
  fs.writeFileSync(cheminManifeste, serialiserManifeste(manifeste));
  fs.writeFileSync(path.join(site, ECHECS), texteEchecs(echecs, programmes));

  console.log(
    `${programmes.length} programme(s) : ${inchanges.size} inchangé(s), ` +
      `${programmes.length - inchanges.size - echecs.length} régénéré(s), ${echecs.length} en échec`,
  );
  const actions = process.env.GITHUB_ACTIONS === 'true';
  for (const { sample, raison } of echecs) {
    const ligne = `échec ${sample} : ${raison.replace(/\s+/g, ' ')}`;
    console.log(actions ? `::warning::Blocs : ${ligne}` : `  ${ligne}`);
  }
  if (programmes.length > 0 && echecs.length === programmes.length) {
    console.error(
      'Erreur : tous les programmes cités sont en échec, outillage en panne ? (voir blocs-echecs.md)',
    );
    process.exitCode = 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [action, travail, commit] = process.argv.slice(2);
  if (!['trier', 'maj'].includes(action) || !travail || !commit) {
    console.error(
      'Usage : node scripts/blocs/manifeste.mjs trier|maj <dossier-de-travail> <commit-interfaces>',
    );
    process.exit(2);
  }
  await principal(action, travail, commit);
}
