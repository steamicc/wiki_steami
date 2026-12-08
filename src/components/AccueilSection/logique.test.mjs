// Tests de la logique des composants de l'accueil de section.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import { verifierEntrees, CHAMPS_CARTE, CHAMPS_ETAPE, CHAMPS_PHOTO } from './logique.mjs';

const carte = (alt) => ({
  titre: 'A',
  texte: 'x',
  image: '/img/a.png',
  alt,
  lien: '/docs/a',
});

test('verifierEntrees : renvoie les entrées complètes', () => {
  const entrees = [{ titre: 'T', texte: 'x', lien: '/docs/a' }];
  assert.equal(verifierEntrees('etapes', entrees, CHAMPS_ETAPE), entrees);
});

test('verifierEntrees : un champ manquant ou vide nomme la liste, l’indice et le champ', () => {
  assert.throws(
    () => verifierEntrees('cartes', [carte('a'), carte('')], CHAMPS_CARTE),
    /cartes\[1\].*« alt »/,
  );
  const photo = { titre: 'P', image: '/img/p.png', alt: 'p', lien: '/docs/p' };
  assert.throws(
    () => verifierEntrees('photos', [photo], CHAMPS_PHOTO),
    /photos\[0\].*« sousTitre »/,
  );
});

test('verifierEntrees : un lien ou une image relatifs sont refusés', () => {
  assert.throws(
    () => verifierEntrees('etapes', [{ titre: 'T', texte: 'x', lien: './a' }], CHAMPS_ETAPE),
    /etapes\[0\].*« lien ».*commencer par \//,
  );
  assert.throws(
    () => verifierEntrees('cartes', [{ ...carte('a'), image: 'img/a.png' }], CHAMPS_CARTE),
    /cartes\[0\].*« image ».*commencer par \//,
  );
});

test('verifierEntrees : une liste vide ou absente est refusée', () => {
  assert.throws(() => verifierEntrees('photos', [], CHAMPS_PHOTO), /photos.*vide/);
  assert.throws(() => verifierEntrees('photos', undefined, CHAMPS_PHOTO), /photos.*vide/);
});
