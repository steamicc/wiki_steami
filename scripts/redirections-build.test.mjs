// Après un build, chaque ancienne adresse de redirections.js a sa page de
// redirection, et cette page recopie l'ancre (#…) et la chaîne de requête (?…)
// vers la nouvelle adresse : un lien figé hors du dépôt, comme
// …/arduino/codespace#le-bouton-redémarrer-la-carte-ne-fonctionne-pas,
// arrive sur la même section de la nouvelle page.
// Ignoré si build/ manque, sauf avec EXIGER_BUILD=1 (étape « Test redirections »
// de build.yml, après le build) : l'absence de build/ y fait alors échouer le test.
// Lancer : npm run build && node --test scripts/redirections-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BUILD = path.join(SITE, 'build');
const redirections = require(path.join(SITE, 'redirections.js'));
const exigerBuild = process.env.EXIGER_BUILD === '1';
const sansBuild = !exigerBuild && !fs.existsSync(BUILD) && 'build/ absent : lancer npm run build';

function echapper(texte) {
  return texte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

for (const { from, to } of redirections) {
  test(`${from} redirige vers ${to} en gardant l'ancre et la requête`, { skip: sansBuild }, () => {
    const page = path.join(BUILD, from.replace(/^\//, ''), 'index.html');
    assert.ok(fs.existsSync(page), `page de redirection absente : ${page}`);
    const html = fs.readFileSync(page, 'utf-8');
    const cible = echapper(encodeURI(to));
    const script = new RegExp(
      `location\\.href\\s*=\\s*['"]${cible}['"]\\s*\\+\\s*window\\.location\\.search\\s*\\+\\s*window\\.location\\.hash`,
    );
    assert.match(html, script, `la redirection ne recopie pas la requête et l'ancre : ${page}`);
  });
}
