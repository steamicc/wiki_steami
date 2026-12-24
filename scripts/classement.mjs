// Chaque programme du sample est montré dans la page de sa rubrique.
//
// Le classement vient de classement.json, à la racine de l'archive de
// micropython-steami-sample : entrées, rubriques, programmes. Les dossiers du wiki
// portent les mêmes clés : la rubrique « distance » d'« explorer » est la page
// explorer/distance, ou les pages du dossier explorer/distance/. L'entrée « classe »
// sort des langages : ses rubriques sont dans pour-la-classe/ (pour-la-classe/exao), dont
// les pages comptent pour MicroPython et pour Arduino sous la clé pour-la-classe/<page>.
//
// Un programme montré dans une autre rubrique est une erreur, sauf s'il figure, avec sa
// raison, dans scripts/classement-en-attente.txt. Un programme montré nulle part, ou une
// ligne de cette liste qui ne sert plus, n'est qu'un avertissement : un nouveau programme
// du sample ne doit pas bloquer la PR qui épingle sa version.
//
// Lancer : npm run lint:classement   (après npm run prebuild)
//          node scripts/classement.mjs --rapport   (où est chaque programme)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const LANGAGES = ['micropython', 'arduino', 'blocs'];
const DOSSIERS = {
  apprendre: 'apprendre',
  explorer: 'explorer',
  projet: 'projets',
  parcours: 'parcours',
  classe: 'pour-la-classe',
};
// Dossier de docs/software hors des langages, dont les pages comptent pour ceux-ci.
const HORS_LANGAGE = 'pour-la-classe';
// Rubriques dont la page ne porte pas la clé.
const PLACES = { premiers: 'apprendre/premiers-programmes' };
// Rubriques dont les programmes sont sur le Wiki@LAB : le wiki y renvoie seulement.
const AILLEURS = new Set(['cyber']);
const ATTENTE = path.join('scripts', 'classement-en-attente.txt');

/** Programme → dossier ou page de sa rubrique, variantes et croquis Arduino compris. */
export function rubriques(classement) {
  const places = new Map();
  const parCle = new Map();
  for (const entree of classement.entrees) {
    const dossier = DOSSIERS[entree.cle];
    if (!dossier) throw new Error(`entrée inconnue du wiki : ${entree.cle}`);
    for (const rubrique of entree.rubriques) {
      const place = PLACES[rubrique.cle] || `${dossier}/${rubrique.cle}`;
      if (AILLEURS.has(rubrique.cle)) continue;
      parCle.set(rubrique.cle, place);
      for (const id of rubrique.programmes) places.set(id, place);
    }
  }
  for (const [id, base] of Object.entries(classement.variantes || {})) {
    const origine = typeof base === 'string' ? base : base.de;
    if (places.has(origine)) places.set(id, places.get(origine));
  }
  for (const [id, cle] of Object.entries(classement.arduino || {})) {
    const place = parCle.get(cle) || places.get(cle);
    if (place) places.set(id, place);
  }
  return places;
}

