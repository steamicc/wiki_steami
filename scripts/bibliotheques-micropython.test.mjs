// Tests des contrôles des bibliothèques téléchargées par fetch-firmwares.sh (le
// script lui-même : scripts/tests/test_fetch_firmwares.py).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import { fichiersAttendus, lireSommes, nomsDuPaquet } from './bibliotheques-micropython.mjs';

const A = 'a'.repeat(64);
const B = 'b'.repeat(64);
const SOMMES = `${A}  steami-micropython-firmware-v1.0.0.bin\n${B}  jacdac.mpy\n`;
const paquet = (...noms) => JSON.stringify({ urls: noms.map((n) => [n, 'https://x/latest']) });

test('fichiersAttendus : noms du package.json, empreintes de SHA256SUMS', () => {
  assert.deepEqual(fichiersAttendus(paquet('jacdac.mpy'), SOMMES, 'v1.0.0', A), [
    { nom: 'jacdac.mpy', sha256: B },
  ]);
});

test('fichiersAttendus : SHA256SUMS d’un autre firmware ou fichier absent → refus', () => {
  assert.throws(() => fichiersAttendus(paquet('jacdac.mpy'), SOMMES, 'v1.0.0', B), /épinglé/);
  assert.throws(() => fichiersAttendus(paquet('jacdac.mpy'), SOMMES, 'v1.0.1', A), /épinglé/);
  assert.throws(() => fichiersAttendus(paquet('autre.mpy'), SOMMES, 'v1.0.0', A), /absent/);
});

test('lireSommes : ligne inattendue ou nom en double → refus', () => {
  assert.throws(() => lireSommes('<html>'), /inattendue/);
  assert.throws(() => lireSommes(`${A}  ../x.mpy\n`), /inattendue/);
  assert.throws(() => lireSommes(`${A}  x.mpy\n${B}  x.mpy\n`), /double/);
});

test('nomsDuPaquet : seulement des modules .mpy à plat, une fois chacun', () => {
  for (const texte of [
    '{',
    'null',
    '{"urls": []}',
    '{"urls": ["jacdac.mpy"]}',
    '{"urls": [["a.mpy", "x"]], "deps": [["b", "latest"]]}',
    paquet('../a.mpy'),
    paquet('/a.mpy'),
    paquet('a/b.mpy'),
    paquet('main.py'),
    paquet('a.mpy', 'A.mpy'),
  ]) {
    assert.throws(() => nomsDuPaquet(texte), /package\.json/, texte);
  }
});
