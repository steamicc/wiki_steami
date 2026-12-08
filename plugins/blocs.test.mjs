// Tests du chargement des programmes en blocs (plugins/blocs.js).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const { lireBlocs } = createRequire(import.meta.url)('./blocs.js');

function dossier(fichiers) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'blocs-'));
  for (const [nom, contenu] of Object.entries(fichiers))
    fs.writeFileSync(path.join(d, nom), contenu);
  return d;
}

test('lireBlocs : sans manifeste, données vides', () => {
  assert.deepEqual(lireBlocs(dossier({})), { manifeste: {}, codes: {} });
});

test('lireBlocs : lit le manifeste et le code', () => {
  const d = dossier({
    'blocs.json': '{"x":{"page":"p"}}',
    'x.py': 'print(1)\n',
    'x.svg': '<svg/>',
  });
  assert.deepEqual(lireBlocs(d), { manifeste: { x: { page: 'p' } }, codes: { x: 'print(1)\n' } });
});

test('lireBlocs : un JSON invalide fait échouer, avec le chemin', () => {
  const d = dossier({ 'blocs.json': '{oups' });
  assert.throws(() => lireBlocs(d), /blocs\.json : JSON invalide/);
});

test('lireBlocs : un .py ou un .svg manquant fait échouer', () => {
  const sansPy = dossier({ 'blocs.json': '{"x":{}}', 'x.svg': '<svg/>' });
  assert.throws(() => lireBlocs(sansPy), /x\.py manquant/);
  const sansSvg = dossier({ 'blocs.json': '{"x":{}}', 'x.py': '' });
  assert.throws(() => lireBlocs(sansSvg), /x\.svg manquant/);
});
