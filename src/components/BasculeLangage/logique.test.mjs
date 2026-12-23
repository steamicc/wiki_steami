// Tests de la logique du sélecteur MicroPython | Arduino | Blocs (BasculeLangage).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import { LANGAGES, cibles, langageDe, normaliserChemin, titreAvecLangage } from './logique.mjs';

const donnees = {
  '/docs/software/micropython/capteurs/boussole': {
    arduino: {
      url: '/docs/software/arduino/capteurs/boussole',
      ancres: ['carte-tenue-inclinée', 'le-champ-magnétique'],
    },
    blocs: { url: '/docs/software/blocs/capteurs/boussole', ancres: ['carte-tenue-inclinée'] },
  },
  '/docs/software/arduino/capteurs/boussole': {
    micropython: {
      url: '/docs/software/micropython/capteurs/boussole',
      ancres: ['carte-tenue-inclinée', 'avec-le-driver-lis2mdl'],
    },
    blocs: { url: '/docs/software/blocs/capteurs/boussole', ancres: ['carte-tenue-inclinée'] },
  },
  '/docs/software/blocs/capteurs/boussole': {
    micropython: {
      url: '/docs/software/micropython/capteurs/boussole',
      ancres: ['carte-tenue-inclinée', 'avec-le-driver-lis2mdl'],
    },
    arduino: {
      url: '/docs/software/arduino/capteurs/boussole',
      ancres: ['carte-tenue-inclinée', 'le-champ-magnétique'],
    },
  },
  '/docs/software/micropython/capteurs': {
    arduino: { url: '/docs/software/arduino/capteurs', ancres: [] },
  },
  '/docs/software/micropython/essayer': {
    blocs: { url: '/docs/software/blocs/essayer', ancres: [] },
  },
};

// Raccourci : l'adresse proposée pour un langage (null si grisé).
const url = (resultat, langage) => resultat.find((c) => c.langage === langage).url;

test('trois langages, dans l’ordre MicroPython, Arduino, Blocs', () => {
  assert.deepEqual(
    LANGAGES.map((l) => l.id),
    ['micropython', 'arduino', 'blocs'],
  );
  assert.equal(LANGAGES[2].libelle, 'Blocs');
});

test('reconnaît les trois arbres et rien d’autre', () => {
  assert.equal(langageDe('/docs/software/micropython/io'), 'micropython');
  assert.equal(langageDe('/docs/software/arduino'), 'arduino');
  assert.equal(langageDe('/docs/software/blocs/capteurs/distance/'), 'blocs');
  assert.equal(langageDe('/docs/software/blocsx/io'), null);
  assert.equal(langageDe('/docs/software/daplink'), null);
});

test('une entrée par langage, la page courante marquée sans adresse', () => {
  const r = cibles('/docs/software/micropython/capteurs/boussole', '', donnees);
  assert.deepEqual(
    r.map((c) => [c.langage, c.courant]),
    [
      ['micropython', true],
      ['arduino', false],
      ['blocs', false],
    ],
  );
  assert.equal(url(r, 'micropython'), null);
});

test('garde l’ancre quand la jumelle l’a, pour chaque langage', () => {
  const r = cibles('/docs/software/arduino/capteurs/boussole', '#carte-tenue-inclinée', donnees);
  assert.equal(
    url(r, 'micropython'),
    '/docs/software/micropython/capteurs/boussole#carte-tenue-inclinée',
  );
  assert.equal(url(r, 'blocs'), '/docs/software/blocs/capteurs/boussole#carte-tenue-inclinée');
});

test('mène en haut de la jumelle quand l’ancre lui manque', () => {
  const r = cibles('/docs/software/micropython/capteurs/boussole', '#le-champ-magnétique', donnees);
  assert.equal(url(r, 'arduino'), '/docs/software/arduino/capteurs/boussole#le-champ-magnétique');
  assert.equal(url(r, 'blocs'), '/docs/software/blocs/capteurs/boussole');
});

test('lit l’ancre encodée de window.location.hash', () => {
  const r = cibles('/docs/software/blocs/capteurs/boussole', '#carte-tenue-inclin%C3%A9e', donnees);
  assert.equal(url(r, 'arduino'), '/docs/software/arduino/capteurs/boussole#carte-tenue-inclinée');
});

test('sans ancre ou ancre vide, mène en haut de la jumelle', () => {
  for (const ancre of ['', '#', undefined]) {
    const r = cibles('/docs/software/micropython/capteurs/boussole', ancre, donnees);
    assert.equal(url(r, 'arduino'), '/docs/software/arduino/capteurs/boussole');
  }
});

test('une ancre mal encodée ne lève pas d’exception', () => {
  const r = cibles('/docs/software/micropython/capteurs/boussole', '#%E0%A4%A', donnees);
  assert.equal(url(r, 'arduino'), '/docs/software/arduino/capteurs/boussole');
});

test('un langage sans jumelle est grisé (adresse null), les autres restent', () => {
  const r = cibles('/docs/software/micropython/capteurs', '', donnees);
  assert.equal(url(r, 'arduino'), '/docs/software/arduino/capteurs');
  assert.equal(url(r, 'blocs'), null);
  const s = cibles('/docs/software/micropython/essayer', '', donnees);
  assert.equal(url(s, 'arduino'), null);
  assert.equal(url(s, 'blocs'), '/docs/software/blocs/essayer');
});

test('null pour une page sans aucune jumelle ou hors des trois langages', () => {
  assert.equal(cibles('/docs/software/micropython/conventions', '', donnees), null);
  assert.equal(cibles('/docs/software/daplink', '', donnees), null);
  assert.equal(cibles('/docs/software/micropython/capteurs/boussole', '', null), null);
  assert.equal(
    cibles('/docs/software/micropython/capteurs/boussole', '', {
      '/docs/software/micropython/capteurs/boussole': {},
    }),
    null,
  );
});

test('ignore une jumelle qui pointe hors des trois arbres', () => {
  const r = cibles('/docs/software/micropython/capteurs', '', {
    '/docs/software/micropython/capteurs': {
      arduino: { url: '/docs/software/daplink', ancres: [] },
    },
  });
  assert.equal(r, null);
});

test('tolère la barre finale', () => {
  assert.equal(
    url(cibles('/docs/software/micropython/capteurs/', '', donnees), 'arduino'),
    '/docs/software/arduino/capteurs',
  );
  assert.equal(normaliserChemin('/'), '/');
});

test('le titre d’onglet nomme le langage, une seule fois', () => {
  const base = '/docs/software';
  assert.equal(
    titreAvecLangage('Distance', `${base}/micropython/explorer/distance`),
    'Distance en MicroPython',
  );
  assert.equal(
    titreAvecLangage('Distance', `${base}/blocs/explorer/distance`),
    'Distance en blocs',
  );
  assert.equal(
    titreAvecLangage('Des blocs au code', `${base}/blocs/apprendre/x`),
    'Des blocs au code',
  );
  assert.equal(titreAvecLangage('Arduino', `${base}/arduino`), 'Arduino');
  assert.equal(titreAvecLangage('Dépannage', `${base}/preparer/depannage`), 'Dépannage');
});
