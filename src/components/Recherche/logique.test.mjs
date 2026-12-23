// Tests de la logique de la recherche.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  adresse,
  annonce,
  choixInitial,
  filtres,
  langageIndexe,
  presenter,
  TOUS,
} from './logique.mjs';

test('la recherche part du langage de la page en cours', () => {
  assert.equal(choixInitial('/docs/software/arduino/explorer/ecran'), 'arduino');
  assert.equal(choixInitial('/docs/hardware/ecran'), TOUS);
  assert.equal(choixInitial('/'), TOUS);
});

test('une page hors des trois langages est commune', () => {
  assert.equal(langageIndexe('/docs/software/blocs'), 'blocs');
  assert.equal(langageIndexe('/docs/software/pour-la-classe'), 'commun');
});

test('un langage garde les pages communes, « Tout le wiki » ne filtre rien', () => {
  assert.deepEqual(filtres('blocs'), { langage: { any: ['blocs', 'commun'] } });
  assert.deepEqual(filtres(TOUS), {});
});

test("l'adresse perd sa barre finale et garde son ancre", () => {
  assert.equal(adresse('/docs/ecran/#effacer'), '/docs/ecran#effacer');
  assert.equal(adresse('/docs/ecran/'), '/docs/ecran');
});

test('un résultat nomme son langage et ses sections, sans répéter la page', () => {
  const r = presenter({
    url: '/docs/software/arduino/ecran/',
    meta: { title: 'Écran', fil: 'Arduino › Explorer la carte › Écran' },
    excerpt: 'un <mark>texte</mark>',
    filters: { langage: ['arduino'] },
    sub_results: [
      { title: 'Écran', url: '/docs/software/arduino/ecran/' },
      { title: 'Effacer', url: '/docs/software/arduino/ecran/#effacer' },
      { title: 'Couleurs', url: '/docs/software/arduino/ecran/#couleurs' },
      { title: 'Cercle', url: '/docs/software/arduino/ecran/#cercle' },
    ],
  });
  assert.equal(r.langage, 'Arduino');
  assert.equal(r.fil, 'Explorer la carte › Écran');
  assert.deepEqual(r.sections, [
    { url: '/docs/software/arduino/ecran#effacer', titre: 'Effacer' },
    { url: '/docs/software/arduino/ecran#couleurs', titre: 'Couleurs' },
  ]);
});

test('une page commune ne nomme aucun langage', () => {
  const r = presenter({
    url: '/docs/hardware/',
    meta: { title: 'Écran', fil: 'Matériel › Composants' },
    excerpt: '',
    filters: { langage: ['commun'] },
  });
  assert.equal(r.langage, null);
  assert.equal(r.fil, 'Matériel › Composants');
  assert.deepEqual(r.sections, []);
});

test('annonce', () => {
  assert.equal(annonce(0), 'Aucune page trouvée');
  assert.equal(annonce(1), '1 page trouvée');
  assert.equal(annonce(12), '12 pages trouvées');
});
