// Tests du rapport de parité MicroPython / Arduino (scripts/parite.mjs) :
// appariement des pages par chemin, comparaison des sections et des fonctions,
// lecture du code des blocs file=, et script entier sur un arbre factice.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  ancresPage,
  apparier,
  comparerFonctions,
  comparerSections,
  lireCode,
  motsTitre,
  nomFonction,
  normaliserTitre,
} from './parite.mjs';

const SCRIPT = path.join(path.dirname(new URL(import.meta.url).pathname), 'parite.mjs');

// Écrit un arbre factice { 'chemin/relatif.md': 'contenu' } dans un dossier temporaire.
function arbre(fichiers) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'parite-'));
  for (const [relatif, contenu] of Object.entries(fichiers)) {
    const chemin = path.join(racine, relatif);
    fs.mkdirSync(path.dirname(chemin), { recursive: true });
    fs.writeFileSync(chemin, contenu);
  }
  return racine;
}

test('apparier : même chemin relatif, jumelle: aucune, dossier exemples', () => {
  const racine = arbre({
    'micropython/x.md': '# X\n',
    'arduino/x.md': '# X\n',
    'micropython/capteurs/index.md': '# Capteurs\n',
    'arduino/capteurs/index.md': '# Capteurs\n',
    'micropython/seule.md': '# Seule\n',
    'arduino/autre.md': '# Autre\n',
    'micropython/essayer.md': '---\njumelle: aucune\n---\n\n# Essayer\n',
    'arduino/exemples/y.md': '# Y\n',
    'arduino/exemples/index.md': '# Exemples\n',
  });
  const r = apparier(racine);
  assert.deepEqual(r.paires, [
    { micropython: 'capteurs/index.md', arduino: 'capteurs/index.md' },
    { micropython: 'x.md', arduino: 'x.md' },
  ]);
  assert.deepEqual(r.seules, { micropython: ['seule.md'], arduino: ['autre.md'] });
  assert.deepEqual(r.voulues, { micropython: ['essayer.md'], arduino: [] });
  assert.deepEqual(r.exclues, ['exemples/index.md', 'exemples/y.md']);
});

test('normaliserTitre retire casse, accents et ponctuation', () => {
  assert.equal(
    normaliserTitre('Température, humidité : pression !'),
    'temperature humidite pression',
  );
  assert.equal(normaliserTitre('Constantes (`const.py`)'), 'constantes constpy');
});

test('motsTitre retire les petits mots', () => {
  assert.deepEqual(
    motsTitre("Pression, humidité et température de l'air"),
    new Set(['pression', 'humidite', 'temperature', 'air']),
  );
});

test('comparerSections rapproche des titres aux mots dans un autre ordre', () => {
  const r = comparerSections(
    '## Température, humidité, pression\n',
    '## Pression, humidité et température\n',
  );
  assert.equal(r.communes.length, 1);
  assert.equal(r.communes[0].a, 'Température, humidité, pression');
  assert.equal(r.communes[0].b, 'Pression, humidité et température');
  assert.equal(r.communes[0].ancreA, 'température-humidité-pression');
  assert.equal(r.communes[0].ancreB, 'pression-humidité-et-température');
  assert.deepEqual(r.seulementA, []);
  assert.deepEqual(r.seulementB, []);
});

test('comparerSections rapproche « pilote » et « driver »', () => {
  const r = comparerSections(
    '## Avec le pilote LIS2MDL\n\n## Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS\n',
    '## Avec le driver LIS2MDL\n\n## Avec les drivers WSEN-PADS, WSEN-HIDS et BME280\n',
  );
  assert.equal(r.communes.length, 2);
  assert.deepEqual(r.seulementA, []);
  assert.deepEqual(r.seulementB, []);
});

test('la liste d’exclusions de départ couvre les bus et fonctions standard', () => {
  const python = 'i2c = I2C(1)\nprint("{}".format(hex(c.device_id())))';
  const cpp = 'Wire.begin(); snprintf(buf, 8, "%d", c.deviceId());';
  assert.deepEqual(comparerFonctions(python, cpp), {
    communes: ['deviceid'],
    seulementA: [],
    seulementB: [],
  });
});

test('comparerSections signale des titres différents', () => {
  const r = comparerSections('## Graphe\n', '## Graphe et historique\n');
  assert.deepEqual(r.communes, []);
  assert.deepEqual(
    r.seulementA.map((s) => s.titre),
    ['Graphe'],
  );
  assert.deepEqual(
    r.seulementB.map((s) => s.titre),
    ['Graphe et historique'],
  );
});

test('comparerSections ignore les titres des blocs de code et le niveau 4', () => {
  const a = '## Exemple\n\n```cpp\n#include <Wire.h>\n## pas un titre\n```\n\n#### Détail\n';
  const r = comparerSections(a, '## Exemple\n');
  assert.equal(r.communes.length, 1);
  assert.deepEqual(r.seulementA, []);
});

test('comparerSections range à part les sections voulues d’un seul côté', () => {
  const r = comparerSections(
    '## Commun\n',
    '## Commun\n\n## De MicroPython à Arduino\n',
    [],
    ['De MicroPython à Arduino'],
  );
  assert.deepEqual(r.seulementB, []);
  assert.deepEqual(
    r.voulues.map((s) => [s.cote, s.titre]),
    [['b', 'De MicroPython à Arduino']],
  );
});

