// Après un build, aucun lien interne ne doit rester relatif (./… ou ../…).
//
// GitHub Pages sert chaque page avec une barre oblique finale (…/edge-connector/),
// et le routeur du site résout un lien relatif depuis cette adresse. La
// vérification des liens de Docusaurus, elle, le résout depuis le permalink de la
// page : un lien comme ../../pin-mapping/edge-connector passe le build et mène
// pourtant à une 404 sur le site. Un lien vers le fichier (../../pin-mapping/
// edge-connector.md) est changé en adresse absolue au build et marche partout.
//
// Les liens Markdown arrivent dans les bundles JS (href:"…") et dans le HTML
// (href="…") : les deux sont parcourus.
// Ignoré si build/ manque, sauf avec EXIGER_BUILD=1 (étape « Test des liens
// relatifs » de build.yml, après le build).
// Lancer : npm run build && node --test scripts/liens-relatifs-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BUILD = path.join(SITE, 'build');
const exigerBuild = process.env.EXIGER_BUILD === '1';
const sansBuild = !exigerBuild && !fs.existsSync(BUILD) && 'build/ absent : lancer npm run build';

// href:"./x" ou href:"../x" (bundles), href="./x" ou href="../x" (HTML).
const RELATIF = /href\s*[:=]\s*(["'])(\.\.?\/[^"']*)\1/g;

function fichiers(dossier, extension) {
  const resultat = [];
  for (const entree of fs.readdirSync(dossier, { withFileTypes: true })) {
    const chemin = path.join(dossier, entree.name);
    if (entree.isDirectory()) resultat.push(...fichiers(chemin, extension));
    else if (entree.name.endsWith(extension)) resultat.push(chemin);
  }
  return resultat;
}

function liensRelatifs(liste) {
  const trouves = [];
  for (const fichier of liste) {
    const texte = fs.readFileSync(fichier, 'utf-8');
    for (const m of texte.matchAll(RELATIF)) {
      trouves.push(`${path.relative(BUILD, fichier)} : ${m[2]}`);
    }
  }
  return trouves;
}

function message(trouves) {
  return (
    `${trouves.length} lien(s) interne(s) relatif(s), cassé(s) sur le site servi avec « / » final.\n` +
    'Écrire le lien vers le fichier (../page.md, ./dossier/index.md#ancre).\n' +
    trouves.slice(0, 20).join('\n')
  );
}

test('aucun lien relatif dans les bundles JS', { skip: sansBuild }, () => {
  const trouves = liensRelatifs(fichiers(path.join(BUILD, 'assets', 'js'), '.js'));
  assert.deepEqual(trouves, [], message(trouves));
});

test('aucun lien relatif dans le HTML des pages', { skip: sansBuild }, () => {
  const trouves = liensRelatifs(fichiers(path.join(BUILD, 'docs'), '.html'));
  assert.deepEqual(trouves, [], message(trouves));
});
