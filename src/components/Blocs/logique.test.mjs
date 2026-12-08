// Tests de la logique du composant <Blocs>.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import { createRequire } from 'node:module';

import { ongletInitial, entreeDuManifeste, fichierBlocs } from './logique.mjs';

const plugin = createRequire(import.meta.url)('../../../plugins/blocs.js');

test('ongletInitial : « Blocs » par défaut', () => {
  assert.equal(ongletInitial(''), 'blocs');
  assert.equal(ongletInitial('#autre-ancre'), 'blocs');
});

test('ongletInitial : #micropython ouvre l’onglet MicroPython', () => {
  assert.equal(ongletInitial('#micropython'), 'micropython');
});

test('entreeDuManifeste : renvoie l’entrée et le code du sample', () => {
  const donnees = { manifeste: { 'a/b': { page: 'p' } }, codes: { 'a/b': 'print(1)\n' } };
  assert.deepEqual(entreeDuManifeste(donnees, 'a/b'), { page: 'p', code: 'print(1)\n' });
});

test('entreeDuManifeste : un nom absent lève une erreur claire', () => {
  assert.throws(
    () => entreeDuManifeste({ manifeste: {}, codes: {} }, 'a/inconnu'),
    /<Blocs sample="a\/inconnu">.*static\/blocs\/blocs\.json/,
  );
  assert.throws(() => entreeDuManifeste(undefined, 'a/inconnu'), /a\/inconnu/);
});

test('fichierBlocs : même règle que plugins/blocs.js', () => {
  for (const sample of ['carte/version', 'io/compteur-de-tapes']) {
    assert.equal(fichierBlocs(sample), plugin.fichierBlocs(sample));
  }
  assert.equal(fichierBlocs('carte/version'), 'carte__version');
});
