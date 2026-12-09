// Tests du brochage illustré (scripts/brochage-edge.mjs) : lecture des tables de
// edge-connector.md, ordre physique, cohérence des fichiers générés versionnés avec la source.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ORDRE,
  SORTIE_JSON,
  SORTIE_SVG,
  extraireDonnees,
  genererSvg,
  lireSource,
  lireTables,
  toutGenerer,
} from './brochage-edge.mjs';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = lireSource(RACINE);

test('lireTables : sections, en-têtes et lignes', () => {
  const t = lireTables(
    '## A\n\n| X | Y |\n| --- | --- |\n| 1 | 2 |\n| 3 | 4 |\n\n## B\n\n| Z |\n| - | \n',
  );
  assert.equal(t.length, 1);
  assert.equal(t[0].titre, 'A');
  assert.deepEqual(t[0].rangees, [
    { X: '1', Y: '2' },
    { X: '3', Y: '4' },
  ]);
});

test('25 contacts dans l ordre physique, tous présents dans les tables', () => {
  const d = extraireDonnees(source);
  assert.equal(d.contacts.length, 25);
  assert.deepEqual(
    d.contacts.map((c) => c.id),
    ORDRE,
  );
  assert.equal(new Set(ORDRE).size, 25);
});

test('l ordre physique est celui du texte alternatif de la source', () => {
  const alt = /contacts de gauche à droite : ([^.]*?), avec/.exec(source)[1];
  // « P3, P0, P4 à P7, P1, P8 à P12, P2, P13 à P16, 3V3, P19, P20 et GND »
  const attendu = [];
  for (const m of alt.replace(' et ', ', ').split(', ')) {
    const plage = /^P(\d+) à P(\d+)$/.exec(m);
    if (plage) for (let n = +plage[1]; n <= +plage[2]; n++) attendu.push(`P${n}`);
    else attendu.push(m);
  }
  const reel = ORDRE.filter((id) => !['P17', 'P18', 'P21', 'P22'].includes(id));
  assert.deepEqual(reel, attendu);
});

test('anneaux : P0, P1, P2 (colonne Croc), 3V3 et GND', () => {
  const d = extraireDonnees(source);
  assert.deepEqual(
    d.contacts.filter((c) => c.croc).map((c) => c.id),
    ['P0', 'P1', 'P2', '3V3', 'GND'],
  );
});

test('fonctions lues dans les tables', () => {
  const d = Object.fromEntries(extraireDonnees(source).contacts.map((c) => [c.id, c]));
  assert.deepEqual(d.P10.fonctions, ['Analogique', 'GPIO', 'PWM']);
  assert.equal(d.P5.bouton, 'A');
  assert.equal(d.P11.bouton, 'B');
  assert.equal(d.P13.bus, 'SPI2');
  assert.equal(d.P13.ligne, 'SCK');
  assert.equal(d.P20.ligne, 'SDA');
  assert.equal(d.P4.mcu, 'PA4');
  assert.equal(d.P17.type, 'pwr');
  assert.equal(d.P22.type, 'gnd');
});

test('pas d UART sur le connecteur de bord', () => {
  for (const contenu of Object.values(toutGenerer(source))) {
    assert.doesNotMatch(contenu, /\bUART\b/i);
  }
});

test('un changement de la table change les fichiers générés', () => {
  const modifie = source.replace(
    '| P5  | GPIO      | GPIO1_EDGE_BOUTON_A | PA7 ',
    '| P5  | GPIO      | GPIO1_EDGE_BOUTON_A | PA8 ',
  );
  assert.notEqual(modifie, source);
  const avant = toutGenerer(source);
  const apres = toutGenerer(modifie);
  for (const k of Object.keys(avant)) assert.notEqual(avant[k], apres[k], k);
});

test('un contact manquant dans les tables fait échouer la génération', () => {
  const sans = source.replace(/^\| P9 .*\n/m, '');
  assert.throws(() => extraireDonnees(sans), /P9/);
});

test('un contact inconnu dans les tables fait échouer la génération', () => {
  const avec = source.replace(
    '| P16 | GPIO      | GPIO8_EDGE          | PE4           | -                     |',
    '| P16 | GPIO      | GPIO8_EDGE          | PE4           | -                     |\n| P31 | GPIO      | GPIO9_EDGE          | PE5           | -                     |',
  );
  assert.notEqual(avec, source);
  assert.throws(() => extraireDonnees(avec), /P31/);
});

test('le SVG nomme chaque contact et les deux thèmes diffèrent', () => {
  const d = extraireDonnees(source);
  const clair = genererSvg(d, 'clair');
  const sombre = genererSvg(d, 'sombre');
  for (const id of ['P0', 'P3', 'P10', 'P16', 'P19', '3V3', 'GND'])
    assert.ok(clair.includes(`>${id}</text>`), id);
  assert.notEqual(clair, sombre);
  assert.match(clair, /Ne jamais relier 3V3 et GND/);
});

test('JSON et SVG versionnés = génération depuis edge-connector.md (lancer npm run brochage)', () => {
  const sorties = toutGenerer(source);
  const chemins = [SORTIE_JSON, SORTIE_SVG.clair, SORTIE_SVG.sombre];
  for (const relatif of chemins) {
    assert.equal(
      fs.readFileSync(path.join(RACINE, relatif), 'utf8'),
      sorties[relatif],
      `${relatif} n'est plus à jour : node scripts/brochage-edge.mjs`,
    );
  }
});

test('les anneaux 3V3 et GND sont bien documentés dans power-pins.md', () => {
  const alim = fs.readFileSync(
    path.join(RACINE, 'docs/hardware/pin-mapping/power-pins.md'),
    'utf8',
  );
  assert.match(alim, /\| 3V3\s+\| Edge Connector \/ Croc/);
  assert.match(alim, /\| GND\s+\| Edge Connector \/ Croc/);
});
