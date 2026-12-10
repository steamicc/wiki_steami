// Tests de scripts/points-de-test.mjs : lecture des tableaux de la page des points de test et
// cohérence du JSON versionné avec la page et avec les positions sur les photos.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  SORTIE_JSON,
  POSITIONS_JSON,
  extraire,
  identifiant,
  lireSource,
} from './points-de-test.mjs';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('identifiant : titre de section en minuscules, sans accents ni ponctuation', () => {
  assert.equal(
    identifiant('Microcontrôleur applicatif (STM32WB55RG)'),
    'microcontroleur-applicatif-stm32wb55rg',
  );
  assert.equal(identifiant('Masse (GND)'), 'masse-gnd');
});

test('extraire : sections et lignes, en sautant figures et onglets entre titre et tableau', () => {
  const md = [
    '# Points de test',
    '',
    '## Alimentation',
    '',
    '<ReleaseTabs>',
    '<figure><img src="x" alt="| TP1 |" /></figure>',
    '</ReleaseTabs>',
    '',
    '| Test Point | Signal  | Description       |',
    '| ---------- | ------- | ----------------- |',
    '| TP50       | +5V_USB | 5V après la ferrite |',
    '',
    '## Masse (GND)',
    '',
    '| Test Point | Signal | Description |',
    '| --- | --- | --- |',
    '| TP6 | GND | Masse |',
  ].join('\n');
  const d = extraire(md);
  assert.deepEqual(d.sections, [
    { id: 'alimentation', titre: 'Alimentation' },
    { id: 'masse-gnd', titre: 'Masse (GND)' },
  ]);
  assert.deepEqual(d.points.TP50, {
    signal: '+5V_USB',
    description: '5V après la ferrite',
    section: 'alimentation',
  });
  assert.deepEqual(Object.keys(d.points), ['TP50', 'TP6']);
});

test('la page réelle : au moins 70 points, chacun avec signal et section', () => {
  const d = extraire(lireSource(RACINE));
  const tps = Object.keys(d.points);
  assert.ok(tps.length >= 70, `${tps.length} points`);
  for (const tp of tps) {
    assert.match(tp, /^TP\d+$/);
    assert.ok(d.points[tp].signal, `${tp} sans signal`);
    assert.ok(
      d.sections.some((s) => s.id === d.points[tp].section),
      `${tp} : section inconnue`,
    );
  }
});

test('chaque point de la page est placé sur une photo (V1c ou V1b)', () => {
  const d = extraire(lireSource(RACINE));
  const pos = JSON.parse(fs.readFileSync(path.join(RACINE, POSITIONS_JSON), 'utf8'));
  const places = new Set();
  for (const v of Object.values(pos.versions)) {
    for (const f of Object.values(v)) for (const p of f.points) places.add(p.tp);
  }
  const absents = Object.keys(d.points).filter((tp) => !places.has(tp));
  assert.deepEqual(absents, [], `points sans position : ${absents.join(', ')}`);
});

test(`${SORTIE_JSON} est à jour (sinon : node scripts/points-de-test.mjs)`, () => {
  const attendu = JSON.stringify(extraire(lireSource(RACINE)), null, 2) + '\n';
  const actuel = fs.readFileSync(path.join(RACINE, SORTIE_JSON), 'utf8');
  assert.equal(
    actuel,
    attendu,
    `${SORTIE_JSON} n'est plus à jour : node scripts/points-de-test.mjs`,
  );
});
