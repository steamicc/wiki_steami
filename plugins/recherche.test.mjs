// Tests de l'index de recherche écrit à la fin du build.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const { indexer } = createRequire(import.meta.url)('./recherche.js');

function site(pages) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'recherche-'));
  for (const [nom, corps] of Object.entries(pages)) {
    fs.mkdirSync(path.join(racine, nom), { recursive: true });
    fs.writeFileSync(
      path.join(racine, nom, 'index.html'),
      `<!doctype html><html lang="fr"><head><title>${nom}</title></head><body>${corps}</body></html>`,
    );
  }
  return racine;
}

test('écrit un index des seules pages de documentation', async () => {
  const racine = site({
    ecran: '<div data-pagefind-body><h1>Écran</h1><p>Afficher un texte.</p></div>',
    redirection: '<p>Page déplacée</p>',
  });
  await indexer(racine);
  const entree = JSON.parse(
    fs.readFileSync(path.join(racine, 'pagefind', 'pagefind-entry.json'), 'utf-8'),
  );
  assert.deepEqual(Object.keys(entree.languages), ['fr']);
  assert.equal(entree.languages.fr.page_count, 1);
  assert.ok(fs.existsSync(path.join(racine, 'pagefind', 'pagefind.js')));
});

test('un site sans page arrête le build', async () => {
  await assert.rejects(indexer(site({})), /aucune page/);
});
