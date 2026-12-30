// cspell:ignore Ecran ecran fache
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ECRANS, pourcent } from './ecrans.mjs';

const page = readFileSync('docs/software/micropython/reference/ecran-et-maquettes.md', 'utf8');

test('chaque écran du tableau a sa section et sa comparaison dans la page', () => {
  for (const { nom, ancre } of ECRANS) {
    assert.ok(page.includes(`{#${ancre}}`), `section {#${ancre}} absente`);
    assert.ok(page.includes(`nom="${nom}"`), `comparaison ${nom} absente`);
  }
  const compares = [...page.matchAll(/<EcranMaquette[^>]*nom="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(compares.sort(), ECRANS.map(({ nom }) => nom).sort());
});

test('un score s’écrit en pourcentage entier', () => {
  assert.equal(pourcent(82.5), '83\u00a0%');
});
