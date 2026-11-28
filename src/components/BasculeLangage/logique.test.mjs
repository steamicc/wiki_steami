// Tests de la logique du sélecteur MicroPython | Arduino (BasculeLangage).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import { cible, langageDe, normaliserChemin } from './logique.mjs';

const donnees = {
  '/docs/software/micropython/capteurs/boussole': {
    jumelle: '/docs/software/arduino/capteurs/boussole',
    ancres: ['carte-tenue-inclinée', 'avec-le-driver-lis2mdl'],
  },
  '/docs/software/arduino/capteurs/boussole': {
    jumelle: '/docs/software/micropython/capteurs/boussole',
    ancres: ['carte-tenue-inclinée', 'le-champ-magnétique'],
  },
  '/docs/software/micropython/capteurs': {
    jumelle: '/docs/software/arduino/capteurs',
    ancres: [],
  },
};

test('garde l’ancre quand la jumelle l’a', () => {
  assert.deepEqual(
    cible('/docs/software/micropython/capteurs/boussole', '#carte-tenue-inclinée', donnees),
    { langage: 'arduino', url: '/docs/software/arduino/capteurs/boussole#carte-tenue-inclinée' },
  );
});

test('lit l’ancre encodée de window.location.hash', () => {
  assert.equal(
    cible('/docs/software/micropython/capteurs/boussole', '#carte-tenue-inclin%C3%A9e', donnees)
      .url,
    '/docs/software/arduino/capteurs/boussole#carte-tenue-inclinée',
  );
});

test('mène en haut de la jumelle quand l’ancre lui manque', () => {
  assert.deepEqual(
    cible('/docs/software/arduino/capteurs/boussole', '#avec-le-driver-lis2mdl', donnees),
    { langage: 'micropython', url: '/docs/software/micropython/capteurs/boussole' },
  );
});

test('sans ancre, mène en haut de la jumelle', () => {
  assert.equal(
    cible('/docs/software/micropython/capteurs/boussole', '', donnees).url,
    '/docs/software/arduino/capteurs/boussole',
  );
  assert.equal(
    cible('/docs/software/micropython/capteurs/boussole', '#', donnees).url,
    '/docs/software/arduino/capteurs/boussole',
  );
});

test('une ancre mal encodée ne lève pas d’exception', () => {
  assert.equal(
    cible('/docs/software/micropython/capteurs/boussole', '#%E0%A4%A', donnees).url,
    '/docs/software/arduino/capteurs/boussole',
  );
});

test('null pour une page sans jumelle ou hors des deux langages', () => {
  assert.equal(cible('/docs/software/micropython/essayer', '', donnees), null);
  assert.equal(cible('/docs/software/daplink', '', donnees), null);
  assert.equal(cible('/docs/software/micropython/capteurs/boussole', '', null), null);
});

test('tolère la barre finale', () => {
  assert.equal(
    cible('/docs/software/micropython/capteurs/', '', donnees).url,
    '/docs/software/arduino/capteurs',
  );
  assert.equal(
    cible('/docs/software/micropython/capteurs', '', donnees).url,
    '/docs/software/arduino/capteurs',
  );
  assert.equal(normaliserChemin('/'), '/');
});

test('langageDe reconnaît les deux arbres', () => {
  assert.equal(langageDe('/docs/software/micropython'), 'micropython');
  assert.equal(langageDe('/docs/software/arduino/capteurs/boussole'), 'arduino');
  assert.equal(langageDe('/docs/software/micropythonique'), null);
  assert.equal(langageDe('/docs/software/daplink'), null);
});
