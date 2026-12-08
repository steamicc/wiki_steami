// Tests des décisions pures du bouton « Essayer sur la carte » (MicroPython).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  TEXTE_CARTE_OCCUPEE,
  TEXTE_DUREE_INSTALLATION,
  TEXTE_EFFACEMENT,
  comparerVersions,
  decisionFirmware,
  decisionMiseAJour,
  diagnosticSansInvite,
  annexesPourVittascience,
  lienVittascience,
  lireFirmwareEpingle,
  modeVittascience,
  lireVersionSteami,
  texteInstallation,
  texteMiseAJourDaplink,
  URL_VITTASCIENCE,
} from './logique.mjs';

const EPINGLEE = 'v0.29.0';

test('decisionFirmware : absent sans MicroPython', () => {
  assert.equal(decisionFirmware({ micropython: false, version: null }, EPINGLEE), 'absent');
});

test('decisionFirmware : ancien sans version (pas de steami.version)', () => {
  assert.equal(decisionFirmware({ micropython: true, version: null }, EPINGLEE), 'ancien');
});

test('decisionFirmware : dev jamais mis à jour', () => {
  assert.equal(decisionFirmware({ micropython: true, version: 'dev' }, EPINGLEE), 'dev');
});

test('decisionFirmware : plus ancien, égal, plus récent', () => {
  assert.equal(decisionFirmware({ micropython: true, version: 'v0.28.9' }, EPINGLEE), 'ancien');
  assert.equal(decisionFirmware({ micropython: true, version: 'v0.29.0' }, EPINGLEE), 'a-jour');
  assert.equal(decisionFirmware({ micropython: true, version: 'v0.30.1' }, EPINGLEE), 'a-jour');
});

test('comparerVersions : comparaison numérique', () => {
  assert.equal(comparerVersions('v0.28.10', 'v0.28.9'), 1);
  assert.equal(comparerVersions('v0.28.9', 'v0.28.10'), -1);
  assert.equal(comparerVersions('v1.0.0', 'v1.0.0'), 0);
  assert.equal(comparerVersions('v1.0.0', 'v0.99.99'), 1);
});

function vue(octets) {
  return new DataView(Uint8Array.from(octets).buffer);
}
const STM1 = [0x53, 0x54, 0x4d, 0x31];

test('lireVersionSteami : lit le numéro et la date (little-endian)', () => {
  const r = new DataView(new ArrayBuffer(64));
  r.setUint8(0, 0x9f);
  STM1.forEach((o, i) => r.setUint8(1 + i, o));
  r.setUint32(5, 3, true);
  r.setUint32(9, 20261125, true);
  assert.deepEqual(lireVersionSteami(r), { numero: 3, date: 20261125 });
});

test('lireVersionSteami : null si trop court, sans marque ou absent', () => {
  assert.equal(lireVersionSteami(null), null);
  assert.equal(lireVersionSteami(vue([0x9f])), null);
  assert.equal(lireVersionSteami(vue(new Array(64).fill(0))), null);
});

test('lireFirmwareEpingle : accepte le JSON du wiki, refuse le reste', () => {
  const json = { release: '2026-11-25.3', numero: 3, date: 20261125, taille: 1, sha256: 'x' };
  assert.deepEqual(lireFirmwareEpingle(json), {
    release: '2026-11-25.3',
    numero: 3,
    date: 20261125,
  });
  assert.equal(lireFirmwareEpingle(null), null);
  assert.equal(lireFirmwareEpingle({}), null);
  assert.equal(lireFirmwareEpingle({ release: 'x', numero: 0, date: 20261125 }), null);
  assert.equal(lireFirmwareEpingle({ release: 'x', numero: '3', date: 20261125 }), null);
  assert.equal(lireFirmwareEpingle({ release: 'x', numero: 3, date: 1125 }), null);
});

test('decisionMiseAJour : date puis numéro, 0 dev, illisible ancien', () => {
  const epingle = { release: '2026-11-25.3', numero: 3, date: 20261125 };
  assert.equal(decisionMiseAJour(null, epingle), 'ancien');
  assert.equal(decisionMiseAJour({ numero: 0, date: 0 }, epingle), 'dev');
  assert.equal(decisionMiseAJour({ numero: 2, date: 20261125 }, epingle), 'ancien');
  assert.equal(decisionMiseAJour({ numero: 3, date: 20261125 }, epingle), 'a-jour');
  assert.equal(decisionMiseAJour({ numero: 4, date: 20261125 }, epingle), 'a-jour');
  assert.equal(decisionMiseAJour({ numero: 90, date: 20261001 }, epingle), 'ancien');
  assert.equal(decisionMiseAJour({ numero: 1, date: 20261201 }, epingle), 'a-jour');
});

test('diagnosticSansInvite : bannière vue → occupee, sinon absent', () => {
  assert.equal(diagnosticSansInvite({ banniereVue: true }), 'occupee');
  assert.equal(diagnosticSansInvite({ banniereVue: false }), 'absent');
});

test('textes : contiennent la version, la release et les consignes', () => {
  assert.match(texteInstallation('v0.29.0'), /MicroPython v0\.29\.0/);
  // Chaque flash par DAP.js efface toute la flash non protégée (essai du
  // 2026-11-27 sur la V1c) : l'effacement est certain, pas seulement possible.
  assert.match(TEXTE_EFFACEMENT, /l'installation efface les fichiers/);
  assert.doesNotMatch(TEXTE_EFFACEMENT, /peut effacer/);
  assert.match(TEXTE_CARTE_OCCUPEE, /Thonny/);
  assert.match(TEXTE_CARTE_OCCUPEE, /Reset/);
  assert.match(texteMiseAJourDaplink('2026-11-25.3'), /DAPLink.*2026-11-25\.3/);
});

test('texteInstallation : carte muette, sans doute sans MicroPython (constat prudent)', () => {
  assert.equal(
    texteInstallation('v0.29.0', 'absent'),
    'Cette carte ne semble pas avoir MicroPython. Installer MicroPython v0.29.0 pour essayer cet exemple.',
  );
});

test('texteInstallation : MicroPython plus ancien que celui du wiki', () => {
  assert.equal(
    texteInstallation('v0.29.0', 'ancien'),
    'La version de MicroPython de cette carte est plus ancienne que celle du wiki. Installer MicroPython v0.29.0 pour essayer cet exemple.',
  );
});

// Mesure : 37 s du clic à la sortie du programme (V1c, Chrome 158).
test('TEXTE_DUREE_INSTALLATION : moins d’une minute', () => {
  assert.match(TEXTE_DUREE_INSTALLATION, /moins d'une minute/);
  assert.doesNotMatch(TEXTE_DUREE_INSTALLATION, /environ/);
});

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
