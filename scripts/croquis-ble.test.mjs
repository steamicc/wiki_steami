import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { croquisBluetooth, ecrireListe } from './croquis-ble.mjs';

function exemples(fichiers) {
  const racine = fs.mkdtempSync(path.join(os.tmpdir(), 'croquis-ble-'));
  for (const [chemin, contenu] of Object.entries(fichiers)) {
    const complet = path.join(racine, chemin);
    fs.mkdirSync(path.dirname(complet), { recursive: true });
    fs.writeFileSync(complet, contenu);
  }
  return racine;
}

describe('croquisBluetooth', () => {
  it('liste les croquis qui incluent STM32duinoBLE.h, triés', () => {
    const racine = exemples({
      'ble/reference-xiaomi/reference-xiaomi.ino': '#include <STM32duinoBLE.h>\nvoid setup() {}\n',
      'communication/ble-voisins/ble-voisins.ino':
        '  #include "STM32duinoBLE.h"\nvoid setup() {}\n',
      'io/melodie/melodie.ino': '#include <Steami.h>\nvoid setup() {}\n',
      'io/melodie/notes.h': '#include <STM32duinoBLE.h>\n',
      'io/commentaire/commentaire.ino': '// #include <STM32duinoBLE.h>\n',
    });
    try {
      assert.deepEqual(croquisBluetooth(racine), [
        'ble/reference-xiaomi',
        'communication/ble-voisins',
      ]);
    } finally {
      fs.rmSync(racine, { recursive: true, force: true });
    }
  });

  it('rend une liste vide si le dossier est absent', () => {
    assert.deepEqual(croquisBluetooth('/inexistant/croquis-ble'), []);
  });

  it('ecrireListe écrit le JSON', () => {
    const racine = exemples({ 'a/b/b.ino': '#include <STM32duinoBLE.h>\n' });
    try {
      const sortie = path.join(racine, 'sortie', 'liste.json');
      ecrireListe(racine, sortie);
      assert.deepEqual(JSON.parse(fs.readFileSync(sortie, 'utf8')), ['a/b']);
    } finally {
      fs.rmSync(racine, { recursive: true, force: true });
    }
  });
});
