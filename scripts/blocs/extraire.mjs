// Programmes en blocs du wiki : les samples de micropython-steami-sample cités
// par les pages Blocs (docs/software/blocs/**) avec <Blocs sample="<page>/<exemple>" alt="…" />.
//
// La source d'un sample est dans l'archive épinglée du sample
// (.external/micropython-steami-sample/examples/<page>/<exemple>/) :
// main-vittascience.py s'il existe (variante écrite pour les blocs), sinon
// main.py. Sa docstring de tête est retirée par la fonction qui la retire à
// l'affichage des pages (stripSampleDocstring de plugins/remark-code-file.js),
// puis la fin est rognée comme à l'affichage. L'exemption des blocs du sample
// (blocs-exemptes.txt) ne vaut que pour sa CI : un sample cité est toujours
// traité.
//
// Le commit de steamicc/interfaces (éditeur de blocs) est celui que le sample
// épingle dans son interfaces.json, à la racine de l'archive.
//
// Relève aussi les blocs isolés : <Bloc type="<type Blockly>" /> dans toutes
// les pages de docs/ (extraireBlocsIsoles), rendus par rendre-blocs.mjs.
//
// Usage : node scripts/blocs/extraire.mjs <dossier>
//   écrit <dossier>/<page>__<exemple>.py pour chaque sample cité.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createProcessor } from '@mdx-js/mdx';
import remarkFrontmatter from 'remark-frontmatter';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkComment from '@slorber/remark-comment';

const require = createRequire(import.meta.url);
const { stripSampleDocstring } = require('../../plugins/remark-code-file.js');
const { fichierBlocs, SAMPLE_VALIDE, fichierBloc, TYPE_VALIDE } = require('../../plugins/blocs.js');
const { unwrapMdxCodeBlocks, escapeMarkdownHeadingIds } = require('@docusaurus/utils');

const PAGES = 'docs/software/blocs';
// Pages où un bloc isolé peut être cité.
const DOCS = 'docs';
const SAMPLE = '.external/micropython-steami-sample';
// Par ordre de préférence.
const SOURCES = ['main-vittascience.py', 'main.py'];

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

/**
 * Valeurs de l'attribut `attribut` des éléments <`composant`> d'une page
 * (analysée comme le fait Docusaurus : une balise dans un bloc de code n'est pas
 * un élément). Valeur absente, non littérale ou refusée par `valide` : erreur
 * qui cite `exemple`.
 */
function attributsCites(page, composant, attribut, valide, exemple) {
  const processeur = createProcessor({
    format: 'mdx',
    remarkPlugins: [remarkFrontmatter, remarkDirective, remarkGfm, remarkComment],
  });
  const arbre = processeur.parse(escapeMarkdownHeadingIds(unwrapMdxCodeBlocks(page.texte)));
  const valeurs = [];
  const parcourir = (noeud) => {
    if (/^mdxJsx(Flow|Text)Element$/.test(noeud.type) && noeud.name === composant) {
      const trouve = noeud.attributes.find((a) => a.name === attribut);
      const ligne = noeud.position?.start.line;
      if (typeof trouve?.value !== 'string' || !valide.test(trouve.value)) {
        throw new Error(
          `${page.chemin}:${ligne} : <${composant}> sans attribut ${attribut}="…" valide (${exemple})`,
        );
      }
      valeurs.push(trouve.value);
    }
    for (const enfant of noeud.children ?? []) parcourir(enfant);
  };
  parcourir(arbre);
  return valeurs;
}

/** Valeurs de l'attribut sample des <Blocs> d'une page. */
function samplesCites(page) {
  return attributsCites(
    page,
    'Blocs',
    'sample',
    SAMPLE_VALIDE,
    'attendu "<page>/<exemple>" en minuscules, chiffres et tirets, ex. sample="carte/version"',
  );
}

