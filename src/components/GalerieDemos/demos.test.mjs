import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { DEMOS, KITS, THEMES, demosPour } from './demos.mjs';

const RACINE = new URL('../../../', import.meta.url);
const ids = DEMOS.map((d) => d.id).sort();

for (const langage of ['micropython', 'arduino']) {
  test(`chaque page de démo ${langage} est dans la galerie, et l'inverse`, () => {
    const pages = readdirSync(new URL(`docs/software/${langage}/parcours/jacdac/demos/`, RACINE))
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .map((f) => f.slice(0, -3))
      .sort();
    assert.deepEqual(ids, pages);
  });
}

test('chaque démo a son image, sa vidéo, un thème et un kit connus', () => {
  for (const d of DEMOS) {
    for (const ext of ['webp', 'webm']) {
      assert.ok(existsSync(new URL(`static${d.media}.${ext}`, RACINE)), `${d.media}.${ext}`);
    }
    assert.ok(THEMES.includes(d.theme), d.id);
    assert.ok(d.kit in KITS, d.id);
    assert.ok(d.titre && d.texte && d.modules.length, d.id);
  }
});

test('le filtre par kit', () => {
  assert.equal(demosPour(null).length, DEMOS.length);
  assert.ok(demosPour('a').every((d) => d.kit === 'a'));
  // Avec un second curseur, les démos du kit A restent jouables.
  assert.equal(
    demosPour('curseur2').length,
    demosPour('a').length + DEMOS.filter((d) => d.kit === 'curseur2').length,
  );
  // Avec les deux kits, celles de chacun et celles qui les combinent, sans second curseur.
  assert.deepEqual([...new Set(demosPour('ab').map((d) => d.kit))].sort(), ['a', 'ab', 'b']);
  assert.ok(demosPour('b').every((d) => d.kit === 'b'));
  assert.deepEqual(
    demosPour('climat', 'mesurer').map((d) => d.id),
    ['plante', 'radar', 'chasse-soleil', 'cuve', 'code-barres'],
  );
  assert.deepEqual(demosPour('climat', 'musique'), []);
  // Ses modules remplacent ceux du kit A : bouton rotatif, bouton carré, anneau, et rien d'autre.
  const jouer = demosPour('climat', 'jouer');
  assert.deepEqual(
    jouer.map((d) => d.id),
    ['simon', 'un-deux-trois-soleil', 'course', 'roue-chance'],
  );
  // Avec le kit B en plus, les démos de chacun et celles qui les combinent, sans celles des kits A et B.
  assert.deepEqual([...new Set(demosPour('climatb').map((d) => d.kit))].sort(), [
    'a',
    'b',
    'climat',
    'climatb',
  ]);
  assert.ok(!demosPour('climat').some((d) => d.kit === 'climatb'));
  const remplaces = ['bouton rotatif', 'bouton carré', 'anneau'];
  assert.ok(jouer.every((d) => d.modules.every((m) => remplaces.includes(m))));
});
