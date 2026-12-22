// Les pages adaptées des fiches I-Novmicro du Wiki@LAB suivent-elles la dernière version
// de leur fiche ? scripts/fiches-lab.json donne, pour chaque fiche, la page du wiki et la
// version reprise (l'empreinte git du fichier). Le script compare ces empreintes à celles
// du dépôt du LAB et écrit la liste des fiches modifiées, en Markdown.
//
// Après avoir relu une fiche et mis la page à jour, noter sa nouvelle empreinte dans
// scripts/fiches-lab.json.
//
// Lancer : node scripts/suivre-fiches-lab.mjs   (sortie vide : tout est à jour)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEPOT = 'LabAixBidouille/wikilab';
const DOSSIER = 'site/docs/inovmicro-exao';

/**
 * suivies : contenu de fiches-lab.json ; fichiers : [{ name, sha }] du dossier du LAB.
 * Rend les fiches modifiées ou disparues : [{ fiche, page, version, actuelle }].
 */
export function comparer(suivies, fichiers) {
  const actuelles = new Map(fichiers.map((f) => [f.name.replace(/\.md$/, ''), f.sha]));
  return Object.entries(suivies)
    .filter(([fiche, { version }]) => actuelles.get(fiche) !== version)
    .map(([fiche, { page, version }]) => ({
      fiche,
      page,
      version,
      actuelle: actuelles.get(fiche) || null,
    }));
}

export function rapport(ecarts) {
  if (!ecarts.length) return '';
  const lignes = ecarts.map(({ fiche, page, actuelle }) =>
    actuelle
      ? `- [\`${fiche}\`](https://github.com/${DEPOT}/commits/main/${DOSSIER}/${fiche}.md) → \`${page}\`, empreinte actuelle \`${actuelle}\``
      : `- \`${fiche}\` → \`${page}\` : la fiche n'existe plus sous ce nom`,
  );
  return [
    'Des fiches I-Novmicro du Wiki@LAB ont changé depuis leur adaptation dans ce wiki :',
    '',
    ...lignes,
    '',
    'Relire chaque changement, le reporter dans les pages concernées (trois langages) s’il le faut, puis noter la nouvelle empreinte dans `scripts/fiches-lab.json`.',
  ].join('\n');
}

async function principal() {
  const racine = path.dirname(fileURLToPath(import.meta.url));
  const suivies = JSON.parse(fs.readFileSync(path.join(racine, 'fiches-lab.json'), 'utf-8'));
  const jeton = process.env.GITHUB_TOKEN;
  const reponse = await fetch(`https://api.github.com/repos/${DEPOT}/contents/${DOSSIER}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(jeton && { Authorization: `Bearer ${jeton}` }),
    },
  });
  if (!reponse.ok) throw new Error(`GitHub a répondu ${reponse.status}`);
  const texte = rapport(comparer(suivies, await reponse.json()));
  if (texte) console.log(texte);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await principal();
