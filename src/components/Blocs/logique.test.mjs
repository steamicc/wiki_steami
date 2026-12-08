// Tests de la logique du composant <Blocs>.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import { ongletInitial, entreeDuManifeste } from './logique.mjs';

test('ongletInitial : « Blocs » par défaut', () => {
  assert.equal(ongletInitial(''), 'blocs');
  assert.equal(ongletInitial('#autre-ancre'), 'blocs');
});

test('ongletInitial : #micropython ouvre l’onglet MicroPython', () => {
  assert.equal(ongletInitial('#micropython'), 'micropython');
});

test('entreeDuManifeste : renvoie l’entrée et le code du programme', () => {
  const donnees = { manifeste: { x: { page: 'p' } }, codes: { x: 'print(1)\n' } };
  assert.deepEqual(entreeDuManifeste(donnees, 'x'), { page: 'p', code: 'print(1)\n' });
});

test('entreeDuManifeste : un nom absent lève une erreur claire', () => {
  assert.throws(
    () => entreeDuManifeste({ manifeste: {}, codes: {} }, 'inconnu'),
    /static\/blocs\/blocs\.json.*inconnu|inconnu.*static\/blocs\/blocs\.json/,
  );
  assert.throws(() => entreeDuManifeste(undefined, 'inconnu'), /inconnu/);
});
