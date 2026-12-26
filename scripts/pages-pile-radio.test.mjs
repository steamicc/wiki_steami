// Le bouton « Vérifier la pile radio » (@steamicc/docusaurus-steami) cite deux pages de ce wiki et
// en répète les limites : les pages et le paquet doivent dire la même chose.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CIBLE_RENVOI } from '@steamicc/docusaurus-steami/pile-radio/affichage.mjs';
import { LIBELLE_RENVOI } from '@steamicc/docusaurus-steami/pile-radio/deroulement.mjs';

test('la section « Limites » de la page dit ce que le bouton dit de chaque FUS refusé', () => {
  const page = readFileSync(
    new URL('../docs/software/preparer/pile-radio/bouton-du-wiki.md', import.meta.url),
    'utf8',
  );
  const limites = page.split(/^## Limites$/m)[1].split(/^##/m)[0];
  assert.match(limites, /0\.5, 1\.0 ou 1\.1/);
  assert.match(limites, /^\| 2\.x /m);
  assert.match(limites, /met d'abord le FUS à jour vers la version 1\.2\.0/);
  assert.match(limites, /DapLink-EasyFlash v1\.4\.1 le refuse aussi/);
  assert.match(limites, /mettre la carte de côté/);
  assert.match(limites, /STM32CubeProgrammer par USB/);
  assert.match(
    limites,
    /^\| Autre \(0\.0\.0, autre 0\.x, 3\.x et au-delà\) .*le refuse aussi.*de côté/m,
  );
  assert.doesNotMatch(limites, /antérieur à la version 1\.2, ou de version majeure 2/);
  assert.doesNotMatch(page, /tous les cas que le bouton ne traite pas/);
});

test('le lien cite le titre exact de la page et vise une page qui existe', () => {
  const page = readFileSync(
    new URL('../docs/software/preparer/pile-radio/easyflash.md', import.meta.url),
    'utf8',
  );
  const titre = page.match(/^title: (.+)$/m)[1];
  assert.ok(LIBELLE_RENVOI.includes(`« ${titre} »`), LIBELLE_RENVOI);
  assert.equal(CIBLE_RENVOI, '/docs/software/preparer/pile-radio/easyflash');
});
