// Mise à jour du manifeste des blocs (static/blocs/blocs.json).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  codeRegenere,
  majManifeste,
  programmesInchanges,
  serialiserManifeste,
} from './manifeste.mjs';

const COMMIT = 'c'.repeat(40);
const ANCIEN_COMMIT = 'a'.repeat(40);

const programme = (nom, empreinte, page = `software/micropython/${nom}.md`) => ({
  nom,
  page,
  code: `print("${nom}")`,
  empreinte,
});
const reussite = (nom) => ({
  input: `/tmp/x/${nom}.py`,
  output: `/tmp/y/${nom}_vitta.py`,
  blockCount: 3,
  generic: [],
  equal: true,
  error: null,
});

test('nouveau programme → entrée ajoutée avec page, empreinte et commit', () => {
  const { manifeste, echecs } = majManifeste({}, [programme('a', '1')], [reussite('a')], COMMIT);
  assert.deepEqual(manifeste, {
    a: { page: 'software/micropython/a.md', empreinte: '1', interfaces: COMMIT },
  });
  assert.deepEqual(echecs, []);
});

test('empreinte changée → entrée mise à jour', () => {
  const ancien = {
    a: { page: 'software/micropython/a.md', empreinte: '1', interfaces: ANCIEN_COMMIT },
  };
  const { manifeste } = majManifeste(ancien, [programme('a', '2')], [reussite('a')], COMMIT);
  assert.deepEqual(manifeste.a, {
    page: 'software/micropython/a.md',
    empreinte: '2',
    interfaces: COMMIT,
  });
});

test('programme en échec → ancienne entrée gardée telle quelle et listée', () => {
  const ancien = {
    a: { page: 'software/micropython/a.md', empreinte: '1', interfaces: ANCIEN_COMMIT },
  };
  const rapport = [
    { ...reussite('a'), equal: false },
    { ...reussite('b'), generic: ['untranslatable_block: import os'] },
    { ...reussite('c'), output: '', error: 'normalization failed: SyntaxError' },
  ];
  const programmes = [programme('a', '2'), programme('b', '3'), programme('c', '4')];
  const { manifeste, echecs } = majManifeste(ancien, programmes, rapport, COMMIT);
  assert.deepEqual(manifeste, ancien);
  assert.deepEqual(
    echecs.map((e) => e.nom),
    ['a', 'b', 'c'],
  );
  assert.match(echecs[0].raison, /code régénéré différent/);
  assert.match(echecs[1].raison, /untranslatable_block: import os/);
  assert.match(echecs[2].raison, /SyntaxError/);
});

test('programme absent du rapport → échec listé', () => {
  const { manifeste, echecs } = majManifeste({}, [programme('a', '1')], [], COMMIT);
  assert.deepEqual(manifeste, {});
  assert.equal(echecs.length, 1);
  assert.equal(echecs[0].nom, 'a');
  assert.match(echecs[0].raison, /absent du rapport/);
});

test('entrée dont la source a disparu → retirée', () => {
  const ancien = {
    a: { page: 'software/micropython/a.md', empreinte: '1', interfaces: COMMIT },
    disparu: { page: 'software/micropython/x.md', empreinte: '9', interfaces: COMMIT },
  };
  const { manifeste, echecs } = majManifeste(
    ancien,
    [programme('a', '1')],
    [reussite('a')],
    COMMIT,
  );
  assert.deepEqual(Object.keys(manifeste), ['a']);
  assert.deepEqual(echecs, []);
});

test('clés triées : même sortie sur deux appels, quel que soit l’ordre', () => {
  const programmes = [programme('zeta', '1'), programme('alpha', '2'), programme('mu', '3')];
  const rapport = [reussite('mu'), reussite('zeta'), reussite('alpha')];
  const premier = majManifeste({}, programmes, rapport, COMMIT);
  const second = majManifeste(premier.manifeste, [...programmes].reverse(), rapport, COMMIT);
  assert.deepEqual(Object.keys(premier.manifeste), ['alpha', 'mu', 'zeta']);
  assert.equal(serialiserManifeste(second.manifeste), serialiserManifeste(premier.manifeste));
});

test('serialiserManifeste → JSON indenté de 2 espaces avec fin de ligne', () => {
  assert.equal(serialiserManifeste({}), '{}\n');
  assert.equal(
    serialiserManifeste({ b: { page: 'p', empreinte: 'e', interfaces: 'i' }, a: {} }),
    '{\n  "a": {},\n  "b": {\n    "page": "p",\n    "empreinte": "e",\n    "interfaces": "i"\n  }\n}\n',
  );
});

test('codeRegenere → code seul, sans l’en-tête du projet Vittascience', () => {
  const projet =
    '"""\nInterface: steami\nNom du projet: x\nDescription: \nToolbox: vittascience\nMode: blocks\n\n' +
    'Blocks: <xml xmlns="https://developers.google.com/blockly/xml"></xml>\n\nProjet généré.\n\n"""\n\n' +
    'from steami import Screen\nprint(1)\n';
  assert.equal(codeRegenere(projet), 'from steami import Screen\nprint(1)\n');
});

test('codeRegenere → erreur sans en-tête', () => {
  assert.throws(() => codeRegenere('print(1)\n'), /en-tête/);
});

test('programmesInchanges → même empreinte, même commit et fichiers présents', () => {
  const ancien = {
    pareil: { page: 'p', empreinte: '1', interfaces: COMMIT },
    modifie: { page: 'p', empreinte: '1', interfaces: COMMIT },
    autre: { page: 'p', empreinte: '1', interfaces: ANCIEN_COMMIT },
    sansfichier: { page: 'p', empreinte: '1', interfaces: COMMIT },
  };
  const programmes = [
    programme('pareil', '1'),
    programme('modifie', '2'),
    programme('autre', '1'),
    programme('sansfichier', '1'),
    programme('nouveau', '1'),
  ];
  const presents = (nom) => nom !== 'sansfichier';
  assert.deepEqual([...programmesInchanges(ancien, programmes, COMMIT, presents)], ['pareil']);
});

test('programme inchangé → entrée gardée sans entrée dans le rapport, pas d’échec', () => {
  const ancien = {
    a: { page: 'software/micropython/a.md', empreinte: '1', interfaces: COMMIT },
  };
  const programmes = [programme('a', '1')];
  const inchanges = programmesInchanges(ancien, programmes, COMMIT, () => true);
  const { manifeste, echecs } = majManifeste(ancien, programmes, [], COMMIT, inchanges);
  assert.deepEqual(manifeste, ancien);
  assert.deepEqual(echecs, []);
});
