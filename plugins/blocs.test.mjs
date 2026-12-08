// Tests du chargement des programmes en blocs (plugins/blocs.js).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const { lireBlocs, fichierBlocs } = createRequire(import.meta.url)('./blocs.js');

function dossier(fichiers) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'blocs-'));
  for (const [nom, contenu] of Object.entries(fichiers))
    fs.writeFileSync(path.join(d, nom), contenu);
  return d;
}

test('fichierBlocs : page/exemple → page__exemple', () => {
  assert.equal(fichierBlocs('carte/version'), 'carte__version');
  assert.equal(fichierBlocs('io/compteur-de-tapes'), 'io__compteur-de-tapes');
});

test('lireBlocs : sans manifeste, données vides', () => {
  assert.deepEqual(lireBlocs(dossier({})), { manifeste: {}, codes: {} });
});

test('lireBlocs : lit le manifeste et le code, clés = chemins des samples', () => {
  const d = dossier({
    'blocs.json': '{"a/b":{"page":"p"}}',
    'a__b.py': 'print(1)\n',
    'a__b.svg': '<svg/>',
  });
  assert.deepEqual(lireBlocs(d), {
    manifeste: { 'a/b': { page: 'p' } },
    codes: { 'a/b': 'print(1)\n' },
  });
});

test('lireBlocs : un JSON invalide fait échouer, avec le chemin', () => {
  const d = dossier({ 'blocs.json': '{oups' });
  assert.throws(() => lireBlocs(d), /blocs\.json : JSON invalide/);
});

test('lireBlocs : un .py ou un .svg manquant fait échouer', () => {
  const sansPy = dossier({ 'blocs.json': '{"a/x":{}}', 'a__x.svg': '<svg/>' });
  assert.throws(() => lireBlocs(sansPy), /a__x\.py manquant/);
  const sansSvg = dossier({ 'blocs.json': '{"a/x":{}}', 'a__x.py': '' });
  assert.throws(() => lireBlocs(sansSvg), /a__x\.svg manquant/);
});

test('lireBlocs : une clé qui n’est pas un chemin de sample fait échouer', () => {
  const d = dossier({ 'blocs.json': '{"carte-version":{}}' });
  assert.throws(() => lireBlocs(d), /carte-version/);
});
