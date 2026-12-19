// Fonctions pures propres au wiki pour le composant EssayerMicroPython : le lien vers l'interface
// Vittascience. Les décisions sur la carte viennent du paquet @steamicc/board-connection.

// --- Vittascience -----------------------------------------------------------

// Interface STeaMi de Vittascience en cours de développement. Le programme y est
// importé en mode code, puis traduit en blocs (mode mixte).
// Chemin /steami/ : à la racine du site, l'interface ne reconnaît pas son nom.
const URL_VITTASCIENCE_BASE = 'https://vittascience.steami.cc/steami/';
export const URL_VITTASCIENCE = `${URL_VITTASCIENCE_BASE}?mode=code`;

// base64url de l'UTF-8, sans remplissage. Pas de Buffer : la fonction tourne
// aussi dans le navigateur.
function base64url(texte) {
  let binaire = '';
  for (const octet of new TextEncoder().encode(texte)) binaire += String.fromCharCode(octet);
  return btoa(binaire).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Fichiers annexes que Vittascience sait recevoir : des modules Python à plat
// (« show_lines.py »). Il les envoie sur la carte avec le programme quand celui-ci
// les importe, et son simulateur peut les importer.
const MODULE_ANNEXE = /^[A-Za-z_][A-Za-z0-9_]*\.py$/;

export function annexesPourVittascience(fichiers) {
  return fichiers.every((f) => MODULE_ANNEXE.test(f.nom));
}

// Lien qui ouvre le programme dans l'éditeur de Vittascience : le code voyage
// dans le fragment #code=<base64url de l'UTF-8>, jamais envoyé au serveur, et les
// fichiers annexes dans &files=<base64url du JSON {"nom.py": "contenu"}>.
// mode : 'code' (éditeur de code, par défaut) ou 'blocks' (éditeur de blocs).
export function lienVittascience(code, fichiers = [], mode = 'code') {
  if (mode !== 'code' && mode !== 'blocks') {
    throw new Error(`lienVittascience : mode inconnu (${mode}), attendu code ou blocks`);
  }
  let lien = `${URL_VITTASCIENCE_BASE}?mode=${mode}#code=${base64url(code)}`;
  if (fichiers.length > 0) {
    const annexes = Object.fromEntries(fichiers.map((f) => [f.nom, f.contenu]));
    lien += `&files=${base64url(JSON.stringify(annexes))}`;
  }
  return lien;
}

// Lien Vittascience de la barre de commandes : par défaut l'éditeur de code
// (« Tester sur Vittascience »), avec 'blocs' l'éditeur de blocs (« Ouvrir dans
// Vittascience »).
export function modeVittascience(vittascience) {
  return vittascience === 'blocs'
    ? { mode: 'blocks', libelle: 'Ouvrir dans Vittascience' }
    : { mode: 'code', libelle: 'Tester sur Vittascience' };
}

// --- Éditeur en ligne --------------------------------------------------------

// Éditeur MicroPython du wiki : ?exemple=<page>/<exemple> ouvre l'aperçu d'un exemple du
// sample (« Exemple introuvable » si le catalogue de l'éditeur ne le connaît pas encore).
const URL_EDITEUR = 'https://python.steami.cc/';
const ID_EXEMPLE = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function lienEditeur(id) {
  if (typeof id !== 'string' || !ID_EXEMPLE.test(id)) {
    throw new Error(
      `lienEditeur : identifiant d'exemple mal formé (${id}), attendu <page>/<exemple>`,
    );
  }
  return `${URL_EDITEUR}?exemple=${id}`;
}
