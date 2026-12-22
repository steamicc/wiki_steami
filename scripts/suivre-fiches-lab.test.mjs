import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { comparer, rapport } from './suivre-fiches-lab.mjs';

const RACINE = path.dirname(fileURLToPath(import.meta.url));
const suivies = {
  'i01-led': { page: 'apprendre/led', version: 'aaa' },
  'i02-circuit': { page: 'apprendre/circuit', version: 'bbb' },
};

test('rien à dire quand les empreintes sont les mêmes', () => {
  const ecarts = comparer(suivies, [
    { name: 'i01-led.md', sha: 'aaa' },
    { name: 'i02-circuit.md', sha: 'bbb' },
    { name: 'i99-autre.md', sha: 'zzz' },
  ]);
  assert.deepEqual(ecarts, []);
  assert.equal(rapport(ecarts), '');
});

test('une fiche modifiée et une fiche disparue sont nommées avec leur page', () => {
  const texte = rapport(comparer(suivies, [{ name: 'i01-led.md', sha: 'ccc' }]));
  assert.match(texte, /`i01-led`.*`apprendre\/led`.*`ccc`/);
  assert.match(texte, /`i02-circuit` → `apprendre\/circuit` : la fiche n'existe plus/);
});

test('chaque page suivie existe et cite sa fiche', () => {
  const vraies = JSON.parse(fs.readFileSync(path.join(RACINE, 'fiches-lab.json'), 'utf-8'));
  for (const [fiche, { page, version }] of Object.entries(vraies)) {
    assert.match(version, /^[0-9a-f]{40}$/, fiche);
    let trouvees = 0;
    for (const langage of ['micropython', 'arduino', 'blocs']) {
      const fichier = path.join(RACINE, '..', 'docs', 'software', langage, `${page}.md`);
      if (!fs.existsSync(fichier)) continue;
      trouvees += 1;
      assert.ok(fs.readFileSync(fichier, 'utf-8').includes(`/inovmicro-exao/${fiche}`), fichier);
    }
    assert.ok(trouvees > 0, `aucune page ${page}`);
  }
});
