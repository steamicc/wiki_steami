// Tests du plugin qui fournit au sélecteur BasculeLangage les données de
// src/data/jumelles.json, avec un repli sur des données vides quand le
// fichier manque (docusaurus start lancé sans le prebuild).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pluginJumelles = require('./jumelles.js');

function site(contenu) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'jumelles-'));
  if (contenu !== undefined) {
    fs.mkdirSync(path.join(racine, 'src', 'data'), { recursive: true });
    fs.writeFileSync(path.join(racine, 'src', 'data', 'jumelles.json'), contenu);
  }
  return racine;
}

async function donnees(siteDir) {
  const plugin = pluginJumelles({ siteDir });
  const contenu = await plugin.loadContent();
  let globales;
  await plugin.contentLoaded({
    content: contenu,
    actions: { setGlobalData: (d) => (globales = d) },
  });
  return { plugin, globales };
}

test('lit src/data/jumelles.json', async () => {
  const entree = {
    '/docs/software/micropython/x': { jumelle: '/docs/software/arduino/x', ancres: [] },
  };
  const { globales } = await donnees(site(JSON.stringify(entree)));
  assert.deepEqual(globales, entree);
});

test('donne des données vides quand le fichier manque', async () => {
  const { globales } = await donnees(site());
  assert.deepEqual(globales, {});
});

test('donne des données vides quand le fichier est illisible', async () => {
  const { globales } = await donnees(site('{ pas du JSON'));
  assert.deepEqual(globales, {});
});

test('surveille le fichier en mode développement', () => {
  const racine = site();
  assert.deepEqual(pluginJumelles({ siteDir: racine }).getPathsToWatch(), [
    path.join(racine, 'src', 'data', 'jumelles.json'),
  ]);
});
