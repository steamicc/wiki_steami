// Extrait les programmes MicroPython des pages du wiki marqués pour les blocs :
// un bloc ```python ... blocs=<nom> ``` devient le programme <nom>.
//
// Le code est celui que la page affiche : on passe par listerBlocs
// (scripts/blocs-micropython.mjs), qui applique les plugins remark du build
// (file=, retrait de la docstring d'un programme du sample...).
//
// Usage : node scripts/blocs/extraire.mjs <dossier>   (écrit <dossier>/<nom>.py)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listerBlocs } from '../blocs-micropython.mjs';

const PAGES = 'docs/software/micropython';
const NOM_VALIDE = /^[a-z0-9-]+$/;
// Jeton blocs=<nom> du meta (valeur éventuellement entre guillemets).
const JETON_BLOCS = /(?:^|\s)blocs=(?:"([^"]*)"|'([^']*)'|(\S+))/;

function pagesMarkdown(dossier, racine) {
  const pages = [];
  const parcourir = (courant) => {
    for (const entree of fs.readdirSync(courant, { withFileTypes: true })) {
      const chemin = path.join(courant, entree.name);
      if (entree.isDirectory()) parcourir(chemin);
      else if (/\.mdx?$/.test(entree.name)) {
        pages.push({
          chemin: path.relative(racine, chemin).split(path.sep).join('/'),
          texte: fs.readFileSync(chemin, 'utf-8'),
        });
      }
    }
  };
  if (fs.existsSync(dossier)) parcourir(dossier);
  return pages.sort((a, b) => a.chemin.localeCompare(b.chemin));
}

/** Programmes marqués `blocs=<nom>` : [{ nom, page, code, empreinte }]. */
export async function extraireProgrammes(racine) {
  const pages = pagesMarkdown(path.join(racine, PAGES), racine);
  const programmes = new Map();
  for (const bloc of await listerBlocs(pages, racine)) {
    if (bloc.erreur) throw new Error(`${bloc.page} : ${bloc.erreur}`);
    const m = bloc.meta.match(JETON_BLOCS);
    if (!m) continue;
    const nom = m[1] ?? m[2] ?? m[3];
    const page = bloc.page.replace(/^docs\//, '');
    if (!NOM_VALIDE.test(nom)) {
      throw new Error(`nom de programme invalide « ${nom} » (${page}) : attendu [a-z0-9-]+`);
    }
    if (programmes.has(nom)) {
      throw new Error(`nom en double : « ${nom} » (${programmes.get(nom).page} et ${page})`);
    }
    const empreinte = crypto.createHash('sha256').update(bloc.code, 'utf-8').digest('hex');
    programmes.set(nom, { nom, page, code: bloc.code, empreinte });
  }
  return [...programmes.values()];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dossier = process.argv[2];
  if (!dossier) {
    console.error('Usage : node scripts/blocs/extraire.mjs <dossier>');
    process.exit(2);
  }
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  fs.mkdirSync(dossier, { recursive: true });
  for (const { nom, code } of await extraireProgrammes(site)) {
    fs.writeFileSync(path.join(dossier, `${nom}.py`), `${code}\n`);
  }
}
