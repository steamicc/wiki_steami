// Une page absente des menus (unlisted) l'est aussi de la recherche : Pagefind indexe les pages
// qui portent data-pagefind-body, sans regarder « noindex » (src/theme/DocItem/Content).
//
// Test sur build/, ignoré s'il manque, sauf avec EXIGER_BUILD=1 (build.yml, après le build).
// Lancer : npm run build && node --test scripts/recherche-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const BUILD = path.resolve(import.meta.dirname, '..', 'build');
const exigerBuild = process.env.EXIGER_BUILD === '1';
const sansBuild = !exigerBuild && !fs.existsSync(BUILD) && 'build/ absent : lancer npm run build';

test('les pages absentes des menus ne sont pas dans la recherche', { skip: sansBuild }, () => {
  const docs = path.join(BUILD, 'docs');
  const pages = fs
    .readdirSync(docs, { recursive: true })
    .filter((nom) => nom.endsWith('.html'))
    .map((nom) => [nom, fs.readFileSync(path.join(docs, nom), 'utf-8')]);
  const cachees = pages.filter(([, html]) => /<meta[^>]*content="noindex/.test(html));
  const cherchables = pages.filter(([, html]) => html.includes('data-pagefind-body'));
  assert.ok(cachees.length > 0, 'aucune page absente des menus : le contrôle ne lit rien');
  assert.ok(cherchables.length > 0, 'aucune page dans la recherche');
  const noms = new Set(cherchables.map(([nom]) => nom));
  assert.deepEqual(
    cachees.map(([nom]) => nom).filter((nom) => noms.has(nom)),
    [],
  );
});
