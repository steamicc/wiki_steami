// Garde du composant EssayerMicroPython : la page utilise la session unique du paquet
// @steamicc/board-connection (« Vérifier la pile radio » de PileRadio lit son état occupé).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('EssayerMicroPython/index.js utilise la session du module', () => {
  const source = readFileSync(new URL('./index.js', import.meta.url), 'utf8');
  assert.match(source, /const session = sessionMicroPython;/);
  assert.doesNotMatch(source, /creerSession\(/);
});
