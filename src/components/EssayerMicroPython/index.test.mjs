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

test('EssayerMicroPython/index.js : lien « Ouvrir dans STeaMi Python » dans les deux rendus', () => {
  const source = readFileSync(new URL('./index.js', import.meta.url), 'utf8');
  assert.match(source, /Ouvrir dans STeaMi Python/);
  assert.match(source, /lienEditeur\(/);
  // Barre de commandes (WebUSB) et rendu de secours (sans WebUSB, rendu serveur).
  assert.equal((source.match(/<OuvrirEditeur /g) || []).length, 2);
});
