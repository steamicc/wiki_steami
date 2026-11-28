// La liste des redirections permanentes (redirections.js) reste cohérente avec
// l'arbre docs/ : chaque cible est une page qui existe, chaque ancienne adresse
// ne correspond plus à aucune page, et aucune ancienne adresse n'est en double.
// Une redirection ne se retire jamais : des liens figés hors du dépôt (flasher
// des images du Codespace, dépôts d'élèves) passent par elle.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const redirections = require(path.join(SITE, 'redirections.js'));

// /docs/software/arduino/codespace → docs/software/arduino/codespace.md
// ou docs/software/arduino/codespace/index.md, le premier qui existe.
function fichierDePage(adresse) {
  assert.match(adresse, /^\/docs\/[^#?]+$/, `adresse de page attendue : ${adresse}`);
  const relatif = adresse.replace(/^\//, '').replace(/\/$/, '');
  for (const candidat of [`${relatif}.md`, path.join(relatif, 'index.md')]) {
    if (fs.existsSync(path.join(SITE, candidat))) return candidat;
  }
  return null;
}

test('la liste est un tableau d’entrées { from, to }', () => {
  assert.ok(Array.isArray(redirections));
  assert.ok(redirections.length > 0);
  for (const entree of redirections) {
    assert.deepEqual(Object.keys(entree).sort(), ['from', 'to']);
    assert.equal(typeof entree.from, 'string');
    assert.equal(typeof entree.to, 'string');
  }
});

test('chaque cible est une page qui existe', () => {
  for (const { to } of redirections) {
    assert.ok(fichierDePage(to), `cible sans page : ${to}`);
  }
});

test('chaque ancienne adresse ne correspond plus à aucune page', () => {
  for (const { from } of redirections) {
    const fichier = fichierDePage(from);
    assert.equal(fichier, null, `ancienne adresse encore servie par ${fichier} : ${from}`);
  }
});

test('aucune ancienne adresse n’est en double', () => {
  const vues = new Set();
  for (const { from } of redirections) {
    assert.ok(!vues.has(from), `ancienne adresse en double : ${from}`);
    vues.add(from);
  }
});

test('la page Codespace redirige vers sa place sous outils/', () => {
  assert.ok(
    redirections.some(
      ({ from, to }) =>
        from === '/docs/software/arduino/codespace' &&
        to === '/docs/software/arduino/outils/codespace',
    ),
  );
});
