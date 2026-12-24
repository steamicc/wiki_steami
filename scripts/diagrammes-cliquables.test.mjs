// Un cadre, contrairement à une image, n'ajuste pas le SVG qu'il affiche : sans le style que
// DiagrammeCliquable active par l'ancre #cadre, le schéma garde sa taille d'origine et se retrouve
// coupé, surtout sur un téléphone. Et un lien sans target="_top" ouvre sa page dans le cadre au lieu
// de l'onglet.
// Lancer : node --test scripts/diagrammes-cliquables.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(import.meta.dirname, '..');
const STYLE_CADRE = ':root:target { max-width: 100%; height: auto; }';

// Schémas affichés par <DiagrammeCliquable> dans docs/ : page, fichier et taille demandée.
function schemas() {
  const trouves = [];
  for (const nom of fs.readdirSync(path.join(SITE, 'docs'), { recursive: true })) {
    if (!/\.mdx?$/.test(nom)) continue;
    const texte = fs.readFileSync(path.join(SITE, 'docs', nom), 'utf-8');
    for (const [balise] of texte.matchAll(/<DiagrammeCliquable\b(?:"[^"]*"|[^>"])*>/g)) {
      const src = balise.match(/\ssrc="([^"]+)"/)?.[1];
      const [width, height] = ['width', 'height'].map((cote) =>
        Number(balise.match(new RegExp(`\\s${cote}=\\{(\\d+)\\}`))?.[1]),
      );
      trouves.push({ page: nom, src, width, height });
    }
  }
  return trouves;
}

test('chaque schéma cliquable tient dans son cadre et ouvre ses liens dans l’onglet', () => {
  const liste = schemas();
  assert.notEqual(liste.length, 0, 'aucun <DiagrammeCliquable> trouvé dans docs/');
  for (const { page, src, width, height } of liste) {
    const svg = fs.readFileSync(path.join(SITE, 'static', src), 'utf-8');
    const racine = svg.match(/<svg\b[^>]*>/)[0];
    assert.match(racine, /\sid="cadre"/, `${src} : ajouter id="cadre" à la balise svg`);
    assert.ok(
      svg.includes(STYLE_CADRE),
      `${src} : ajouter « ${STYLE_CADRE} » dans la balise style du SVG`,
    );
    const [, , largeur, hauteur] = racine
      .match(/viewBox="([^"]+)"/)[1]
      .split(/\s+/)
      .map(Number);
    const attendue = Math.round((width * hauteur) / largeur);
    assert.equal(height, attendue, `${page} : height={${attendue}} pour ${src}`);
    for (const [lien] of svg.matchAll(/<a\b[^>]*>/g)) {
      assert.match(lien, /\starget="_top"/, `${src} : target="_top" manque à ${lien}`);
    }
  }
});
