// Le menu de Programmation suit les dossiers de docs/software. Les mêmes entrées,
// sous les mêmes noms et dans le même ordre, dans les trois langages : un lecteur
// qui change de langage retrouve sa place.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const LOGICIEL = path.join(SITE, 'docs', 'software');
const LANGAGES = ['micropython', 'arduino', 'blocs'];
const ENTREES = [
  ['demarrer', 'Démarrer'],
  ['apprendre', 'Apprendre'],
  ['explorer', 'Explorer la carte'],
  ['projets', 'Réaliser un projet'],
  ['parcours', 'Suivre un parcours'],
  ['outils', null], // Éditeurs et outils, Utiliser Vittascience
  ['reference', 'Référence'],
];

// Rubriques propres à un langage : les autres n'ont pas de page équivalente.
const PROPRES = { blocs: ['des-blocs-au-code'] };

function entete(fichier) {
  const [, tete] = fs.readFileSync(fichier, 'utf-8').split(/^---$/m, 2);
  const lire = (cle) =>
    tete.match(new RegExp(`^${cle}:\\s*(.*)$`, 'm'))?.[1].replace(/^(['"])(.*)\1$/, '$2');
  return {
    cachee: lire('unlisted') === 'true',
    nom: lire('sidebar_label') || lire('title'),
    position: Number(lire('sidebar_position')),
  };
}

/** Pages et dossiers d'un dossier, dans l'ordre du menu. */
function menu(dossier) {
  return fs
    .readdirSync(dossier, { withFileTypes: true })
    .filter((e) => e.name !== 'index.md' && (e.isDirectory() || e.name.endsWith('.md')))
    .map((e) => {
      const fichier = path.join(dossier, e.name, e.isDirectory() ? 'index.md' : '');
      return { cle: e.name.replace(/\.md$/, ''), ...entete(fichier.replace(/\/$/, '')) };
    })
    .filter((e) => !e.cachee)
    .sort((a, b) => a.position - b.position);
}

for (const langage of LANGAGES) {
  test(`${langage} : les sept entrées, dans l'ordre`, () => {
    const entrees = menu(path.join(LOGICIEL, langage));
    assert.deepEqual(
      entrees.map((e) => e.cle),
      ENTREES.map(([cle]) => cle),
    );
    for (const [i, [cle, nom]] of ENTREES.entries()) {
      if (nom) assert.equal(entrees[i].nom, nom, `${langage}/${cle}`);
    }
  });
}

for (const entree of ['apprendre', 'explorer', 'projets', 'parcours']) {
  test(`${entree} : les rubriques se suivent dans le même ordre dans les trois langages`, () => {
    const modele = menu(path.join(LOGICIEL, 'micropython', entree)).map((e) => e.cle);
    for (const langage of LANGAGES.slice(1)) {
      const cles = menu(path.join(LOGICIEL, langage, entree))
        .map((e) => e.cle)
        .filter((c) => !PROPRES[langage]?.includes(c));
      assert.deepEqual(
        cles,
        modele.filter((c) => cles.includes(c)),
        langage,
      );
    }
  });

  test(`${entree} : deux rubriques n'ont pas la même position`, () => {
    for (const langage of LANGAGES) {
      const positions = menu(path.join(LOGICIEL, langage, entree)).map((e) => e.position);
      assert.equal(new Set(positions).size, positions.length, `${langage}/${entree}`);
    }
  });
}
