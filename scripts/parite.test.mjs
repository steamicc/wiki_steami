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
  comparerClasses,
  comparerFonctions,
  comparerSections,
  lireCode,
  motsTitre,
  nomFonction,
  normaliserTitre,
} from './parite.mjs';

const SCRIPT = path.join(path.dirname(new URL(import.meta.url).pathname), 'parite.mjs');
const TITRE_RESUME = /## Parité MicroPython \/ Arduino/g;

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

test('apparier : même chemin relatif, jumelle: aucune, dossier exemples apparié', () => {
  const racine = arbre({
    'micropython/x.md': '# X\n',
    'arduino/x.md': '# X\n',
    'micropython/capteurs/index.md': '# Capteurs\n',
    'arduino/capteurs/index.md': '# Capteurs\n',
    'micropython/seule.md': '# Seule\n',
    'arduino/autre.md': '# Autre\n',
    'micropython/essayer.md': '---\njumelle: aucune\n---\n\n# Essayer\n',
    'micropython/exemples/index.md': '# Exemples\n',
    'arduino/exemples/index.md': '# Exemples\n',
    'micropython/exemples/y.md': '# Y\n',
    'arduino/exemples/y.md': '# Y\n',
    'arduino/exemples/z.md': '# Z\n',
    'micropython/exemples/ecran.md': '---\njumelle: aucune\n---\n\n# Écran\n',
  });
  const r = apparier(racine);
  assert.deepEqual(r.paires, [
    { micropython: 'capteurs/index.md', arduino: 'capteurs/index.md' },
    { micropython: 'exemples/index.md', arduino: 'exemples/index.md' },
    { micropython: 'exemples/y.md', arduino: 'exemples/y.md' },
    { micropython: 'x.md', arduino: 'x.md' },
  ]);
  assert.deepEqual(r.seules, { micropython: ['seule.md'], arduino: ['autre.md', 'exemples/z.md'] });
  assert.deepEqual(r.voulues, { micropython: ['essayer.md', 'exemples/ecran.md'], arduino: [] });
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

test('comparerSections rapproche « expandeur » et « extenseur »', () => {
  const r = comparerSections(
    "### Le D-PAD et les callbacks de l'expandeur\n\n## Pads des expandeurs\n",
    "### Le D-PAD et les callbacks de l'extenseur\n\n## Pads des extenseurs\n",
  );
  assert.deepEqual(
    r.communes.map((c) => [c.ancreA, c.ancreB]),
    [
      ['le-d-pad-et-les-callbacks-de-lexpandeur', 'le-d-pad-et-les-callbacks-de-lextenseur'],
      ['pads-des-expandeurs', 'pads-des-extenseurs'],
    ],
  );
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
    env: { ...process.env, GITHUB_STEP_SUMMARY: resume, PARITE_RESUME: '1' },
  });
  assert.equal(r.status, 0, r.stderr);

  const page = fs.readFileSync(path.join(site, 'docs/software/parite.md'), 'utf-8');
  assert.match(page, /^---\n[\s\S]*unlisted: true[\s\S]*\n---\n/);
  assert.match(page, /# Parité MicroPython \/ Arduino/);
  assert.match(page, /\(\.\/micropython\/seule\.md\)/);
  // Le dossier exemples/ est apparié comme le reste : sans jumelle, sa page est listée.
  assert.match(page, /\(\.\/arduino\/exemples\/y\.md\)/);
  assert.match(page, /\(\.\/micropython\/capteurs\/boussole\.md#le-champ\)/);
  assert.match(page, /\.external\/absent\.ino/);

  const jumelles = JSON.parse(fs.readFileSync(path.join(site, 'src/data/jumelles.json'), 'utf-8'));
  assert.deepEqual(jumelles['/docs/software/micropython/capteurs/boussole'], {
    arduino: { url: '/docs/software/arduino/capteurs/boussole', ancres: ['carte-tenue-inclinée'] },
  });
  assert.equal(
    jumelles['/docs/software/arduino/capteurs/boussole'].micropython.url,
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
  assert.equal(jumelles['/docs/software/micropython'].arduino.url, '/docs/software/arduino');
  assert.equal(
    jumelles['/docs/software/arduino/capteurs'].micropython.url,
    '/docs/software/micropython/capteurs',
  );
});

test('les pages blocs/ sont reliées à leurs jumelles des deux autres langages', () => {
  const site = arbre({
    'docs/software/micropython/capteurs/distance.md': '# Distance\n\n## Lire la distance\n',
    'docs/software/arduino/capteurs/distance.md': '# Distance\n\n## Lire la distance\n',
    'docs/software/blocs/capteurs/distance.md':
      '# Distance\n\n## Lire la distance\n\n## Seulement en blocs\n',
    // Jumelle seulement en blocs : MicroPython y gagne une entrée, Arduino non.
    'docs/software/micropython/ecran.md': '# Écran\n',
    'docs/software/blocs/ecran.md': '# Écran\n\n## Les blocs\n',
    'docs/software/blocs/seule.md': '# Seule\n',
    // jumelle: aucune ne vaut que pour la paire MicroPython / Arduino.
    'docs/software/micropython/essayer.md': '---\njumelle: aucune\n---\n\n# Essayer\n',
    'docs/software/blocs/essayer.md': '# Essayer\n',
    'docs/software/micropython/conventions.md': '# Conventions\n',
  });
  const r = spawnSync(process.execPath, [SCRIPT, '--site', site], { encoding: 'utf-8' });
  assert.equal(r.status, 0, r.stderr);
  const jumelles = JSON.parse(fs.readFileSync(path.join(site, 'src/data/jumelles.json'), 'utf-8'));

  assert.deepEqual(jumelles['/docs/software/blocs/capteurs/distance'], {
    micropython: {
      url: '/docs/software/micropython/capteurs/distance',
      ancres: ['lire-la-distance'],
    },
    arduino: { url: '/docs/software/arduino/capteurs/distance', ancres: ['lire-la-distance'] },
  });
  assert.deepEqual(Object.keys(jumelles['/docs/software/micropython/capteurs/distance']), [
    'arduino',
    'blocs',
  ]);
  assert.deepEqual(jumelles['/docs/software/micropython/capteurs/distance'].blocs.ancres, [
    'lire-la-distance',
    'seulement-en-blocs',
  ]);
  assert.deepEqual(jumelles['/docs/software/micropython/ecran'], {
    blocs: { url: '/docs/software/blocs/ecran', ancres: ['les-blocs'] },
  });
  assert.deepEqual(Object.keys(jumelles['/docs/software/blocs/ecran']), ['micropython']);
  assert.equal(jumelles['/docs/software/blocs/seule'], undefined);
  assert.deepEqual(jumelles['/docs/software/micropython/essayer'], {
    blocs: { url: '/docs/software/blocs/essayer', ancres: [] },
  });
  assert.equal(jumelles['/docs/software/micropython/conventions'], undefined);

  const page = fs.readFileSync(path.join(site, 'docs/software/parite.md'), 'utf-8');
  assert.match(page, /## Blocs/);
  assert.match(page, /avec une jumelle en blocs : 3 sur 4\./);
  assert.match(
    page,
    /### Sans jumelle en blocs\n\n- \[conventions\.md\]\(\.\/micropython\/conventions\.md\)/,
  );
  assert.match(page, /### Seulement en blocs\n\n- \[seule\.md\]\(\.\/blocs\/seule\.md\)/);
});

test('comparerFonctions lit les appels imbriqués', () => {
  assert.deepEqual(
    comparerFonctions('print(hex(c.chip_id()))', 'Serial.println(c.chipId());', []),
    {
      communes: ['chipid'],
      seulementA: ['hex', 'print'],
      seulementB: ['println'],
    },
  );
});

test('comparerFonctions ignore les fonctions définies dans la page', () => {
  const python = [
    'def degres(x):',
    '    return x',
    'class Lecteur:',
    '    def lire(self):',
    '        c.heading()',
    'degres(c.heading())',
  ].join('\n');
  const cpp = [
    'void afficherCap(float cap) {',
    '  c.heading();',
    '}',
    'static bool hautAppuye() { return dpad.wasPressed(); }',
    'int compter(int n);',
    'float moyenne(const float *v, int n) {}',
    'String directionLabel(float h) {}',
    'void loop() { afficherCap(c.heading()); hautAppuye(); compter(2); }',
  ].join('\n');
  const r = comparerFonctions(python, cpp);
  assert.deepEqual(r, { communes: ['heading'], seulementA: [], seulementB: ['waspressed'] });
});

test('comparerFonctions laisse les constructeurs et les objets déclarés aux classes', () => {
  const python = 'bme = BME280(i2c)\nbat = BQ27441(i2c)\nprint(bme.temperature())';
  const cpp = 'SteamiBME280 bme(Steami.wire());\nSteamiGC9A01 affichage;\nbme.temperature();';
  assert.deepEqual(comparerFonctions(python, cpp), {
    communes: ['temperature'],
    seulementA: [],
    seulementB: [],
  });
});

test('comparerClasses rapproche BME280 et SteamiBME280, WSEN_HIDS et SteamiWsenHids', () => {
  const python = [
    'bme = BME280(i2c)',
    'hids = WSEN_HIDS(i2c)',
    'bat = BQ27441(i2c)',
    'class ISM330DLError(Exception): pass',
    'i2c = I2C(1)',
  ].join('\n');
  const cpp = [
    'SteamiBME280 bme(Steami.wire());',
    'static SteamiWsenHids hids(Steami.wire());',
    'SteamiGC9A01 affichage;',
    'String nom = String(3);',
  ].join('\n');
  assert.deepEqual(comparerClasses(python, cpp), {
    communes: ['bme280', 'wsenhids'],
    seulementA: ['BQ27441', 'ISM330DLError'],
    seulementB: ['SteamiGC9A01'],
  });
});

test('`module.Classe(` est une classe, `A::Nom(` et `obj.methode(` des appels', () => {
  const python = [
    'svc = aioble.Service(bluetooth.UUID(0x181A))',
    'ch = aioble.Characteristic(svc, bluetooth.UUID(0x2A6E), read=True)',
    'oled = ssd1327.WS_OLED_128X128_SPI(spi, dc, res, cs)',
    '_ADDR = micropython.const(0x10)',
    '_REG = const(0x0F)',
    'print(Steami.bme280().temperature())',
  ].join('\n');
  const cpp = 'Steami.bme280().temperature();\nSteamiBoard::Version();';
  assert.deepEqual(comparerFonctions(python, cpp), {
    communes: ['bme280', 'temperature'],
    seulementA: [],
    seulementB: ['version'],
  });
  assert.deepEqual(comparerClasses(python, cpp), {
    communes: [],
    seulementA: ['Characteristic', 'Service', 'UUID', 'WS_OLED_128X128_SPI'],
    seulementB: [],
  });
});

test('le résumé ne sort qu’avec PARITE_RESUME=1, une seule fois par étape', () => {
  const site = arbre({
    'docs/software/micropython/x.md': '# X\n\n## A\n',
    'docs/software/arduino/x.md': '# X\n\n## A\n',
  });
  const resume = path.join(site, 'resume.md');
  const lancer = (env) =>
    spawnSync(process.execPath, [SCRIPT, '--site', site], {
      encoding: 'utf-8',
      env: { ...process.env, GITHUB_STEP_SUMMARY: resume, ...env },
    });
  assert.equal(lancer({ PARITE_RESUME: '' }).status, 0);
  assert.equal(fs.existsSync(resume), false, 'résumé écrit sans PARITE_RESUME=1');
  // Deux prebuilds dans la même étape (npm run prebuild relancé) : un seul résumé.
  assert.equal(lancer({ PARITE_RESUME: '1' }).status, 0);
  assert.equal(lancer({ PARITE_RESUME: '1' }).status, 0);
  assert.equal(fs.readFileSync(resume, 'utf-8').match(TITRE_RESUME)?.length, 1);
});

test('une erreur d’écriture du résumé garde jumelles.json', () => {
  const site = arbre({
    'docs/software/micropython/x.md': '# X\n\n## A\n',
    'docs/software/arduino/x.md': '# X\n\n## A\n',
  });
  // Un dossier à la place du fichier : l'ajout au résumé échoue.
  const resume = path.join(site, 'resume');
  fs.mkdirSync(resume);
  const r = spawnSync(process.execPath, [SCRIPT, '--site', site], {
    encoding: 'utf-8',
    env: { ...process.env, GITHUB_STEP_SUMMARY: resume, PARITE_RESUME: '1' },
  });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stderr, /\[parite\] résumé non écrit/);
  const jumelles = JSON.parse(fs.readFileSync(path.join(site, 'src/data/jumelles.json'), 'utf-8'));
  assert.equal(jumelles['/docs/software/micropython/x'].arduino.url, '/docs/software/arduino/x');
});

test('sans ses dépendances, le script sort en 0, écrit les secours et une annotation', () => {
  // Copie du script hors du dépôt : ni node_modules ni plugins/ à côté.
  const ailleurs = arbre({ 'scripts/parite.mjs': fs.readFileSync(SCRIPT, 'utf-8') });
  // Le front matter oblige à charger js-yaml.
  const site = arbre({ 'docs/software/micropython/x.md': '---\ntitle: X\n---\n\n# X\n' });
  const lancer = (env) =>
    spawnSync(process.execPath, [path.join(ailleurs, 'scripts/parite.mjs'), '--site', site], {
      encoding: 'utf-8',
      env: { ...process.env, GITHUB_ACTIONS: '', GITHUB_STEP_SUMMARY: '', ...env },
    });
  const local = lancer({});
  assert.equal(local.status, 0, local.stderr);
  assert.match(local.stderr, /\[parite\] rapport non calculé/);
  assert.doesNotMatch(local.stdout, /::warning/);
  assert.equal(fs.readFileSync(path.join(site, 'src/data/jumelles.json'), 'utf-8'), '{}\n');
  assert.match(fs.readFileSync(path.join(site, 'docs/software/parite.md'), 'utf-8'), /unlisted/);

  const ci = lancer({ GITHUB_ACTIONS: 'true' });
  assert.equal(ci.status, 0, ci.stderr);
  const annotation = ci.stdout.split('\n').find((l) => l.startsWith('::warning title=parite::'));
  assert.ok(annotation, ci.stdout);
  assert.match(annotation, /rapport non calculé/);
});

test('en panne, l’annotation ne sort qu’une fois par étape', () => {
  const ailleurs = arbre({ 'scripts/parite.mjs': fs.readFileSync(SCRIPT, 'utf-8') });
  const site = arbre({ 'docs/software/micropython/x.md': '---\ntitle: X\n---\n\n# X\n' });
  const lancer = (resume) =>
    spawnSync(process.execPath, [path.join(ailleurs, 'scripts/parite.mjs'), '--site', site], {
      encoding: 'utf-8',
      env: { ...process.env, GITHUB_ACTIONS: 'true', GITHUB_STEP_SUMMARY: resume },
    });
  const annotations = (r) => r.stdout.match(/^::warning title=parite::/gm)?.length ?? 0;
  // Deux prebuilds dans la même étape (npm run prebuild relancé) : une seule annotation.
  const build = path.join(site, 'resume-build.md');
  const premier = lancer(build);
  const second = lancer(build);
  assert.equal(premier.status, 0, premier.stderr);
  assert.equal(second.status, 0, second.stderr);
  assert.equal(annotations(premier) + annotations(second), 1);
  // Autre étape (« Validate code examples ») : autre fichier de résumé, nouvelle annotation.
  assert.equal(annotations(lancer(path.join(site, 'resume-exemples.md'))), 1);
});

test('le rapport range les classes à part', () => {
  const site = arbre({
    'docs/software/micropython/capteurs/environnement.md':
      '# Environnement\n\n```python\nbme = BME280(i2c)\nbat = BQ27441(i2c)\nbme.temperature()\n```\n',
    'docs/software/arduino/capteurs/environnement.md':
      '# Environnement\n\n```cpp\nSteamiBME280 bme(Steami.wire());\nvoid setup() { bme.temperature(); }\n```\n',
  });
  const r = spawnSync(process.execPath, [SCRIPT, '--site', site], { encoding: 'utf-8' });
  assert.equal(r.status, 0, r.stderr);
  const page = fs.readFileSync(path.join(site, 'docs/software/parite.md'), 'utf-8');
  assert.match(page, /\| Classes citées d'un seul côté \| 1 \|/);
  assert.match(page, /- Classes seulement en MicroPython : `BQ27441`/);
  assert.match(page, /classes communes : 1/);
  assert.doesNotMatch(page, /Fonctions seulement en MicroPython : .*bq27441/i);
});
