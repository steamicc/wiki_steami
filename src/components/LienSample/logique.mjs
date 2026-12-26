// Logique de <LienSample> : lien vers le dossier d'un programme de
// micropython-steami-sample ou d'arduino-steami-sample, à la version épinglée
// (exemples-micropython-sample.json, exemples-arduino-sample.json).

export const DEPOTS = Object.freeze({
  micropython: 'https://github.com/steamicc/micropython-steami-sample',
  arduino: 'https://github.com/steamicc/arduino-steami-sample',
});

// <page>/<exemple> : minuscules, chiffres et tirets (même forme que les ids du
// sample ; scripts/check-micropython-blocks.py vérifie en plus que le dossier existe).
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Adresse du dossier examples/<id> à la version `version` ; lève une erreur si l'un est mal formé. */
export function urlSample(version, id, langage = 'micropython') {
  if (!Object.hasOwn(DEPOTS, langage)) {
    throw new Error(`LienSample : langage inconnu (${JSON.stringify(langage)})`);
  }
  if (typeof version !== 'string' || !/^v\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`LienSample : version épinglée illisible (${JSON.stringify(version)})`);
  }
  if (typeof id !== 'string' || !ID.test(id)) {
    throw new Error(`LienSample : id attendu « <page>/<exemple> », reçu ${JSON.stringify(id)}`);
  }
  return `${DEPOTS[langage]}/tree/${version}/examples/${id}`;
}

/** Texte par défaut du lien : le chemin du dossier dans le dépôt. */
export function texteSample(id) {
  return `examples/${id}`;
}
