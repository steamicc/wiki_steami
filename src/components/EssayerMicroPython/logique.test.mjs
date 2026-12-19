// Tests du lien Vittascience du composant EssayerMicroPython (les décisions sur la carte sont
// testées dans le paquet @steamicc/board-connection).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  URL_VITTASCIENCE,
  annexesPourVittascience,
  lienEditeur,
  lienVittascience,
  modeVittascience,
} from './logique.mjs';

// --- Vittascience -------------------------------------------------------------

function codeDuLien(lien) {
  const url = new URL(lien);
  const valeur = new URLSearchParams(url.hash.slice(1)).get('code');
  assert.match(valeur, /^[A-Za-z0-9_-]*$/);
  return Buffer.from(valeur, 'base64url').toString('utf8');
}

test('lienVittascience : ouvre le mode code de l’interface STeaMi de vittascience.steami.cc', () => {
  const url = new URL(lienVittascience('print(1)\n'));
  assert.equal(url.origin, 'https://vittascience.steami.cc');
  assert.equal(url.pathname, '/steami/');
  assert.equal(url.searchParams.get('mode'), 'code');
  assert.equal(`${url.origin}${url.pathname}${url.search}`, URL_VITTASCIENCE);
});

test('lienVittascience : le mode blocks ouvre l’éditeur de blocs', () => {
  assert.ok(
    lienVittascience('x', [], 'blocks').startsWith(
      'https://vittascience.steami.cc/steami/?mode=blocks#code=',
    ),
  );
  assert.ok(lienVittascience('x').startsWith('https://vittascience.steami.cc/steami/?mode=code#'));
});

test('lienVittascience : un mode inconnu lève une erreur', () => {
  assert.throws(() => lienVittascience('x', [], 'autre'), /mode inconnu/);
});

test('lienVittascience : le programme est retrouvé à l’identique, accents compris', () => {
  const programme = '# Température en °C\nprint("été ✓ 🌡")\n\tx = 1 + 2 / 3\n';
  assert.equal(codeDuLien(lienVittascience(programme)), programme);
});

test('lienVittascience : toutes les longueurs (sans remplissage =)', () => {
  for (const programme of ['', 'a', 'ab', 'abc', 'abcd', '>>>???']) {
    assert.equal(codeDuLien(lienVittascience(programme)), programme);
  }
});

function annexesDuLien(lien) {
  const valeur = new URLSearchParams(new URL(lien).hash.slice(1)).get('files');
  if (valeur === null) return null;
  assert.match(valeur, /^[A-Za-z0-9_-]*$/);
  return JSON.parse(Buffer.from(valeur, 'base64url').toString('utf8'));
}

test('lienVittascience : sans fichiers annexes, pas de paramètre files', () => {
  assert.equal(annexesDuLien(lienVittascience('print(1)\n')), null);
  assert.equal(annexesDuLien(lienVittascience('print(1)\n', [])), null);
});

test('lienVittascience : les fichiers annexes suivent le programme, accents compris', () => {
  const programme = 'from show_lines import show\nshow("été")\n';
  const fichiers = [
    { nom: 'show_lines.py', contenu: 'def show(t):\n    print("✓", t)\n' },
    { nom: 'servo.py', contenu: '' },
  ];
  const lien = lienVittascience(programme, fichiers);
  assert.equal(codeDuLien(lien), programme);
  assert.deepEqual(annexesDuLien(lien), {
    'show_lines.py': 'def show(t):\n    print("✓", t)\n',
    'servo.py': '',
  });
});

test('annexesPourVittascience : modules Python à plat seulement', () => {
  assert.equal(annexesPourVittascience([]), true);
  assert.equal(annexesPourVittascience([{ nom: 'show_lines.py' }, { nom: '_m2.py' }]), true);
  for (const nom of ['data.json', 'lib/servo.py', '2x.py', 'show-lines.py', 'servo.mpy']) {
    assert.equal(annexesPourVittascience([{ nom: 'ok.py' }, { nom }]), false, nom);
  }
});

test('modeVittascience : éditeur de code par défaut, éditeur de blocs avec « blocs »', () => {
  assert.deepEqual(modeVittascience(true), { mode: 'code', libelle: 'Tester sur Vittascience' });
  assert.deepEqual(modeVittascience('blocs'), {
    mode: 'blocks',
    libelle: 'Ouvrir dans Vittascience',
  });
});

// --- Éditeur en ligne --------------------------------------------------------

test('lienEditeur : ouvre l’aperçu de l’exemple dans python.steami.cc', () => {
  assert.equal(lienEditeur('ecran/montre'), 'https://python.steami.cc/?exemple=ecran/montre');
  const url = new URL(lienEditeur('capteurs/pression-hpa'));
  assert.equal(url.origin, 'https://python.steami.cc');
  assert.equal(url.searchParams.get('exemple'), 'capteurs/pression-hpa');
});

test('lienEditeur : un identifiant mal formé lève une erreur', () => {
  for (const id of ['', 'ecran', 'Ecran/montre', 'ecran/a/b', 'ecran/x&y', '../x/y']) {
    assert.throws(() => lienEditeur(id), /identifiant/, id);
  }
});