/**
 * Programmes des samples cités par les pages Blocs, triés par sample :
 * [{ sample, fichier, page, source, code, empreinte }] (page : première page
 * qui le cite, sans docs/ ; source : main-vittascience.py ou main.py ;
 * empreinte : sha256 du code). Un sample cité sans source fait échouer.
 */
export async function extraireProgrammes(racine) {
  const programmes = new Map();
  for (const page of pagesMarkdown(path.join(racine, PAGES), racine)) {
    for (const sample of samplesCites(page)) {
      if (programmes.has(sample)) continue;
      const relatif = page.chemin.replace(/^docs\//, '');
      const dossier = `${SAMPLE}/examples/${sample}`;
      const source = SOURCES.find((f) => fs.existsSync(path.join(racine, dossier, f)));
      if (!source) {
        throw new Error(
          `${page.chemin} : <Blocs sample="${sample}"> : ${dossier}/main.py introuvable ` +
            "(sample renommé ou supprimé dans la release épinglée d'exemples-micropython-sample.json ? " +
            'sinon lancer npm run prebuild)',
        );
      }
      const chemin = `${dossier}/${source}`;
      const code = stripSampleDocstring(
        fs.readFileSync(path.join(racine, chemin), 'utf-8'),
        chemin,
      ).trimEnd();
      const empreinte = crypto.createHash('sha256').update(code, 'utf-8').digest('hex');
      programmes.set(sample, {
        sample,
        fichier: fichierBlocs(sample),
        page: relatif,
        source,
        code,
        empreinte,
      });
    }
  }
  return [...programmes.values()].sort((a, b) => a.sample.localeCompare(b.sample));
}

/**
 * Blocs isolés cités par les pages de docs/ avec <Bloc type="<type>" />, triés
 * par type : [{ type, fichier, page }] (fichier : bloc__<type> ; page : première
 * page qui le cite, sans docs/). Seules les pages qui contiennent « <Bloc » sont
 * analysées.
 */
export function extraireBlocsIsoles(racine) {
  const blocs = new Map();
  for (const page of pagesMarkdown(path.join(racine, DOCS), racine)) {
    if (!/<Bloc\b/.test(page.texte)) continue;
    const types = attributsCites(
      page,
      'Bloc',
      'type',
      TYPE_VALIDE,
      'attendu un type de bloc de l’éditeur, ex. type="sensors_steami_humidity"',
    );
    for (const type of types) {
      if (blocs.has(type)) continue;
      blocs.set(type, {
        type,
        fichier: fichierBloc(type),
        page: page.chemin.replace(/^docs\//, ''),
      });
    }
  }
  return [...blocs.values()].sort((a, b) => a.type.localeCompare(b.type));
}

/** Commit de steamicc/interfaces épinglé par le sample (interfaces.json de l'archive). */
export function lireCommitInterfaces(racine) {
  const chemin = path.join(racine, SAMPLE, 'interfaces.json');
  let commit;
  try {
    ({ commit } = JSON.parse(fs.readFileSync(chemin, 'utf-8')));
  } catch (err) {
    throw new Error(
      `${SAMPLE}/interfaces.json illisible (${err.message}) : lancer npm run prebuild`,
    );
  }
  if (typeof commit !== 'string' || !/^[0-9a-f]{40}$/.test(commit)) {
    throw new Error(`${SAMPLE}/interfaces.json : commit « ${commit} » invalide`);
  }
  return commit;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [commande, argument] = process.argv.slice(2);
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  if (commande === '--commit-interfaces') {
    console.log(lireCommitInterfaces(site));
  } else if (commande && !argument) {
    fs.mkdirSync(commande, { recursive: true });
    for (const { fichier, code } of await extraireProgrammes(site)) {
      fs.writeFileSync(path.join(commande, `${fichier}.py`), `${code}\n`);
    }
  } else {
    console.error('Usage : node scripts/blocs/extraire.mjs <dossier> | --commit-interfaces');
    process.exit(2);
  }
}