test('ancresPage suit les identifiants de Docusaurus', () => {
  const md = [
    '# Boussole : magnétomètre',
    '## Carte tenue inclinée',
    '## Exemple',
    '### Exemple',
    '## Constantes (`const.py`)',
    '## BasicReader {#basicreader}',
    '## Avec <abbr>BLE</abbr>',
  ].join('\n\n');
  const ancres = ancresPage(md);
  assert.deepEqual(
    ancres.filter((a) => a.sure).map((a) => a.id),
    [
      'boussole--magnétomètre',
      'carte-tenue-inclinée',
      'exemple',
      'exemple-1',
      'constantes-constpy',
      'basicreader',
    ],
  );
  // Un titre avec du JSX n'a pas d'ancre sûre : jamais lié.
  assert.equal(ancres.at(-1).sure, false);
});

test('nomFonction rapproche snake_case et camelCase', () => {
  assert.equal(nomFonction('heading_tilt_compensated'), 'headingtiltcompensated');
  assert.equal(nomFonction('headingTiltCompensated'), 'headingtiltcompensated');
});

test('comparerFonctions rapproche les conventions de nommage', () => {
  const r = comparerFonctions('c.heading_tilt_compensated()', 'c.headingTiltCompensated();', []);
  assert.deepEqual(r, { communes: ['headingtiltcompensated'], seulementA: [], seulementB: [] });
});

test('comparerFonctions ignore exclusions, chaînes et commentaires', () => {
  const python = 'print("Calibration (12 s)")\n# lire(x) plus tard\nc.calibrate(12)\nc.heading()';
  const cpp = 'Serial.println("ok (1)"); // brancher(x)\nc.calibrate(12);\ndelay(10);';
  const r = comparerFonctions(python, cpp, ['print', 'println', 'delay', 'Serial']);
  assert.deepEqual(r, { communes: ['calibrate'], seulementA: ['heading'], seulementB: [] });
});

test('lireCode lit les blocs et les fichiers file=, et note les fichiers absents', () => {
  const site = arbre({ '.external/lib/ok.ino': 'void setup() { c.begin(); }\n' });
  const md = [
    '```cpp file=.external/lib/ok.ino',
    '```',
    '',
    '```cpp file=.external/lib/absent.ino',
    '```',
    '',
    '```python',
    'c.heading()',
    '```',
    '',
    '```bash',
    'mpremote run(x)',
    '```',
  ].join('\n');
  const r = lireCode('docs/software/arduino/x.md', md, site);
  assert.match(r.code, /c\.begin\(\)/);
  assert.match(r.code, /c\.heading\(\)/);
  assert.doesNotMatch(r.code, /mpremote/);
  assert.deepEqual(r.nonLus, ['.external/lib/absent.ino']);
});

test('le script entier sort en 0 avec des écarts et écrit ses sorties', () => {
  const site = arbre({
    'docs/software/micropython/capteurs/boussole.md':
      '# Boussole\n\n## Carte tenue inclinée\n\n```python\nc.heading_tilt_compensated()\n```\n\n## Le champ\n',
    'docs/software/arduino/capteurs/boussole.md':
      '# Boussole\n\n## Carte tenue inclinée\n\n```cpp file=.external/absent.ino\n```\n',
    'docs/software/micropython/seule.md': '# Seule\n',
    'docs/software/arduino/exemples/y.md': '# Y\n',
  });
  const resume = path.join(site, 'resume.md');
  const r = spawnSync(process.execPath, [SCRIPT, '--site', site], {
    encoding: 'utf-8',
    env: { ...process.env, GITHUB_STEP_SUMMARY: resume },
  });
  assert.equal(r.status, 0, r.stderr);

  const page = fs.readFileSync(path.join(site, 'docs/software/parite.md'), 'utf-8');
  assert.match(page, /^---\n[\s\S]*unlisted: true[\s\S]*\n---\n/);
  assert.match(page, /# Parité MicroPython \/ Arduino/);
  assert.match(page, /\(\.\/micropython\/seule\.md\)/);
  assert.match(page, /\(\.\/micropython\/capteurs\/boussole\.md#le-champ\)/);
  assert.match(page, /\.external\/absent\.ino/);

  const jumelles = JSON.parse(fs.readFileSync(path.join(site, 'src/data/jumelles.json'), 'utf-8'));
  assert.deepEqual(jumelles['/docs/software/micropython/capteurs/boussole'], {
    jumelle: '/docs/software/arduino/capteurs/boussole',
    ancres: ['carte-tenue-inclinée'],
  });
  assert.equal(
    jumelles['/docs/software/arduino/capteurs/boussole'].jumelle,
    '/docs/software/micropython/capteurs/boussole',
  );
  assert.equal(jumelles['/docs/software/micropython/seule'], undefined);

  assert.match(fs.readFileSync(resume, 'utf-8'), /Parité MicroPython \/ Arduino/);
});

test('les pages index donnent l’adresse du dossier', () => {
  const site = arbre({
    'docs/software/micropython/index.md': '# MicroPython\n',
    'docs/software/arduino/index.md': '# Arduino\n',
    'docs/software/micropython/capteurs/index.md': '# Capteurs\n',
    'docs/software/arduino/capteurs/index.md': '# Capteurs\n',
  });
  const r = spawnSync(process.execPath, [SCRIPT, '--site', site], { encoding: 'utf-8' });
  assert.equal(r.status, 0, r.stderr);
  const jumelles = JSON.parse(fs.readFileSync(path.join(site, 'src/data/jumelles.json'), 'utf-8'));
  assert.equal(jumelles['/docs/software/micropython'].jumelle, '/docs/software/arduino');
  assert.equal(
    jumelles['/docs/software/arduino/capteurs'].jumelle,
    '/docs/software/micropython/capteurs',
  );
});
