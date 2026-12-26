// Le site construit sert /isolation.js, le service worker qui isole les pages pour le simulateur.
//
// Un navigateur qui l'a reçu le garde quand le fichier disparaît, et tout le wiki y reste isolé
// sans moyen de revenir en arrière. Ce fichier ne se supprime donc jamais : il se remplace par sa
// version de retrait (voir « Retirer l'isolation » dans le README).
//
// La partie sur build/ est ignorée si build/ manque, sauf avec EXIGER_BUILD=1 (étape « Test de
// l'isolation » de build.yml, après le build).
// Lancer : npm run build && node --test scripts/isolation-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(import.meta.dirname, '..');
const SOURCE = path.join(SITE, 'static', 'isolation.js');
const BUILD = path.join(SITE, 'build');
const exigerBuild = process.env.EXIGER_BUILD === '1';
const sansBuild = !exigerBuild && !fs.existsSync(BUILD) && 'build/ absent : lancer npm run build';

const MESSAGE =
  'Ne pas supprimer ce fichier : les navigateurs qui ont reçu ce service worker le garderaient. ' +
  'Pour retirer l’isolation, suivre « Retirer l’isolation » dans le README.';

function verifier(fichier) {
  assert.ok(fs.existsSync(fichier), `${path.relative(SITE, fichier)} manque. ${MESSAGE}`);
  // Un fichier vide ne remplacerait pas la version d'avant dans les pages ouvertes.
  assert.match(fs.readFileSync(fichier, 'utf-8'), /skipWaiting\(\)/, MESSAGE);
}

test('static/isolation.js existe, et c’est celui du paquet', () => {
  verifier(SOURCE);
  const paquet = fileURLToPath(
    import.meta.resolve('@steamicc/docusaurus-steami/service-worker/isolation'),
  );
  assert.equal(
    fs.readFileSync(SOURCE, 'utf-8'),
    fs.readFileSync(paquet, 'utf-8'),
    'Copier src/service-worker/isolation.js du paquet @steamicc/docusaurus-steami dans static/.',
  );
});

test('le site construit contient /isolation.js', { skip: sansBuild }, () => {
  verifier(path.join(BUILD, 'isolation.js'));
});
