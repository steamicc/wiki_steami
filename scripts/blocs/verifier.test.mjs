// Contrôle des produits des blocs dans le build.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import { verifier } from './verifier.mjs';

const COMMIT = 'a'.repeat(40);
const programmes = [
  { nom: 'carte-version', page: 'docs/carte.md', code: 'print(1)\n', empreinte: 'e1' },
];
const entree = { page: 'docs/carte.md', empreinte: 'e1', interfaces: COMMIT };
const tousPresents = () => true;

test('tout concorde → aucune erreur', () => {
  assert.deepEqual(verifier(programmes, { 'carte-version': entree }, COMMIT, tousPresents), []);
});

test('aucun programme marqué → aucune erreur', () => {
  assert.deepEqual(verifier([], {}, COMMIT, tousPresents), []);
});

test('programme sans entrée → lancer le workflow Blocs', () => {
  const erreurs = verifier(programmes, {}, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /carte-version/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('empreinte différente → message avec la page', () => {
  const manifeste = { 'carte-version': { ...entree, empreinte: 'autre' } };
  const erreurs = verifier(programmes, manifeste, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /docs\/carte\.md/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('interfaces ≠ commit épinglé → lancer le workflow Blocs', () => {
  const manifeste = { 'carte-version': { ...entree, interfaces: 'b'.repeat(40) } };
  const erreurs = verifier(programmes, manifeste, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /interfaces/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('<nom>.svg ou <nom>.py manquant → message nommant le fichier', () => {
  const erreurs = verifier(
    programmes,
    { 'carte-version': entree },
    COMMIT,
    (nom, ext) => ext !== 'svg',
  );
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /carte-version\.svg/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
  const deux = verifier(programmes, { 'carte-version': entree }, COMMIT, () => false);
  assert.equal(deux.length, 2);
});

test('entrée sans programme marqué → ignorée', () => {
  assert.deepEqual(
    verifier([], { orphelin: entree }, COMMIT, () => false),
    [],
  );
});
