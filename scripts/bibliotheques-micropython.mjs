// Contrôles des bibliothèques MicroPython téléchargées par
// scripts/fetch-firmwares.sh (voir plugins/bibliotheques.js). Aucun accès au
// réseau : le script shell télécharge, ce fichier lit et vérifie.
//
//   noms                                     bibliothèques à servir, une par ligne
//   liste PAQUET SHA256SUMS VERSION SHA      « <sha256> <fichier> » par ligne : les
//                                            fichiers du package.json PAQUET, refusés si
//                                            SHA256SUMS ne porte pas l'empreinte SHA du
//                                            firmware de la release VERSION
//   index DOSSIER VERSION                    écrit DOSSIER/index.json
//   a-jour DOSSIER VERSION                   sortie 0 si DOSSIER est celui de VERSION et
//                                            que chaque fichier a l'empreinte de l'index
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { BIBLIOTHEQUES, FICHIER_VALIDE, indexValide } = require('../plugins/bibliotheques.js');

const empreinte = (octets) => createHash('sha256').update(octets).digest('hex');

/** SHA256SUMS d'une release (format de sha256sum) : Map nom → sha256. */
export function lireSommes(texte) {
  const sommes = new Map();
  for (const ligne of texte.split('\n')) {
    if (ligne === '') continue;
    const m = ligne.match(/^([0-9a-f]{64}) [ *]([A-Za-z0-9_.-]+)$/);
    if (!m) throw new Error(`SHA256SUMS : ligne inattendue ${JSON.stringify(ligne)}`);
    if (sommes.has(m[2])) throw new Error(`SHA256SUMS : ${m[2]} en double`);
    sommes.set(m[2], m[1]);
  }
  return sommes;
}

/**
 * Noms des fichiers du package.json d'une bibliothèque. Les adresses qui les
 * accompagnent mènent à la dernière release : ignorées.
 */
export function nomsDuPaquet(texte) {
  let json;
  try {
    json = JSON.parse(texte);
  } catch {
    throw new Error('package.json de la bibliothèque : JSON invalide');
  }
  if (!Array.isArray(json?.urls) || json.urls.length === 0) {
    throw new Error('package.json de la bibliothèque : aucun fichier');
  }
  if (json.deps?.length) throw new Error('package.json de la bibliothèque : "deps" non géré');
  const vus = new Set();
  return json.urls.map((entree) => {
    const nom = Array.isArray(entree) ? entree[0] : undefined;
    if (typeof nom !== 'string' || !FICHIER_VALIDE.test(nom)) {
      throw new Error(
        `package.json de la bibliothèque : nom de fichier refusé ${JSON.stringify(nom)}`,
      );
    }
    // Le système de fichiers de la carte (FAT) ignore la casse.
    if (vus.has(nom.toLowerCase())) {
      throw new Error(`package.json de la bibliothèque : ${nom} en double`);
    }
    vus.add(nom.toLowerCase());
    return nom;
  });
}

/** [{ nom, sha256 }] des fichiers à télécharger, d'après la release épinglée. */
export function fichiersAttendus(paquet, sommes, version, shaFirmware) {
  const empreintes = lireSommes(sommes);
  if (empreintes.get(`steami-micropython-firmware-${version}.bin`) !== shaFirmware) {
    throw new Error(`SHA256SUMS de ${version} : ce n'est pas celui du firmware épinglé`);
  }
  return nomsDuPaquet(paquet).map((nom) => {
    const sha256 = empreintes.get(nom);
    if (!sha256) throw new Error(`${nom} : absent du SHA256SUMS de ${version}`);
    return { nom, sha256 };
  });
}

/** Index des fichiers présents (déjà vérifiés) sous dossier/<bibliothèque>/. */
export function creerIndex(dossier, version) {
  const bibliotheques = BIBLIOTHEQUES.map((nom) => ({
    nom,
    fichiers: readdirSync(path.join(dossier, nom))
      .sort()
      .map((fichier) => {
        const octets = readFileSync(path.join(dossier, nom, fichier));
        return { nom: fichier, taille: octets.length, sha256: empreinte(octets) };
      }),
  }));
  const index = { version, bibliotheques };
  if (!indexValide(index)) throw new Error(`${dossier} : fichiers inattendus`);
  return index;
}

/** Le dossier est complet et intact pour cette version. */
export function aJour(dossier, version) {
  try {
    const ecrit = JSON.parse(readFileSync(path.join(dossier, 'index.json'), 'utf-8'));
    return JSON.stringify(ecrit) === JSON.stringify(creerIndex(dossier, version));
  } catch {
    return false;
  }
}

function principal([commande, ...args]) {
  if (commande === 'noms') {
    console.log(BIBLIOTHEQUES.join('\n'));
  } else if (commande === 'liste') {
    const [paquet, sommes, version, sha] = args;
    const lire = (fichier) => readFileSync(fichier, 'utf-8');
    for (const f of fichiersAttendus(lire(paquet), lire(sommes), version, sha)) {
      console.log(`${f.sha256} ${f.nom}`);
    }
  } else if (commande === 'index') {
    const [dossier, version] = args;
    const index = creerIndex(dossier, version);
    writeFileSync(path.join(dossier, 'index.json'), `${JSON.stringify(index)}\n`);
  } else if (commande === 'a-jour') {
    if (!aJour(...args)) process.exitCode = 1;
  } else {
    throw new Error(`commande inconnue : ${commande}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    principal(process.argv.slice(2));
  } catch (err) {
    console.error(`Erreur : ${err.message}`);
    process.exit(1);
  }
}
