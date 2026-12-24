import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { controler, lirePages, lireAttente, programmesDe, rubriques } from './classement.mjs';

const classement = {
  entrees: [
    {
      cle: 'explorer',
      rubriques: [{ cle: 'distance', programmes: ['distance/mesure', 'vl53l1x/jauge'] }],
    },
    { cle: 'projet', rubriques: [{ cle: 'jeux', programmes: ['activites/snake'] }] },
    { cle: 'apprendre', rubriques: [{ cle: 'premiers', programmes: ['io/led'] }] },
    { cle: 'classe', rubriques: [{ cle: 'exao', programmes: ['exao/pendule'] }] },
  ],
  variantes: { 'activites/snake-radio': 'activites/snake' },
  arduino: { 'distance/driver': 'distance' },
};
const montre = (id) =>
  '```python file=.external/micropython-steami-sample/examples/' + id + '/main.py\n\n```';
const controle = (pages, attente = '', attendus = {}) =>
  controler({ classement, pages, attendus, attente: lireAttente(attente) });

test('la place vient des clés du classement', () => {
  const places = rubriques(classement);
  assert.equal(places.get('activites/snake'), 'projets/jeux');
  assert.equal(places.get('activites/snake-radio'), 'projets/jeux');
  assert.equal(places.get('distance/driver'), 'explorer/distance');
  assert.equal(places.get('io/led'), 'apprendre/premiers-programmes');
  assert.equal(places.get('exao/pendule'), 'pour-la-classe/exao');
});

test('un programme de la classe se montre dans pour-la-classe', () => {
  const r = controle({ micropython: { 'pour-la-classe/exao/pendule': montre('exao/pendule') } });
  assert.deepEqual(r.manquants, []);
});

test('un programme de la classe montré dans explorer est signalé', () => {
  const r = controle({ micropython: { 'explorer/mouvement': montre('exao/pendule') } });
  assert.equal(r.manquants[0].montre, true);
});

test('un lien vers un programme ne le montre pas', () => {
  assert.deepEqual(programmesDe('micropython', '<LienSample id="activites/snake" />'), []);
  assert.deepEqual(programmesDe('micropython', montre('activites/snake')), ['activites/snake']);
  assert.deepEqual(programmesDe('blocs', '<Blocs sample="io/led" alt="…" />'), ['io/led']);
});

test('la page de la rubrique, ou une de ses sous-pages, convient', () => {
  const r = controle({
    micropython: {
      'explorer/distance': montre('distance/mesure'),
      'explorer/distance/jauge': montre('vl53l1x/jauge'),
    },
  });
  assert.deepEqual(r.manquants, []);
});

test('un dossier au nom voisin ne convient pas', () => {
  const r = controle({ micropython: { 'projets/jeux-anciens': montre('activites/snake') } });
  assert.equal(r.manquants[0].montre, true);
});

test('montré ailleurs : la page et la rubrique attendue sont nommées', () => {
  const r = controle({ micropython: { 'reference/exemples/vl53l1x': montre('vl53l1x/jauge') } });
  assert.deepEqual(r.manquants, [
    {
      montre: true,
      message:
        'micropython : vl53l1x/jauge est dans reference/exemples/vl53l1x, sa rubrique est explorer/distance',
    },
  ]);
});

test('montré nulle part : signalé sans bloquer', () => {
  const r = controle({}, '', { micropython: new Set(['io/led']) });
  assert.equal(r.manquants[0].montre, false);
});

test('une page de blocs montre aussi le MicroPython produit', () => {
  const r = controle(
    { blocs: { 'apprendre/premiers-programmes/led': '<Blocs sample="io/led" alt="…" />' } },
    '',
    { micropython: new Set(['io/led']) },
  );
  assert.deepEqual(r.manquants, []);
});

test("la liste d'attente excuse un écart, et signale ses lignes périmées", () => {
  const pages = { arduino: {} };
  pages.arduino['demarrer/installation'] =
    'file=.external/arduino-steami-sample/examples/distance/driver/driver.ino';
  const r = controle(pages, 'arduino distance/driver # raison\nblocs io/led\n');
  assert.deepEqual(r.manquants, []);
  assert.deepEqual(r.perimes, ['blocs io/led']);
});

function siteTemporaire(dossiers) {
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'classement-'));
  for (const d of dossiers)
    fs.mkdirSync(path.join(site, 'docs', 'software', d), { recursive: true });
  return site;
}

test('les pages de pour-la-classe comptent pour chaque langage', () => {
  const site = siteTemporaire(['micropython', 'arduino', 'blocs', 'pour-la-classe/exao']);
  try {
    fs.writeFileSync(path.join(site, 'docs/software/pour-la-classe/exao/pendule.md'), 'texte');
    for (const langage of ['micropython', 'arduino', 'blocs']) {
      assert.deepEqual(lirePages(site, langage), { 'pour-la-classe/exao/pendule': 'texte' });
    }
  } finally {
    fs.rmSync(site, { recursive: true, force: true });
  }
});

test('un dossier de langage absent fait échouer la lecture', () => {
  const site = siteTemporaire(['micropython', 'pour-la-classe']);
  try {
    assert.throws(() => lirePages(site, 'arduino'), { code: 'ENOENT' });
  } finally {
    fs.rmSync(site, { recursive: true, force: true });
  }
});
