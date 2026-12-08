// Extraction des programmes MicroPython marqués `blocs=<nom>`.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { extraireProgrammes } from './extraire.mjs';

const SAMPLE = '.external/micropython-steami-sample/examples/carte/version/main.py';

function creerRacine(pages) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'blocs-extraire-'));
  const ecrire = (relatif, contenu) => {
    const absolu = path.join(racine, relatif);
    fs.mkdirSync(path.dirname(absolu), { recursive: true });
    fs.writeFileSync(absolu, contenu);
  };
  ecrire(SAMPLE, '"""Affiche la version.\n"""\n\nprint("v1")\n');
  for (const [chemin, texte] of Object.entries(pages)) ecrire(chemin, texte);
  return racine;
}

const sha256 = (texte) => crypto.createHash('sha256').update(texte, 'utf-8').digest('hex');

test('bloc run blocs=nom → programme avec page et empreinte', async () => {
  const racine = creerRacine({
    'docs/software/micropython/carte.md':
      '# Carte\n\n```python run blocs=carte-version\nprint(1)\n```\n\n```python run\nprint(2)\n```\n',
  });
  assert.deepEqual(await extraireProgrammes(racine), [
    {
      nom: 'carte-version',
      page: 'software/micropython/carte.md',
      code: 'print(1)',
      empreinte: sha256('print(1)'),
    },
  ]);
});

test('bloc file= du sample → code sans docstring', async () => {
  const racine = creerRacine({
    'docs/software/micropython/x.md': `\`\`\`python file=${SAMPLE} blocs=x\n\`\`\`\n`,
  });
  const [programme] = await extraireProgrammes(racine);
  assert.equal(programme.nom, 'x');
  assert.equal(programme.code, 'print("v1")');
  assert.equal(programme.empreinte, sha256('print("v1")'));
});

test('un nom employé deux fois → erreur « nom en double »', async () => {
  const racine = creerRacine({
    'docs/software/micropython/a.md': '```python blocs=a\nprint(1)\n```\n',
    'docs/software/micropython/b.md': '```python blocs=a\nprint(2)\n```\n',
  });
  await assert.rejects(extraireProgrammes(racine), /nom en double/);
});

test('un nom hors [a-z0-9-]+ → erreur', async () => {
  const racine = creerRacine({
    'docs/software/micropython/a.md': '```python blocs=Carte_1\nprint(1)\n```\n',
  });
  await assert.rejects(extraireProgrammes(racine), /invalide/);
});
