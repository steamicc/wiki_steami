// Fiches des points de test pour la vue interactive (composant <PointsDeTest>).
//
// Source unique : les tableaux « Test Point | Signal | Description » de
// docs/hardware/pin-mapping/test-points.md, un par section « ## ». Le script en tire
// src/data/points-de-test.json : les sections (id, titre) et, pour chaque TP, son signal,
// sa description et sa section. Le test scripts/points-de-test.test.mjs échoue tant que le
// JSON versionné n'est pas régénéré après une modification de la page.
//
// Les positions des points sur les photos de la carte sont dans
// src/data/points-de-test-positions.json, produit hors du dépôt à partir des photos et des
// fichiers de placement (outils de steami-captures-ecran : photos/positions_tp.py).
//
// Lancer : node scripts/points-de-test.mjs   (ou : npm run points-de-test)
// Vérifier sans écrire : node scripts/points-de-test.mjs --verifier
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SOURCE = 'docs/hardware/pin-mapping/test-points.md';
export const SORTIE_JSON = 'src/data/points-de-test.json';
export const POSITIONS_JSON = 'src/data/points-de-test-positions.json';

export function lireSource(racine = RACINE) {
  return fs.readFileSync(path.join(racine, SOURCE), 'utf8');
}

// « Microcontrôleur applicatif (STM32WB55RG) » -> « microcontroleur-applicatif-stm32wb55rg ».
export function identifiant(titre) {
  return titre
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const cellules = (ligne) =>
  ligne
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

// Sections et fiches, dans l'ordre de la page. Seules les lignes de tableau dont la première
// cellule est un numéro de TP comptent : figures, onglets et texte entre le titre et le
// tableau sont ignorés.
export function extraire(md) {
  const sections = [];
  const points = {};
  let section = null;
  for (const ligne of md.split('\n')) {
    const titre = ligne.match(/^## (.+?)\s*$/);
    if (titre) {
      section = { id: identifiant(titre[1]), titre: titre[1] };
      continue;
    }
    if (!section || !ligne.trim().startsWith('|')) continue;
    const [tp, signal, description] = cellules(ligne);
    if (!/^TP\d+$/.test(tp)) continue;
    if (!sections.includes(section)) sections.push(section);
    points[tp] = { signal, description: description ?? '', section: section.id };
  }
  return { sections, points };
}

function main() {
  const texte = JSON.stringify(extraire(lireSource()), null, 2) + '\n';
  const sortie = path.join(RACINE, SORTIE_JSON);
  if (process.argv.includes('--verifier')) {
    const actuel = fs.existsSync(sortie) ? fs.readFileSync(sortie, 'utf8') : '';
    if (actuel !== texte) {
      console.error(`${SORTIE_JSON} n'est plus à jour : node scripts/points-de-test.mjs`);
      process.exit(1);
    }
    console.log(`${SORTIE_JSON} à jour`);
    return;
  }
  fs.writeFileSync(sortie, texte);
  console.log(`${SORTIE_JSON} écrit`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
