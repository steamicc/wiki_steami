// Tests de la logique de <PointsDeTest> (filtre par section et recherche).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import { correspond, normaliser, pointsAffiches, autreFace, pointCourant } from './logique.mjs';

const infos = {
  TP50: {
    signal: '+5V_USB',
    description: '5V après protection ESD et ferrite bead',
    section: 'alimentation',
  },
  TP2: {
    signal: '+3V3@1200mA',
    description: '3.3V après régulateur TPS63000DRCT',
    section: 'alimentation',
  },
  TP61: { signal: 'T_NRST', description: 'Signal NRST du STM32WB55RG', section: 'stm32wb55' },
  TP13: { signal: '+3V3', description: 'Pad supérieur', section: 'pads-haut' },
};
const verso = [
  { tp: 'TP50', x: 10, y: 20 },
  { tp: 'TP2', x: 30, y: 40 },
  { tp: 'TP61', x: 50, y: 60 },
  { tp: 'TP99', x: 70, y: 80 },
];
const recto = [{ tp: 'TP13', x: 1, y: 2 }];

test('normaliser : minuscules, sans accents ni espaces autour', () => {
  assert.equal(normaliser('  Régulateur '), 'regulateur');
});

test('correspond : numéro, signal ou description, sans casse ni accents', () => {
  assert.equal(correspond('TP50', infos.TP50, 'tp50'), true);
  assert.equal(correspond('TP50', infos.TP50, '5v_usb'), true);
  assert.equal(correspond('TP2', infos.TP2, 'regulateur'), true);
  assert.equal(correspond('TP61', infos.TP61, '3v3'), false);
  assert.equal(correspond('TP61', infos.TP61, ''), true);
});

test('correspond : « TP5 » ne désigne pas TP50 (numéro exact)', () => {
  assert.equal(correspond('TP50', infos.TP50, 'TP5'), false);
  assert.equal(correspond('TP50', infos.TP50, '5'), true); // simple texte : cherché partout
});

test('pointsAffiches : tous actifs sans filtre', () => {
  const r = pointsAffiches(verso, infos, { section: null, recherche: '' });
  assert.deepEqual(
    r.map((p) => p.actif),
    [true, true, true, true],
  );
});

test('pointsAffiches : filtre par section, les autres estompés', () => {
  const r = pointsAffiches(verso, infos, { section: 'alimentation', recherche: '' });
  assert.deepEqual(
    r.map((p) => [p.tp, p.actif]),
    [
      ['TP50', true],
      ['TP2', true],
      ['TP61', false],
      ['TP99', false],
    ],
  );
});

test('pointsAffiches : section et recherche se combinent', () => {
  const r = pointsAffiches(verso, infos, { section: 'alimentation', recherche: '3v3' });
  assert.deepEqual(
    r.filter((p) => p.actif).map((p) => p.tp),
    ['TP2'],
  );
});

test('pointsAffiches : point sans fiche, gardé sans filtre, exclu par une section', () => {
  const tous = pointsAffiches(verso, infos, { section: null, recherche: '' });
  assert.equal(tous.find((p) => p.tp === 'TP99').info, null);
  const sec = pointsAffiches(verso, infos, { section: 'stm32wb55', recherche: '' });
  assert.equal(sec.find((p) => p.tp === 'TP99').actif, false);
});

test('autreFace : nombre de points retenus sur la face non affichée', () => {
  assert.equal(autreFace(recto, infos, { section: null, recherche: '3v3' }), 1);
  assert.equal(autreFace(recto, infos, { section: 'alimentation', recherche: '' }), 0);
});

test("pointCourant : le point survolé ou choisi, s'il est retenu", () => {
  const pts = pointsAffiches(verso, infos, { section: 'alimentation', recherche: '' });
  assert.equal(pointCourant(pts, 'TP2', null).tp, 'TP2');
  assert.equal(pointCourant(pts, null, 'TP50').tp, 'TP50');
  assert.equal(pointCourant(pts, 'TP2', 'TP50').tp, 'TP2'); // le survol l'emporte
});

test("pointCourant : un point écarté par le filtre n'est pas affiché", () => {
  const pts = pointsAffiches(verso, infos, { section: null, recherche: 'nrst' });
  assert.equal(pointCourant(pts, null, 'TP50').tp, 'TP61'); // seul retenu : affiché d'office
  const deux = pointsAffiches(verso, infos, { section: 'alimentation', recherche: '' });
  assert.equal(pointCourant(deux, null, 'TP61'), null);
});
