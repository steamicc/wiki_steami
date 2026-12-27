// Rapport de parité MicroPython / Arduino.
//
// Apparie les pages de docs/software/micropython/ et docs/software/arduino/
// par chemin relatif, compare pour chaque paire les sections (titres ## et ###)
// et les fonctions appelées dans le code. Les pages de docs/software/blocs/
// (Vittascience) sont seulement reliées à leurs jumelles. Écrit ensuite :
//   - docs/software/parite.md, page du wiki hors menu (générée, ignorée par git) ;
//   - src/data/jumelles.json, lu par le sélecteur BasculeLangage : pour chaque
//     page, l'adresse de ses jumelles dans les autres langages et leurs ancres sûres ;
//   - un résumé dans $GITHUB_STEP_SUMMARY, seulement avec PARITE_RESUME=1
//     (étape « Build site » de build.yml) et une seule fois par étape.
//
// Un écart n'est jamais une erreur : le script sort toujours en 0, même si ses
// dépendances manquent (chargées à la première utilisation, dans le try). Une
// panne est signalée dans le journal et, sous GitHub Actions, par une
// annotation « ::warning title=parite:: », une fois par étape. Il ne lie
// que des pages qu'il vient de lire et des ancres dont il connaît l'identifiant
// exact (calculé comme Docusaurus), pour ne jamais casser le build.
//
// Lancer : node scripts/parite.mjs [--site <racine du wiki>]
// (dernière étape de npm run prebuild, après la récupération de .external/).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);

// Dépendances chargées à la première utilisation : une dépendance absente
// lève une erreur dans le try du script au lieu d'empêcher son chargement.
let deps = null;
function dependances() {
  if (!deps) {
    const { createSlugger, parseMarkdownHeadingId } = require('@docusaurus/utils');
    const {
      resolveAllowedPath,
      stripSampleHeader,
    } = require('@steamicc/docusaurus-steami/remark/code-file');
    deps = {
      createSlugger,
      parseMarkdownHeadingId,
      yaml: require('js-yaml'),
      resolveAllowedPath,
      stripSampleHeader,
    };
  }
  return deps;
}

export const LANGAGES = ['micropython', 'arduino'];
// Langages du sélecteur : les deux du rapport, plus les blocs (Vittascience),
// dont les pages n'ont pas de code à comparer mais ont des jumelles.
export const LANGAGES_SELECTEUR = ['micropython', 'arduino', 'blocs'];
const NOMS_LANGAGES = { micropython: 'MicroPython', arduino: 'Arduino', blocs: 'Blocs' };

// Petits mots ignorés pour rapprocher deux titres écrits autrement.
const MOTS_VIDES = new Set([
  'et',
  'de',
  'la',
  'le',
  'les',
  'des',
  'du',
  'en',
  'a',
  'au',
  'aux',
  'l',
  'd',
]);

// Mots qui désignent la même chose d'un langage à l'autre, vers le mot de la
// page MicroPython : « pilote » et « driver », « expandeur » et « extenseur ».
const SYNONYMES = {
  driver: 'pilote',
  drivers: 'pilotes',
  extenseur: 'expandeur',
  extenseurs: 'expandeurs',
  steamiscreen: 'screen',
};

// Langages des blocs de code dont les fonctions sont comparées.
const LANGAGES_CODE = new Set(['python', 'py', 'micropython', 'cpp', 'c', 'c++', 'arduino', 'ino']);

// Mots du langage et fonctions standard : jamais signalés comme écarts.
export const EXCLUSIONS = [
  // Python
  'print',
  'range',
  'len',
  'int',
  'float',
  'str',
  'bool',
  'abs',
  'min',
  'max',
  'round',
  'sleep',
  'sleep_ms',
  'sleep_us',
  'ticks_ms',
  'ticks_us',
  'ticks_diff',
  'def',
  'elif',
  'not',
  'and',
  'or',
  'in',
  'return',
  'lambda',
  'assert',
  // Fonctions natives de Python, ajoutées après le premier rapport
  'format',
  'hex',
  'bytes',
  'bytearray',
  'enumerate',
  'sorted',
  'type',
  'open',
  'items',
  'get',
  'append',
  'pop',
  'rstrip',
  'decode',
  'isnan',
  'SystemExit',
  // micropython.const() : constante calculée à la compilation
  'const',
  // Bus et broches : module machine d'un côté, Wire et SPI de l'autre
  'I2C',
  'SPI',
  'Pin',
  'Wire',
  // C / C++ / Arduino
  'snprintf',
  'lroundf',
  'setup',
  'loop',
  'delay',
  'delayMicroseconds',
  'millis',
  'micros',
  'begin',
  'Serial',
  'println',
  'printf',
  'F',
  'sizeof',
  'switch',
  // Communs
  'if',
  'for',
  'while',
];

// ---------------------------------------------------------------------------
// Lecture des pages