const MONTRE = {
  micropython: [/micropython-steami-sample\/examples\/([\w-]+\/[\w-]+)\//g],
  arduino: [/arduino-steami-sample\/examples\/([\w-]+\/[\w-]+)\//g],
  blocs: [/<Blocs[^>]*?\ssample="([\w-]+\/[\w-]+)"/g],
};

/** Programmes montrés (code ou blocs affichés, pas seulement cités) par une page. */
export function programmesDe(langage, texte) {
  const ids = new Set();
  for (const motif of MONTRE[langage]) for (const m of texte.matchAll(motif)) ids.add(m[1]);
  return [...ids];
}

export function dansRubrique(page, place) {
  return page === place || page.startsWith(`${place}/`);
}

/**
 * pages : { micropython: { 'explorer/distance': texte }, … }
 * attendus : { micropython: Set(ids à montrer), arduino: Set(…) } ; en blocs, seul
 * le bon rangement de ce qui est montré est demandé.
 */
export function controler({ classement, pages, attendus, attente }) {
  const places = rubriques(classement);
  const ecarts = new Map(); // « langage id » → { montre, message }
  const pagesDe = {};
  // En blocs d'abord : une page de blocs montre aussi le MicroPython qu'ils produisent.
  for (const langage of ['blocs', 'arduino', 'micropython']) {
    const ou = (pagesDe[langage] = new Map());
    for (const [page, texte] of Object.entries(pages[langage] || {})) {
      if (page.startsWith('outils/')) continue;
      for (const id of programmesDe(langage, texte)) {
        if (!ou.has(id)) ou.set(id, []);
        ou.get(id).push(page);
      }
    }
    const aVoir = new Set([...(attendus[langage] || []), ...ou.keys()]);
    for (const id of [...aVoir].sort()) {
      const place = places.get(id);
      if (!place) continue; // non classé : contrôlé dans le sample
      const vues = ou.get(id) || [];
      if (vues.some((page) => dansRubrique(page, place))) continue;
      if (langage === 'micropython' && !vues.length) {
        if ((pagesDe.blocs.get(id) || []).some((page) => dansRubrique(page, place))) continue;
      }
      ecarts.set(`${langage} ${id}`, {
        montre: vues.length > 0,
        message: vues.length
          ? `${langage} : ${id} est dans ${vues.join(', ')}, sa rubrique est ${place}`
          : `${langage} : ${id} n'est dans aucune page, sa rubrique est ${place}`,
      });
    }
  }
  return {
    pagesDe,
    places,
    manquants: [...ecarts].filter(([cle]) => !attente.has(cle)).map(([, ecart]) => ecart),
    perimes: [...attente].filter((cle) => !ecarts.has(cle)),
    ecarts,
  };
}

export function lireAttente(texte) {
  return new Set(
    texte
      .split('\n')
      .map((l) => l.replace(/#.*/, '').trim())
      .filter(Boolean),
  );
}

function lirePages(site, langage) {
  const pages = {};
  lireDossier(site, langage, '', pages);
  // Les pages de la classe valent pour MicroPython et Arduino, pas pour les blocs.
  if (langage !== 'blocs') lireDossier(site, HORS_LANGAGE, `${HORS_LANGAGE}/`, pages);
  return pages;
}

function lireDossier(site, dossier, prefixe, pages) {
  const racine = path.join(site, 'docs', 'software', dossier);
  if (!fs.existsSync(racine)) return;
  for (const e of fs.readdirSync(racine, { recursive: true, withFileTypes: true })) {
    if (!e.isFile() || !e.name.endsWith('.md')) continue;
    const fichier = path.join(e.parentPath, e.name);
    const page = path.relative(racine, fichier).split(path.sep).join('/').replace(/\.md$/, '');
    pages[prefixe + page] = fs.readFileSync(fichier, 'utf-8');
  }
}

function exemples(dossier, fichierDe) {
  const ids = new Set();
  for (const groupe of fs.readdirSync(dossier, { withFileTypes: true })) {
    if (!groupe.isDirectory()) continue;
    for (const e of fs.readdirSync(path.join(dossier, groupe.name))) {
      if (fs.existsSync(path.join(dossier, groupe.name, e, fichierDe(e)))) {
        ids.add(`${groupe.name}/${e}`);
      }
    }
  }
  return ids;
}

function principal(args) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const sample = path.join(site, '.external', 'micropython-steami-sample');
  const fichier = path.join(sample, 'classement.json');
  if (!fs.existsSync(fichier)) {
    console.error('classement.json absent : lancer npm run prebuild');
    return 1;
  }
  const classement = JSON.parse(fs.readFileSync(fichier, 'utf-8'));
  const attente = lireAttente(fs.readFileSync(path.join(site, ATTENTE), 'utf-8'));
  const r = controler({
    classement,
    attente,
    pages: Object.fromEntries(LANGAGES.map((l) => [l, lirePages(site, l)])),
    attendus: {
      micropython: exemples(path.join(sample, 'examples'), () => 'main.py'),
      arduino: exemples(
        path.join(site, '.external', 'arduino-steami-sample', 'examples'),
        (nom) => `${nom}.ino`,
      ),
    },
  });
  if (args.includes('--rapport')) {
    for (const { message } of r.ecarts.values()) console.log(message);
    return 0;
  }
  for (const { message, montre } of r.manquants) {
    console.log(`::${montre ? 'error' : 'warning'} title=classement::${message}`);
  }
  for (const cle of r.perimes) {
    console.log(`::warning title=classement::à retirer de ${ATTENTE} : ${cle}`);
  }
  console.log(
    `[classement] ${r.places.size} programmes classés, ${r.ecarts.size} hors de leur rubrique, ` +
      `${attente.size} en attente`,
  );
  return r.manquants.some(({ montre }) => montre) ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = principal(process.argv.slice(2));
}
