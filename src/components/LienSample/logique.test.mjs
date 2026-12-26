// Tests de la logique de <LienSample>.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import { texteSample, urlSample } from './logique.mjs';

test('adresse du dossier à la version épinglée', () => {
  assert.equal(
    urlSample('v1.0.2', 'activites/led-blink'),
    'https://github.com/steamicc/micropython-steami-sample/tree/v1.0.2/examples/activites/led-blink',
  );
});

test('texte par défaut : le chemin dans le dépôt', () => {
  assert.equal(texteSample('activites/led-blink'), 'examples/activites/led-blink');
});

test('id mal formé → erreur', () => {
  for (const id of ['activites', '../x/y', 'A/b', 'a/b/c', '', undefined, 'a/b?x=1']) {
    assert.throws(() => urlSample('v1.0.2', id), /id attendu/, String(id));
  }
});

test('version illisible → erreur', () => {
  for (const version of ['main', '1.0.2', undefined, 'v1.0']) {
    assert.throws(() => urlSample(version, 'a/b'), /version/, String(version));
  }
});

test('croquis Arduino : l’autre dépôt', () => {
  assert.equal(
    urlSample('v1.42.0', 'exao/pendule', 'arduino'),
    'https://github.com/steamicc/arduino-steami-sample/tree/v1.42.0/examples/exao/pendule',
  );
});

test('langage inconnu → erreur', () => {
  for (const langage of ['blocs', '', null, 'toString']) {
    assert.throws(() => urlSample('v1.0.2', 'a/b', langage), /langage/, String(langage));
  }
});
