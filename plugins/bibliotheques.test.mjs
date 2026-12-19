// Tests des bibliothèques MicroPython servies par le wiki : index publié aux
// composants et package.json des programmes du sample.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pluginBibliotheques = require('./bibliotheques.js');
const { dependancesDeclarees, indexValide } = pluginBibliotheques;

const SHA = 'a'.repeat(64);
const index = (fichier = {}, reste = {}) => ({
  version: 'v1.2.3',
  bibliotheques: [
    { nom: 'jacdac', fichiers: [{ nom: 'jacdac.mpy', taille: 3, sha256: SHA, ...fichier }] },
  ],
  ...reste,
});

async function donnees(contenu) {
  const siteDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bibliotheques-'));
  if (contenu !== undefined) {
    const dossier = path.join(siteDir, 'static/micropython/lib');
    fs.mkdirSync(dossier, { recursive: true });
    fs.writeFileSync(path.join(dossier, 'index.json'), contenu);
  }
  const plugin = pluginBibliotheques({ siteDir });
  const content = await plugin.loadContent();
  let globales;
  await plugin.contentLoaded({ content, actions: { setGlobalData: (d) => (globales = d) } });
  return globales;
}

test('index publié par bibliothèque, avec nom et empreinte', async () => {
  assert.deepEqual(await donnees(JSON.stringify(index())), {
    jacdac: [{ nom: 'jacdac.mpy', sha256: SHA }],
  });
});

test('sans le prebuild : aucune bibliothèque ; index abîmé : erreur', async () => {
  assert.deepEqual(await donnees(), {});
  await assert.rejects(donnees('{'), /JSON invalide/);
  await assert.rejects(donnees('{}'), /index inattendu/);
});

test('indexValide : noms, empreintes et liste des bibliothèques', () => {
  assert.equal(indexValide(index()), true);
  for (const refuse of [
    index({ nom: '../x.mpy' }),
    index({ nom: 'jacdac.py' }),
    index({ sha256: 'abc' }),
    index({ taille: '3' }),
    index({}, { version: undefined }),
    index({}, { bibliotheques: [] }),
    index({}, { bibliotheques: [{ nom: 'jacdac', fichiers: [] }] }),
    index({}, { bibliotheques: [{ nom: 'autre', fichiers: index().bibliotheques[0].fichiers }] }),
    null,
  ]) {
    assert.equal(indexValide(refuse), false, JSON.stringify(refuse));
  }
});

const JACDAC = ['github:steamicc/micropython-steami-lib/lib/jacdac', 'latest'];

test('dependancesDeclarees : la forme exacte', () => {
  assert.deepEqual(dependancesDeclarees(JSON.stringify({ deps: [JACDAC] }), 'x'), ['jacdac']);
});

test('dependancesDeclarees : toute autre forme est refusée, avec le fichier', () => {
  for (const json of [
    '{',
    'null',
    '[]',
    '{}',
    { deps: [] },
    { deps: 'jacdac' },
    { deps: [JACDAC], version: '1' },
    { deps: [JACDAC], urls: [] },
    { deps: [JACDAC, JACDAC] },
    { deps: [[JACDAC[0]]] },
    { deps: [[JACDAC[0], 'v1']] },
    { deps: [[...JACDAC, 'x']] },
    { deps: [JACDAC[0]] },
    { deps: [['github:steamicc/micropython-steami-lib/lib/inconnue', 'latest']] },
    { deps: [['github:autre/micropython-steami-lib/lib/jacdac', 'latest']] },
    { deps: [['aioble', 'latest']] },
  ]) {
    const texte = typeof json === 'string' ? json : JSON.stringify(json);
    assert.throws(
      () => dependancesDeclarees(texte, 'ici/package.json'),
      /^Error: ici\/package/,
      texte,
    );
  }
});
