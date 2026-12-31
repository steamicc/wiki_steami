import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PRODUITS, produitsDe } from './produits.mjs';

const lire = (chemin) => readFileSync(new URL(chemin, import.meta.url), 'utf8');
const page = lire('../../../docs/hardware/ou-se-procurer.md');

test('chaque module photographié a un produit et un seul', () => {
  const objet = lire('./index.js').match(/const MODULES = \{([\s\S]*?)\n\};/)[1];
  const photos = [...objet.matchAll(/^ {2}'?([a-z-]+)'?: \[/gm)].map((m) => m[1]);
  const vendus = Object.values(PRODUITS).flatMap((p) => p.modules);
  assert.ok(photos.length > 0);
  assert.deepEqual([...vendus].sort(), [...photos].sort());
});

test('un module de deux kits donne deux produits, sans doublon', () => {
  const noms = produitsDe(['keycap-button', 'rotary-button', 'dial-button']).map((p) => p.nom);
  assert.deepEqual(noms, ['kit A', 'Climate Action Kit']);
});

test('un module inconnu est refusé', () => {
  assert.throws(() => produitsDe(['inconnu']), /inconnu/);
});

// Le contrôle hebdomadaire des liens ne lit que les pages : une adresse du composant doit y être.
test('la page d’achat a la section et l’adresse de chaque produit', () => {
  for (const [ancre, { url }] of Object.entries(PRODUITS)) {
    assert.ok(page.includes(`{#${ancre}}`), `section ${ancre}`);
    assert.ok(page.includes(`(${url})`), `adresse de ${ancre}`);
  }
});
