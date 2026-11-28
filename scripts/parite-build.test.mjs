// Après un build, les données du sélecteur (src/data/jumelles.json, écrites
// par scripts/parite.mjs) ne mènent qu'à des pages et des ancres qui existent
// dans le site construit, et la page du rapport existe hors de la barre latérale.
// Ignoré si build/ ou jumelles.json manque.
// Lancer : npm run build && node --test scripts/parite-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BUILD = path.join(SITE, 'build');
const JSON_JUMELLES = path.join(SITE, 'src', 'data', 'jumelles.json');
const absent =
  (!fs.existsSync(BUILD) && 'build/ absent : lancer npm run build') ||
  (!fs.existsSync(JSON_JUMELLES) && 'src/data/jumelles.json absent : lancer npm run build');

function html(adresse) {
  const fichier = path.join(BUILD, adresse.replace(/^\//, ''), 'index.html');
  assert.ok(fs.existsSync(fichier), `page absente du build : ${adresse}`);
  return fs.readFileSync(fichier, 'utf-8');
}

const jumelles = absent ? {} : JSON.parse(fs.readFileSync(JSON_JUMELLES, 'utf-8'));

for (const [page, { jumelle, ancres }] of Object.entries(jumelles)) {
  test(`${page} : la jumelle ${jumelle} existe avec ses ancres`, { skip: absent }, () => {
    assert.equal(jumelles[jumelle]?.jumelle, page, `appariement non réciproque : ${jumelle}`);
    const contenu = html(jumelle);
    for (const ancre of ancres) {
      assert.ok(contenu.includes(`id="${ancre}"`), `ancre absente de ${jumelle} : #${ancre}`);
    }
  });
}

test('la page du rapport existe et reste hors de la barre latérale', { skip: absent }, () => {
  html('/docs/software/parite');
  const index = html('/docs/software/micropython');
  assert.doesNotMatch(index, /class="menu__link[^"]*"[^>]*href="\/docs\/software\/parite"/);
});
