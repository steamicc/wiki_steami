// Tests du plugin remark d'import de fichiers (en-tête des croquis du sample).
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { stripSampleHeader } = require('./remark-code-file.js');

const ENTETE = '// Croquis de la page du wiki « Capteurs et écran (docs/x.md) ».\n\n';
const SAMPLE = '.external/arduino-steami-sample/examples/ECRAN/A/A.ino';

test("retire l'en-tête des croquis du sample", () => {
  assert.equal(stripSampleHeader(`${ENTETE}void setup() {}\n`, SAMPLE), 'void setup() {}\n');
});

test('garde un croquis sans en-tête', () => {
  assert.equal(stripSampleHeader('void setup() {}\n', SAMPLE), 'void setup() {}\n');
});

test('ne touche pas aux fichiers des autres dépôts', () => {
  const autre = '.external/arduino-steami-lib/examples/A/A.ino';
  assert.equal(stripSampleHeader(`${ENTETE}x\n`, autre), `${ENTETE}x\n`);
});

const { stripSampleDocstring } = require('./remark-code-file.js');
const PROGRAMME = '.external/micropython-steami-sample/examples/activites/led-blink/main.py';
const DOC = '"""Titre.\n\nSuite de la description.\n"""\n';

test('docstring de tête et lignes vides suivantes retirées', () => {
  assert.equal(stripSampleDocstring(`${DOC}\n\nimport time\n`, PROGRAMME), 'import time\n');
});

test('docstring sur une seule ligne, guillemets simples', () => {
  assert.equal(stripSampleDocstring('"""Une ligne."""\nx = 1\n', PROGRAMME), 'x = 1\n');
  assert.equal(stripSampleDocstring("'''Une ligne.'''\nx = 1\n", PROGRAMME), 'x = 1\n');
});

test('rien à retirer : commentaire ou shebang avant, pas de docstring, préfixe r', () => {
  for (const code of [
    `# commentaire\n${DOC}x = 1\n`,
    `#!/usr/bin/env python\n${DOC}x = 1\n`,
    'import time\n"""pas une docstring"""\n',
    `r${DOC}x = 1\n`,
    '\n' + DOC + 'x = 1\n',
  ]) {
    assert.equal(stripSampleDocstring(code, PROGRAMME), code);
  }
});

test('rien retiré : code après les guillemets fermants, docstring non fermée, fichier vide ensuite', () => {
  for (const code of [
    '"""Doc.""" ; x = 1\ny = 2\n',
    '"""Jamais fermée\nx = 1\n',
    DOC,
    `${DOC}\n\n`,
  ]) {
    assert.equal(stripSampleDocstring(code, PROGRAMME), code);
  }
});

test('guillemet échappé dans la docstring', () => {
  assert.equal(stripSampleDocstring('"""a \\""" b"""\nx = 1\n', PROGRAMME), 'x = 1\n');
});

test('la variante main-vittascience.py perd aussi sa docstring', () => {
  const variante = PROGRAMME.replace(/main\.py$/, 'main-vittascience.py');
  assert.equal(stripSampleDocstring(`${DOC}\nx = 1\n`, variante), 'x = 1\n');
});

test('seuls les main.py (et main-vittascience.py) du sample sont concernés', () => {
  const code = `${DOC}x = 1\n`;
  for (const chemin of [
    '.external/micropython-steami-sample/examples/activites/led-blink/led.py',
    '.external/micropython-steami-sample/examples/main.py',
    '.external/micropython-steami-lib/lib/a/examples/main.py',
    '.external/micropython-steami-sample/examples/a/b/c/main.py',
    '.external/micropython-steami-sample/examples/a/b/main-autre.py',
  ]) {
    assert.equal(stripSampleDocstring(code, chemin), code);
  }
});