/** Sépare le front matter (objet) du corps d'une page. */
export function lireFrontMatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { frontMatter: {}, corps: md };
  // Hors du try : une dépendance absente doit remonter, pas passer pour un
  // front matter illisible.
  const { yaml } = dependances();
  let frontMatter = {};
  try {
    frontMatter = yaml.load(m[1]) || {};
  } catch {
    frontMatter = {};
  }
  return { frontMatter, corps: md.slice(m[0].length) };
}

/**
 * Découpe le corps d'une page en lignes hors code et en blocs de code clôturés.
 * Renvoie { lignes: string[], blocs: [{ langage, meta, contenu }] }.
 */
function decouper(md) {
  const lignes = [];
  const blocs = [];
  let bloc = null;
  for (const ligne of md.split(/\r?\n/)) {
    if (bloc) {
      const fin = ligne.match(/^\s*(`{3,}|~{3,})\s*$/);
      if (fin && fin[1][0] === bloc.clotureCar && fin[1].length >= bloc.clotureLong) {
        blocs.push({ langage: bloc.langage, meta: bloc.meta, contenu: bloc.contenu.join('\n') });
        bloc = null;
      } else {
        bloc.contenu.push(ligne.slice(Math.min(bloc.retrait, ligne.search(/\S|$/))));
      }
      continue;
    }
    const debut = ligne.match(/^(\s*)(`{3,}|~{3,})\s*([^\s`]*)\s*(.*)$/);
    if (debut) {
      bloc = {
        retrait: debut[1].length,
        clotureCar: debut[2][0],
        clotureLong: debut[2].length,
        langage: debut[3].toLowerCase(),
        meta: debut[4],
        contenu: [],
      };
      continue;
    }
    lignes.push(ligne);
  }
  return { lignes, blocs };
}

// Caractères qui rendent incertain l'identifiant calculé d'un titre (JSX,
// lien, emphase, échappement) : un tel titre n'est jamais lié.
const DOUTEUX = /[<>{}[\]*_\\&]/;

/**
 * Titres de la page, dans l'ordre, avec l'identifiant que Docusaurus leur
 * donne : [{ niveau, titre, id, sure }]. `sure` est faux quand le titre porte
 * une syntaxe dont le texte affiché est incertain.
 */
export function ancresPage(md) {
  const { createSlugger, parseMarkdownHeadingId } = dependances();
  const { corps } = lireFrontMatter(md);
  const slugger = createSlugger();
  const ancres = [];
  for (const ligne of decouper(corps).lignes) {
    const m = ligne.match(/^ {0,3}(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/);
    if (!m) continue;
    const { text, id } = parseMarkdownHeadingId(m[2]);
    const titre = text.trim();
    if (id) {
      ancres.push({
        niveau: m[1].length,
        titre,
        id: slugger.slug(id, { maintainCase: true }),
        sure: true,
      });
      continue;
    }
    const horsCode = titre.replace(/`[^`]*`/g, '');
    const texte = titre.replace(/`([^`]*)`/g, '$1');
    ancres.push({
      niveau: m[1].length,
      titre,
      id: slugger.slug(texte),
      sure: !DOUTEUX.test(horsCode),
    });
  }
  return ancres;
}

// ---------------------------------------------------------------------------
// Appariement

function pagesDe(dossier) {
  if (!fs.existsSync(dossier)) return [];
  const pages = [];
  for (const entree of fs.readdirSync(dossier, { recursive: true, withFileTypes: true })) {
    if (!entree.isFile() || !/\.mdx?$/.test(entree.name)) continue;
    const parent = entree.parentPath ?? entree.path;
    pages.push(path.relative(dossier, path.join(parent, entree.name)).split(path.sep).join('/'));
  }
  return pages.sort();
}

function voulueSeule(fichier) {
  const { frontMatter } = lireFrontMatter(fs.readFileSync(fichier, 'utf-8'));
  return frontMatter.jumelle === 'aucune';
}

/**
 * Apparie les pages des deux langages par chemin relatif sous
 * `racineDocs/<langage>/`, dossier exemples/ compris. Les pages
 * `jumelle: aucune` vont dans `voulues`.
 */
export function apparier(racineDocs) {
  const pages = {};
  const voulues = { micropython: [], arduino: [] };
  for (const langage of LANGAGES) {
    pages[langage] = [];
    for (const relatif of pagesDe(path.join(racineDocs, langage))) {
      if (voulueSeule(path.join(racineDocs, langage, relatif))) {
        voulues[langage].push(relatif);
      } else {
        pages[langage].push(relatif);
      }
    }
  }
  const arduino = new Set(pages.arduino);
  const micropython = new Set(pages.micropython);
  const paires = pages.micropython
    .filter((relatif) => arduino.has(relatif))
    .map((relatif) => ({ micropython: relatif, arduino: relatif }));
  const seules = {
    micropython: pages.micropython.filter((relatif) => !arduino.has(relatif)),
    arduino: pages.arduino.filter((relatif) => !micropython.has(relatif)),
  };
  return { paires, seules, voulues };
}

/**
 * Pages de chaque langage du sélecteur (chemin relatif sous
 * `racineDocs/<langage>/`). `jumelle: aucune` ne vaut que pour la paire
 * MicroPython / Arduino du rapport : une telle page garde sa jumelle en blocs.
 */
export function pagesSelecteur(racineDocs) {
  const pages = {};
  for (const langage of LANGAGES_SELECTEUR)
    pages[langage] = pagesDe(path.join(racineDocs, langage));
  return pages;
}

// ---------------------------------------------------------------------------
// Sections

/** Minuscules, sans accents ni ponctuation, espaces simples. */
export function normaliserTitre(texte) {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'\s/_-]+/g, ' ')
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Mots significatifs d'un titre (sans « et », « de », « la »…). */
export function motsTitre(texte) {
  return new Set(
    normaliserTitre(texte)
      .split(' ')
      .filter((mot) => mot && !MOTS_VIDES.has(mot))
      .map((mot) => SYNONYMES[mot] ?? mot),
  );
}

function memesMots(a, b) {
  if (a.size === 0 || a.size !== b.size) return false;
  for (const mot of a) if (!b.has(mot)) return false;
  return true;
}

function sectionsDe(md) {
  return ancresPage(md)
    .filter((a) => a.niveau === 2 || a.niveau === 3)
    .map(({ titre, id, sure }) => ({ titre, ancre: id, sure }));
}

/**
 * Compare les sections (## et ###) de deux pages. `seulesA` et `seulesB` sont
 * les titres déclarés présents d'un seul côté (`parite_sections_seules`).
 */
export function comparerSections(mdA, mdB, seulesA = [], seulesB = []) {
  const sectionsA = sectionsDe(mdA);
  const restantesB = sectionsDe(mdB);
  const communes = [];
  const nonTrouvees = [];

  // Deux passes : titres normalisés égaux d'abord, mêmes mots ensuite, pour
  // qu'un titre exact ne soit pas pris par un rapprochement plus lâche.
  const passes = [
    (a, b) => normaliserTitre(a.titre) === normaliserTitre(b.titre),
    (a, b) => memesMots(motsTitre(a.titre), motsTitre(b.titre)),
  ];
  let restantesA = sectionsA;
  for (const egales of passes) {
    nonTrouvees.length = 0;
    for (const a of restantesA) {
      const i = restantesB.findIndex((b) => egales(a, b));
      if (i === -1) {
        nonTrouvees.push(a);
        continue;
      }
      const [b] = restantesB.splice(i, 1);
      communes.push({ a: a.titre, b: b.titre, ancreA: a.ancre, ancreB: b.ancre });
    }
    restantesA = [...nonTrouvees];
  }

  const declarees = (liste) => new Set(liste.map(normaliserTitre));
  const vouluesA = declarees(seulesA);
  const vouluesB = declarees(seulesB);
  const voulues = [];
  const trier = (sections, voulue, cote) =>
    sections.filter((s) => {
      if (!voulue.has(normaliserTitre(s.titre))) return true;
      voulues.push({ cote, ...s });
      return false;
    });
  const seulementA = trier(restantesA, vouluesA, 'a');
  const seulementB = trier(restantesB, vouluesB, 'b');
  return { communes, seulementA, seulementB, voulues };
}

// ---------------------------------------------------------------------------
// Fonctions

/** Nom de fonction rapproché entre conventions : minuscules, sans `_`. */
export function nomFonction(identifiant) {
  return identifiant.replace(/_/g, '').toLowerCase();
}

function nettoyerCode(code) {
  return code
    .replace(/("""|''')[\s\S]*?\1/g, ' ')
    .replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, '""')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(?:#|\/\/).*$/gm, '');
}

// Types de base du C et d'Arduino : `void afficherCap(`, `int compter(`… sont
// des définitions de la page, pas des appels.
const TYPES_C =
  'void|bool|boolean|int|long|short|char|float|double|byte|word|size_t|auto|u?int(?:8|16|32|64)_t';
// Types qui commencent par une majuscule sans être une classe de la bibliothèque.
const TYPES_STANDARD = new Set(['String']);

// `Type nom(`, `Type nom;`, `Type nom =`… en début de ligne : définition d'une
// fonction ou déclaration d'un objet. Le type est un type C ou une classe.
const DECLARATION = new RegExp(
  '^[ \\t]*(?:(?:static|inline|const|constexpr|volatile|unsigned|signed|extern)\\s+)*' +
    `(${TYPES_C}|[A-Z]\\w*(?:::\\w+)*)(?:<[^>\\n]*>)?[ \\t*&]+([A-Za-z_]\\w*)\\s*[(;={[,]`,
  'gm',
);

/**
 * Identifiants du code : `definis` (fonctions et objets définis dans la page),
 * `classes` (noms d'origine : constructeurs appelés, types déclarés, `class X`)
 * et `appels` (noms d'origine suivis de `(`).
 */
function identifiants(code) {
  const propre = nettoyerCode(code);
  const definis = new Set();
  const classes = new Set();
  for (const m of propre.matchAll(/\bdef\s+([A-Za-z_]\w*)/g)) definis.add(m[1]);
  for (const m of propre.matchAll(/\bclass\s+([A-Za-z_]\w*)/g)) classes.add(m[1]);
  for (const m of propre.matchAll(DECLARATION)) {
    definis.add(m[2]);
    if (/^[A-Z]/.test(m[1]) && !TYPES_STANDARD.has(m[1])) classes.add(m[1].split('::')[0]);
  }
  const appels = [];
  for (const m of propre.matchAll(/(?<![\w])([A-Za-z_]\w*)\s*\(/g)) {
    const nom = m[1];
    // Un nom à majuscule appelé seul ou après un point (`BME280(`,
    // `bluetooth.UUID(`, `aioble.Service(`) : un constructeur. Après `::`
    // (`A::Nom(`), c'est un appel ; un nom en minuscule reste une méthode.
    const avant = propre[m.index - 1] ?? '';
    const constructeur = avant !== ':';
    if (constructeur && TYPES_STANDARD.has(nom)) continue;
    if (constructeur && /^[A-Z]/.test(nom)) classes.add(nom);
    else appels.push(nom);
  }
  return { definis, classes, appels };
}

function fonctionsDe(code, exclusions) {
  const { definis, classes, appels } = identifiants(code);
  const noms = new Set();
  for (const nom of appels) {
    if (definis.has(nom) || classes.has(nom)) continue;
    const normalise = nomFonction(nom);
    if (!exclusions.has(normalise)) noms.add(normalise);
  }
  return noms;
}

/**
 * Fonctions appelées (`nom(`) d'un seul côté ou des deux, noms rapprochés. Les
 * fonctions et objets définis dans le code de la page et les classes n'en
 * font pas partie.
 */
export function comparerFonctions(codeA, codeB, exclusions = EXCLUSIONS) {
  const exclus = new Set(exclusions.map(nomFonction));
  const a = fonctionsDe(codeA, exclus);
  const b = fonctionsDe(codeB, exclus);
  return {
    communes: [...a].filter((nom) => b.has(nom)).sort(),
    seulementA: [...a].filter((nom) => !b.has(nom)).sort(),
    seulementB: [...b].filter((nom) => !a.has(nom)).sort(),
  };
}

/**
 * Nom de classe rapproché : sans le préfixe `Steami` des classes Arduino
 * (`SteamiBME280` → `BME280`), puis comme un nom de fonction.
 */
export function nomClasse(identifiant) {
  return nomFonction(identifiant.replace(/^Steami(?=[A-Z0-9_])/, ''));
}

// Classes d'un code : nom rapproché → premier nom d'origine rencontré.
function classesDe(code, exclusions) {
  const classes = new Map();
  for (const nom of identifiants(code).classes) {
    if (exclusions.has(nomFonction(nom))) continue;
    const normalise = nomClasse(nom);
    if (!classes.has(normalise)) classes.set(normalise, nom);
  }
  return classes;
}

/**
 * Classes citées (constructeurs, objets déclarés, `class X`) d'un seul côté ou
 * des deux. Les communes sont données sous leur nom rapproché, les autres sous
 * leur nom d'origine.
 */
export function comparerClasses(codeA, codeB, exclusions = EXCLUSIONS) {
  const exclus = new Set(exclusions.map(nomFonction));
  const a = classesDe(codeA, exclus);
  const b = classesDe(codeB, exclus);
  const seules = (x, y) =>
    [...x]
      .filter(([nom]) => !y.has(nom))
      .map(([, origine]) => origine)
      .sort();
  return {
    communes: [...a.keys()].filter((nom) => b.has(nom)).sort(),
    seulementA: seules(a, b),
    seulementB: seules(b, a),
  };
}

/**
 * Code d'une page : ses blocs Python ou C++, plus le contenu des blocs `file=`
 * résolus comme remark/code-file du paquet commun (relatifs à la racine du wiki).
 * Un fichier absent ou refusé va dans `nonLus`, sans exception.
 */
export function lireCode(_cheminPage, md, racineSite = process.cwd()) {
  const morceaux = [];
  const nonLus = [];
  for (const bloc of decouper(lireFrontMatter(md).corps).blocs) {
    if (!LANGAGES_CODE.has(bloc.langage)) continue;
    const fichier = bloc.meta.match(/(?:^|\s)file=(\S+)/);
    if (!fichier) {
      morceaux.push(bloc.contenu);
      continue;
    }
    const { resolveAllowedPath, stripSampleHeader } = dependances();
    try {
      const absolu = resolveAllowedPath(fichier[1], racineSite, 'parite');
      morceaux.push(
        stripSampleHeader(fs.readFileSync(absolu, 'utf-8'), path.normalize(fichier[1])),
      );
    } catch {
      nonLus.push(fichier[1]);
    }
  }
  return { code: morceaux.join('\n'), nonLus };
}

// ---------------------------------------------------------------------------
// Sorties

/** Adresse de la page : …/capteurs/index.md → /docs/software/<langage>/capteurs. */
export function adressePage(langage, relatif) {
  const sansExt = relatif.replace(/\.mdx?$/, '');
  const chemin = sansExt === 'index' ? '' : sansExt.replace(/\/index$/, '');
  return `/docs/software/${langage}${chemin ? `/${chemin}` : ''}`;
}

// Texte d'un titre dans une page MDX : échappe la syntaxe hors code en ligne.
function texteMd(titre) {
  return titre
    .split(/(`[^`]*`)/)
    .map((morceau, i) => (i % 2 ? morceau : morceau.replace(/([\\*_[\]<>{}|])/g, '\\$1')))
    .join('');
}

function lienPage(langage, relatif, texte = relatif) {
  return `[${texteMd(texte)}](./${langage}/${relatif})`;
}

function lienSection(langage, relatif, section) {
  if (!section.sure) return texteMd(section.titre);
  return `[${texteMd(section.titre)}](./${langage}/${relatif}#${section.ancre})`;
}

function analyser(site) {
  const racineDocs = path.join(site, 'docs', 'software');
  const appariement = apparier(racineDocs);
  const lire = (langage, relatif) =>
    fs.readFileSync(path.join(racineDocs, langage, relatif), 'utf-8');

  const paires = appariement.paires.map(({ micropython, arduino }) => {
    const mdA = lire('micropython', micropython);
    const mdB = lire('arduino', arduino);
    const seules = (md) =>
      [].concat(lireFrontMatter(md).frontMatter.parite_sections_seules ?? []).map(String);
    const sections = comparerSections(mdA, mdB, seules(mdA), seules(mdB));
    const codeA = lireCode(`docs/software/micropython/${micropython}`, mdA, site);
    const codeB = lireCode(`docs/software/arduino/${arduino}`, mdB, site);
    const fonctions = comparerFonctions(codeA.code, codeB.code, EXCLUSIONS);
    const classes = comparerClasses(codeA.code, codeB.code, EXCLUSIONS);
    return {
      micropython,
      arduino,
      ancresA: ancresPage(mdA),
      ancresB: ancresPage(mdB),
      sections,
      fonctions,
      classes,
      nonLus: { micropython: codeA.nonLus, arduino: codeB.nonLus },
    };
  });
  const pages = pagesSelecteur(racineDocs);
  const ancres = {};
  for (const langage of LANGAGES_SELECTEUR) {
    ancres[langage] = {};
    for (const relatif of pages[langage])
      ancres[langage][relatif] = ancresPage(lire(langage, relatif));
  }
  return { ...appariement, paires, selecteur: { pages, ancres } };
}

function avecEcart(p) {
  return (
    p.sections.seulementA.length +
      p.sections.seulementB.length +
      p.fonctions.seulementA.length +
      p.fonctions.seulementB.length +
      p.classes.seulementA.length +
      p.classes.seulementB.length +
      p.nonLus.micropython.length +
      p.nonLus.arduino.length >
    0
  );
}

export function totaux(analyse) {
  const somme = (f) => analyse.paires.reduce((n, p) => n + f(p), 0);
  return {
    paires: analyse.paires.length,
    pairesAvecEcart: analyse.paires.filter(avecEcart).length,
    seulesMicropython: analyse.seules.micropython.length,
    seulesArduino: analyse.seules.arduino.length,
    voulues: analyse.voulues.micropython.length + analyse.voulues.arduino.length,
    sectionsSeules: somme((p) => p.sections.seulementA.length + p.sections.seulementB.length),
    sectionsVoulues: somme((p) => p.sections.voulues.length),
    fonctionsSeules: somme((p) => p.fonctions.seulementA.length + p.fonctions.seulementB.length),
    classesSeules: somme((p) => p.classes.seulementA.length + p.classes.seulementB.length),
    nonLus: somme((p) => p.nonLus.micropython.length + p.nonLus.arduino.length),
  };
}

function tableauTotaux(t) {
  return [
    '| Mesure | Nombre |',
    '| --- | --- |',
    `| Paires de pages jumelles | ${t.paires} |`,
    `| Paires avec au moins un écart | ${t.pairesAvecEcart} |`,
    `| Pages MicroPython sans jumelle | ${t.seulesMicropython} |`,
    `| Pages Arduino sans jumelle | ${t.seulesArduino} |`,
    `| Pages voulues sans jumelle | ${t.voulues} |`,
    `| Sections présentes d'un seul côté | ${t.sectionsSeules} |`,
    `| Sections voulues d'un seul côté | ${t.sectionsVoulues} |`,
    `| Fonctions citées d'un seul côté | ${t.fonctionsSeules} |`,
    `| Classes citées d'un seul côté | ${t.classesSeules} |`,
    `| Fichiers de code non lus | ${t.nonLus} |`,
  ];
}

function listePages(langage, pages) {
  return pages.length ? pages.map((relatif) => `- ${lienPage(langage, relatif)}`) : ['Aucune.'];
}

function fonctionsMd(noms) {
  return noms.map((nom) => `\`${nom}\``).join(', ');
}

export function pageRapport(analyse) {
  const t = totaux(analyse);
  const l = [
    '---',
    'title: Parité MicroPython / Arduino',
    'description: Écarts entre les pages MicroPython et Arduino du wiki, calculés à chaque build.',
    'unlisted: true',
    '---',
    '',
    '<!-- Page générée par scripts/parite.mjs à chaque build : ne pas la modifier à la main. -->',
    '',
    '# Parité MicroPython / Arduino',
    '',
    'Cette page compare les pages MicroPython et Arduino du wiki qui portent le même chemin. ' +
      "Elle est recalculée à chaque build. Un écart n'est pas une erreur : il signale une section " +
      'ou une fonction présente dans un seul langage, à vérifier. Les fonctions définies dans ' +
      'le code de la page ne sont pas comparées ; les classes sont comparées à part, sans le ' +
      'préfixe `Steami` des classes Arduino.',
    '',
    '## Totaux',
    '',
    ...tableauTotaux(t),
    '',
    '## Pages sans jumelle',
    '',
    '### Seulement en MicroPython',
    '',
    ...listePages('micropython', analyse.seules.micropython),
    '',
    '### Seulement en Arduino',
    '',
    ...listePages('arduino', analyse.seules.arduino),
    '',
    '### Voulues sans jumelle',
    '',
    'Pages marquées `jumelle: aucune` dans leur front matter.',
    '',
    ...[
      ...analyse.voulues.micropython.map((r) => `- MicroPython : ${lienPage('micropython', r)}`),
      ...analyse.voulues.arduino.map((r) => `- Arduino : ${lienPage('arduino', r)}`),
    ],
    ...(t.voulues ? [] : ['Aucune.']),
    '',
    '## Paires avec des écarts',
    '',
  ];

  const ecarts = analyse.paires.filter(avecEcart);
  if (!ecarts.length) l.push('Aucune.', '');
  for (const p of ecarts) {
    l.push(`### ${texteMd(p.micropython.replace(/\.mdx?$/, ''))}`, '');
    l.push(
      `${lienPage('micropython', p.micropython, 'MicroPython')} · ${lienPage('arduino', p.arduino, 'Arduino')}. ` +
        `Sections communes : ${p.sections.communes.length}, fonctions communes : ${p.fonctions.communes.length}, ` +
        `classes communes : ${p.classes.communes.length}.`,
      '',
    );
    const lignes = [];
    if (p.sections.seulementA.length)
      lignes.push(
        `- Sections seulement en MicroPython : ${p.sections.seulementA.map((s) => lienSection('micropython', p.micropython, s)).join(' ; ')}`,
      );
    if (p.sections.seulementB.length)
      lignes.push(
        `- Sections seulement en Arduino : ${p.sections.seulementB.map((s) => lienSection('arduino', p.arduino, s)).join(' ; ')}`,
      );
    if (p.fonctions.seulementA.length)
      lignes.push(`- Fonctions seulement en MicroPython : ${fonctionsMd(p.fonctions.seulementA)}`);
    if (p.fonctions.seulementB.length)
      lignes.push(`- Fonctions seulement en Arduino : ${fonctionsMd(p.fonctions.seulementB)}`);
    if (p.classes.seulementA.length)
      lignes.push(`- Classes seulement en MicroPython : ${fonctionsMd(p.classes.seulementA)}`);
    if (p.classes.seulementB.length)
      lignes.push(`- Classes seulement en Arduino : ${fonctionsMd(p.classes.seulementB)}`);
    for (const langage of LANGAGES)
      if (p.nonLus[langage].length)
        lignes.push(
          `- Fichiers de code non lus (${NOMS_LANGAGES[langage]}) : ${p.nonLus[langage].map((f) => `\`${f}\``).join(', ')}`,
        );
    l.push(...lignes, '');
  }

  const voulues = analyse.paires.filter((p) => p.sections.voulues.length);
  l.push('## Sections voulues d’un seul côté', '');
  l.push('Sections déclarées dans `parite_sections_seules` du front matter.', '');
  if (!voulues.length) l.push('Aucune.', '');
  for (const p of voulues)
    for (const s of p.sections.voulues) {
      const langage = s.cote === 'a' ? 'micropython' : 'arduino';
      const relatif = s.cote === 'a' ? p.micropython : p.arduino;
      l.push(
        `- ${NOMS_LANGAGES[langage]} : ${lienSection(langage, relatif, s)} (${lienPage(langage, relatif)})`,
      );
    }
  if (voulues.length) l.push('');

  l.push(...sectionBlocs(analyse));

  const sansEcart = analyse.paires.filter((p) => !avecEcart(p));
  l.push('## Paires sans écart', '');
  l.push(
    ...(sansEcart.length
      ? sansEcart.map(
          (p) =>
            `- ${texteMd(p.micropython)} : ${lienPage('micropython', p.micropython, 'MicroPython')} · ${lienPage('arduino', p.arduino, 'Arduino')}`,
        )
      : ['Aucune.']),
    '',
  );
  return l.join('\n').replace(/\n{3,}/g, '\n\n');
}

/**
 * Données du sélecteur : pour chaque page qui a au moins une jumelle (même
 * chemin relatif dans un autre langage), l'adresse de chaque jumelle et ses
 * ancres sûres : { "<page>": { "<langage>": { url, ancres } } }.
 */
export function donneesJumelles(analyse) {
  const donnees = {};
  // Le titre de niveau 1 devient le titre de la page, sans identifiant dans le HTML.
  const sures = (ancres) => [
    ...new Set((ancres || []).filter((a) => a.sure && a.niveau > 1).map((a) => a.id)),
  ];
  const { pages, ancres } = analyse.selecteur;
  const relatifs = new Set(LANGAGES_SELECTEUR.flatMap((langage) => pages[langage] || []));
  for (const relatif of [...relatifs].sort()) {
    const presents = LANGAGES_SELECTEUR.filter((langage) =>
      (pages[langage] || []).includes(relatif),
    );
    if (presents.length < 2) continue;
    for (const langage of presents) {
      const entree = {};
      for (const autre of presents) {
        if (autre === langage) continue;
        entree[autre] = { url: adressePage(autre, relatif), ancres: sures(ancres[autre][relatif]) };
      }
      donnees[adressePage(langage, relatif)] = entree;
    }
  }
  return donnees;
}

/** Pages MicroPython et Arduino avec ou sans jumelle en blocs. */
export function couvertureBlocs(analyse) {
  const { pages } = analyse.selecteur;
  const blocs = new Set(pages.blocs || []);
  const reference = [...new Set([...(pages.micropython || []), ...(pages.arduino || [])])].sort();
  return {
    avec: reference.filter((r) => blocs.has(r)),
    sans: reference.filter((r) => !blocs.has(r)),
    seules: [...blocs].filter((r) => !reference.includes(r)).sort(),
  };
}

function sectionBlocs(analyse) {
  const c = couvertureBlocs(analyse);
  const lien = (r) => {
    const langage = analyse.selecteur.pages.micropython.includes(r) ? 'micropython' : 'arduino';
    return `- ${lienPage(langage, r)}`;
  };
  return [
    '## Blocs',
    '',
    'Les pages de `blocs/` (Vittascience) ne sont pas comparées section par section : ' +
      'le sélecteur les relie aux pages MicroPython et Arduino de même chemin.',
    '',
    `Pages MicroPython ou Arduino avec une jumelle en blocs : ${c.avec.length} sur ` +
      `${c.avec.length + c.sans.length}.`,
    '',
    '### Sans jumelle en blocs',
    '',
    ...(c.sans.length ? c.sans.map(lien) : ['Aucune.']),
    '',
    '### Seulement en blocs',
    '',
    ...(c.seules.length ? c.seules.map((r) => `- ${lienPage('blocs', r)}`) : ['Aucune.']),
    '',
  ];
}

// Repère du résumé : si le prebuild tourne plusieurs fois dans la même étape
// (npm run prebuild relancé, par exemple), le résumé n'y sort qu'une fois.
const REPERE_RESUME = '<!-- resume-parite -->';

export function resume(analyse) {
  const t = totaux(analyse);
  const l = [REPERE_RESUME, '## Parité MicroPython / Arduino', '', ...tableauTotaux(t), ''];
  const ecarts = analyse.paires.filter(avecEcart);
  if (ecarts.length) {
    l.push(
      '| Paire | Sections seules (MP / Ard.) | Fonctions seules (MP / Ard.) | Classes seules (MP / Ard.) | Non lus |',
      '| --- | --- | --- | --- | --- |',
    );
    for (const p of ecarts)
      l.push(
        `| ${p.micropython} | ${p.sections.seulementA.length} / ${p.sections.seulementB.length} | ` +
          `${p.fonctions.seulementA.length} / ${p.fonctions.seulementB.length} | ` +
          `${p.classes.seulementA.length} / ${p.classes.seulementB.length} | ` +
          `${p.nonLus.micropython.length + p.nonLus.arduino.length} |`,
      );
    l.push('');
  }
  l.push('Détail : page `/docs/software/parite` du site construit.', '');
  return l.join('\n');
}

// Sorties minimales quand l'analyse échoue : le sélecteur et le lien vers la
// page du rapport restent valides.
function secours(site) {
  const page = path.join(site, 'docs', 'software', 'parite.md');
  const json = path.join(site, 'src', 'data', 'jumelles.json');
  fs.mkdirSync(path.dirname(json), { recursive: true });
  fs.writeFileSync(
    page,
    [
      '---',
      'title: Parité MicroPython / Arduino',
      'unlisted: true',
      '---',
      '',
      '# Parité MicroPython / Arduino',
      '',
      "Le rapport n'a pas pu être calculé lors de ce build : voir le journal de `scripts/parite.mjs`.",
      '',
    ].join('\n'),
  );
  fs.writeFileSync(json, '{}\n');
}

// Ajoute le résumé à $GITHUB_STEP_SUMMARY avec PARITE_RESUME=1, une fois par
// étape. Une erreur d'écriture n'est qu'un avertissement : les autres sorties
// sont déjà écrites.
function ecrireResume(texte) {
  const fichier = process.env.GITHUB_STEP_SUMMARY;
  if (process.env.PARITE_RESUME !== '1' || !fichier) return;
  try {
    if (fs.existsSync(fichier) && fs.readFileSync(fichier, 'utf-8').includes(REPERE_RESUME)) return;
    fs.appendFileSync(fichier, texte);
  } catch (erreur) {
    console.warn(`[parite] résumé non écrit : ${erreur}`);
  }
}

export function main(site) {
  const analyse = analyser(site);
  // Tout est calculé avant la première écriture : une erreur de calcul ne
  // laisse pas de sortie à moitié écrite.
  const contenuPage = pageRapport(analyse);
  const contenuJson = `${JSON.stringify(donneesJumelles(analyse), null, 2)}\n`;
  const contenuResume = resume(analyse);
  const t = totaux(analyse);
  const page = path.join(site, 'docs', 'software', 'parite.md');
  const json = path.join(site, 'src', 'data', 'jumelles.json');
  fs.mkdirSync(path.dirname(json), { recursive: true });
  fs.writeFileSync(page, contenuPage);
  fs.writeFileSync(json, contenuJson);
  ecrireResume(contenuResume);
  console.log(
    `[parite] ${t.paires} paires (${t.pairesAvecEcart} avec écart), ` +
      `${t.seulesMicropython + t.seulesArduino} pages sans jumelle, ` +
      `${t.fonctionsSeules} fonctions et ${t.classesSeules} classes d'un seul côté, ` +
      `${t.nonLus} fichiers non lus`,
  );
}

// Annotation GitHub Actions sur une ligne : %, retour chariot et saut de ligne
// échappés comme le demande la syntaxe des commandes de workflow.
export function annotation(message) {
  const texte = String(message).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
  return `::warning title=parite::${texte}`;
}

// Repère de l'annotation, comme celui du résumé : en panne, si le prebuild tourne
// plusieurs fois dans la même étape, l'annotation n'y sort qu'une fois.
// Chaque étape a son propre fichier $GITHUB_STEP_SUMMARY ; sans ce fichier,
// l'annotation sort à chaque lancement.
const REPERE_ANNOTATION = '<!-- annotation-parite -->';

function ecrireAnnotation(message) {
  if (!process.env.GITHUB_ACTIONS) return;
  const fichier = process.env.GITHUB_STEP_SUMMARY;
  if (fichier) {
    try {
      if (fs.existsSync(fichier) && fs.readFileSync(fichier, 'utf-8').includes(REPERE_ANNOTATION))
        return;
      fs.appendFileSync(fichier, `${REPERE_ANNOTATION}\n`);
    } catch (erreur) {
      console.warn(`[parite] repère de l'annotation non écrit : ${erreur}`);
    }
  }
  console.log(annotation(message));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const i = process.argv.indexOf('--site');
  const site =
    i !== -1
      ? path.resolve(process.argv[i + 1])
      : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  try {
    main(site);
  } catch (erreur) {
    // Jamais bloquant : une page et des données vides laissent le build continuer.
    console.warn(`[parite] rapport non calculé : ${erreur.stack || erreur}`);
    ecrireAnnotation(`rapport non calculé : ${erreur.message || erreur}`);
    try {
      secours(site);
    } catch (autre) {
      console.warn(`[parite] sorties de secours non écrites : ${autre}`);
    }
  }
  process.exitCode = 0;
}
