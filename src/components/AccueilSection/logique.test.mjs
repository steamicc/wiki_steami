// Tests de la logique des composants de l'accueil de section.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  cleEntree,
  verifierEntrees,
  CHAMPS_CARTE,
  CHAMPS_ETAPE,
  CHAMPS_PHOTO,
} from './logique.mjs';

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

test('des entrées de titres différents peuvent pointer vers la même page', () => {
  const premiere = carte('Première illustration');
  const seconde = { ...carte('Seconde illustration'), titre: 'B' };
  const entrees = [premiere, seconde];
  assert.equal(verifierEntrees('cartes', entrees, CHAMPS_CARTE), entrees);
  assert.notEqual(cleEntree(premiere), cleEntree(seconde));
});

test('verifierEntrees : un doublon de lien et titre désigne la seconde entrée', () => {
  assert.throws(
    () => verifierEntrees('cartes', [carte('a'), carte('b')], CHAMPS_CARTE),
    /cartes\[1\].*répète le lien et le titre/,
  );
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

test('verifierEntrees : une carte peut fournir une liste apercus à la place de image et alt', () => {
  const carteApercus = {
    titre: 'Blocs',
    texte: 'x',
    lien: '/docs/software/blocs/',
    apercus: [
      { id: 'makecode', label: 'MakeCode', image: '/blocs/makecode/a.svg', alt: 'a' },
      { id: 'vittascience', label: 'Vittascience', image: '/blocs/a.svg', alt: 'b' },
    ],
  };
  assert.deepEqual(verifierEntrees('cartes', [carteApercus], CHAMPS_CARTE), [carteApercus]);

  assert.throws(
    () => verifierEntrees('cartes', [{ ...carteApercus, apercus: [] }], CHAMPS_CARTE),
    /cartes\[0\].*apercus.*vide/,
  );
  assert.throws(
    () =>
      verifierEntrees(
        'cartes',
        [
          {
            ...carteApercus,
            apercus: [{ id: 'makecode', label: 'MakeCode', image: 'relatif.svg', alt: 'a' }],
          },
        ],
        CHAMPS_CARTE,
      ),
    /cartes\[0\]\.apercus\[0\].*« image ».*commencer par \//,
  );
});
