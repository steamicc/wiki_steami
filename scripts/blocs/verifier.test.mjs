// Contrôle des produits des blocs dans le build.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import { verifier } from './verifier.mjs';

const COMMIT = 'a'.repeat(40);
const programmes = [
  {
    sample: 'carte/version',
    fichier: 'carte__version',
    page: 'software/blocs/carte.md',
    source: 'main.py',
    code: 'print(1)',
    empreinte: 'e1',
  },
];
const entree = {
  page: 'software/blocs/carte.md',
  source: 'main.py',
  empreinte: 'e1',
  interfaces: COMMIT,
};
const tousPresents = () => true;

test('tout concorde → aucune erreur', () => {
  assert.deepEqual(verifier(programmes, { 'carte/version': entree }, COMMIT, tousPresents), []);
});

test('aucun sample cité → aucune erreur', () => {
  assert.deepEqual(verifier([], {}, COMMIT, tousPresents), []);
});

test('sample sans entrée → lancer le workflow Blocs', () => {
  const erreurs = verifier(programmes, {}, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /carte\/version/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('empreinte différente → message avec le sample et la page', () => {
  const manifeste = { 'carte/version': { ...entree, empreinte: 'autre' } };
  const erreurs = verifier(programmes, manifeste, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /carte\/version\/main\.py/);
  assert.match(erreurs[0], /software\/blocs\/carte\.md/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('interfaces ≠ commit épinglé par le sample → lancer le workflow Blocs', () => {
  const manifeste = { 'carte/version': { ...entree, interfaces: 'b'.repeat(40) } };
  const erreurs = verifier(programmes, manifeste, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /interfaces/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('<page>__<exemple>.svg ou .py manquant → message nommant le fichier', () => {
  const erreurs = verifier(
    programmes,
    { 'carte/version': entree },
    COMMIT,
    (fichier, ext) => ext !== 'svg',
  );
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /static\/blocs\/carte__version\.svg/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
  const deux = verifier(programmes, { 'carte/version': entree }, COMMIT, () => false);
  assert.equal(deux.length, 2);
});

test('entrée dont le sample n’est plus cité → ignorée', () => {
  assert.deepEqual(
    verifier([], { 'x/orphelin': entree }, COMMIT, () => false),
    [],
  );
});
