// Après un build, les données du sélecteur MicroPython | Arduino | Blocs
// (src/data/jumelles.json, écrites par scripts/parite.mjs) ne mènent qu'à des pages et des ancres de titre qui
// existent dans le site construit, couvrent chaque paire de pages de même
// chemin, et la page du rapport existe hors de la barre latérale.
// Ignoré si build/ ou jumelles.json manque, sauf avec EXIGER_BUILD=1 (étape
// « Test parité » de build.yml, après le build) : leur absence y fait alors
// échouer le premier test, et les tests qui dépendent de la donnée absente
// sont sautés.
// Lancer : npm run build && node --test scripts/parite-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BUILD = path.join(SITE, 'build');
const DOCS = path.join(SITE, 'docs', 'software');
const JSON_JUMELLES = path.join(SITE, 'src', 'data', 'jumelles.json');
const exigerBuild = process.env.EXIGER_BUILD === '1';
const sansBuild = !fs.existsSync(BUILD) && 'build/ absent : lancer npm run build';
const sansJson =
  !fs.existsSync(JSON_JUMELLES) && 'src/data/jumelles.json absent : lancer npm run build';
const manque = sansBuild || sansJson;
const absent = !exigerBuild && manque;
// Avec EXIGER_BUILD=1, seul le premier test échoue quand une donnée manque ;
// les tests qui en dépendent sont sautés avec la même raison, au lieu
// d'échouer avec un message trompeur.
const sansHtml = absent || sansBuild;
const sansDonnees = absent || sansJson;

function echapper(texte) {
  return texte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function html(adresse) {
  const fichier = path.join(BUILD, adresse.replace(/^\//, ''), 'index.html');
  assert.ok(fs.existsSync(fichier), `page absente du build : ${adresse}`);
  return fs.readFileSync(fichier, 'utf-8');
}

// Identifiant porté par un titre h2 à h6 (celui de la page, h1, n'en a pas).
function titreAvecId(ancre) {
  return new RegExp(`<h[2-6][^>]*\\sid="${echapper(ancre)}"`);
}

// Bloc de la barre latérale des docs, sans le reste de la page.
function barreLaterale(contenu) {
  const debut = contenu.indexOf('<nav aria-label="Docs sidebar"');
  assert.ok(debut !== -1, 'barre latérale absente de la page');
  const fin = contenu.indexOf('</nav>', debut);
  return contenu.slice(debut, fin === -1 ? undefined : fin);
}

// Lien de menu vers une adresse : classe menu__link à n'importe quelle place,
// barre finale facultative, attributs dans n'importe quel ordre.
function lienMenu(adresse) {
  return new RegExp(
    '<a\\b(?=[^>]*\\sclass="(?:[^"]*\\s)?menu__link(?:\\s[^"]*)?")' +
      `(?=[^>]*\\shref="${echapper(adresse)}/?")`,
  );
}

// Pages .md et .mdx d'un dossier, en chemins relatifs avec des « / ».
function pagesDe(dossier) {
  if (!fs.existsSync(dossier)) return [];
  return fs
    .readdirSync(dossier, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && /\.mdx?$/.test(e.name))
    .map((e) =>
      path
        .relative(dossier, path.join(e.parentPath ?? e.path, e.name))
        .split(path.sep)
        .join('/'),
    );
}

// Adresse d'une page : …/capteurs/index.md → /docs/software/<langage>/capteurs.
function adresse(langage, relatif) {
  const sansExt = relatif.replace(/\.mdx?$/, '');
  const chemin = sansExt === 'index' ? '' : sansExt.replace(/\/index$/, '');
  return `/docs/software/${langage}${chemin ? `/${chemin}` : ''}`;
}

// Page marquée `jumelle: aucune` dans son front matter : volontairement seule.
function voulueSeule(langage, relatif) {
  const md = fs.readFileSync(path.join(DOCS, langage, relatif), 'utf-8');
  const frontMatter = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return Boolean(frontMatter && /^jumelle:\s*['"]?aucune['"]?\s*$/m.test(frontMatter[1]));
}

// Lu dès que le fichier existe, avec ou sans build/.
const jumelles = sansJson ? {} : JSON.parse(fs.readFileSync(JSON_JUMELLES, 'utf-8'));

test('le build et les données du sélecteur sont présents', { skip: absent }, () => {
  assert.ok(!manque, manque);
  assert.ok(
    Object.keys(jumelles).length > 0,
    'src/data/jumelles.json ne contient aucune paire : voir « [parite] rapport non calculé » ' +
      'dans le journal du prebuild (étape « Build site »)',
  );
});

test(
  'chaque page de même chemin dans les deux langages a son entrée',
  { skip: sansDonnees },
  () => {
    const arduino = new Set(pagesDe(path.join(DOCS, 'arduino')));
    const paires = pagesDe(path.join(DOCS, 'micropython')).filter(
      (r) => arduino.has(r) && !voulueSeule('micropython', r) && !voulueSeule('arduino', r),
    );
    assert.ok(paires.length > 0, 'aucune page de même chemin sous micropython/ et arduino/');
    for (const relatif of paires) {
      const mp = adresse('micropython', relatif);
      const ard = adresse('arduino', relatif);
      assert.equal(jumelles[mp]?.arduino?.url, ard, `entrée absente ou fausse : ${mp}`);
      assert.equal(jumelles[ard]?.micropython?.url, mp, `entrée absente ou fausse : ${ard}`);
    }
  },
);

// Langage d'une adresse /docs/software/<langage>/… du sélecteur.
const langageDe = (adresseJumelle) => adresseJumelle.split('/')[3];

for (const [page, entree] of Object.entries(jumelles)) {
  for (const [langage, { url: jumelle, ancres }] of Object.entries(entree)) {
    test(`${page} : la jumelle ${jumelle} existe avec ses ancres`, { skip: sansHtml }, () => {
      assert.equal(langageDe(jumelle), langage, `langage faux pour ${jumelle}`);
      assert.equal(
        jumelles[jumelle]?.[langageDe(page)]?.url,
        page,
        `appariement non réciproque : ${jumelle}`,
      );
      const contenu = html(jumelle);
      for (const ancre of ancres) {
        assert.ok(titreAvecId(ancre).test(contenu), `titre absent de ${jumelle} : #${ancre}`);
      }
    });
  }
}

test('la page du rapport existe et reste hors de la barre latérale', { skip: sansHtml }, () => {
  html('/docs/software/parite');
  const barre = barreLaterale(html('/docs/software/micropython'));
  // Témoin : la même recherche trouve une page qui est bien dans la barre.
  assert.ok(lienMenu('/docs/software/reference').test(barre), 'témoin Référence absent du menu');
  assert.ok(!lienMenu('/docs/software/parite').test(barre), 'rapport de parité dans le menu');
});
