// Contrôle du build : les produits des blocs (static/blocs/) sont à jour.
// Chaque sample cité par <Blocs sample="<page>/<exemple>"> dans les pages Blocs
// doit avoir une entrée du manifeste avec la même empreinte et le commit
// d'interfaces que le sample épingle (interfaces.json de son archive), et ses
// fichiers <page>__<exemple>.svg et .py doivent exister. Sinon : sortie 1 avec
// la liste. Un sample cité absent de l'archive fait aussi échouer (message de
// extraireProgrammes). Une entrée dont le sample n'est plus cité n'est pas
// signalée (le workflow Blocs retire les orphelins).
// Usage : npm run lint:blocs (après le prebuild, qui récupère .external/).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraireProgrammes, lireCommitInterfaces } from './extraire.mjs';

const CONSEIL = 'lancer le workflow Blocs';

/**
 * Messages d'erreur (vide si tout va bien). `fichiersPresents(fichier, ext)`
 * dit si static/blocs/<fichier>.<ext> existe (ext : 'svg' ou 'py').
 */
export function verifier(programmes, manifeste, commitEpingle, fichiersPresents) {
  const erreurs = [];
  for (const { sample, fichier, page, source, empreinte } of programmes) {
    const entree = manifeste[sample];
    if (!entree) {
      erreurs.push(`${sample} (${page}) : absent du manifeste, ${CONSEIL}`);
      continue;
    }
    if (entree.empreinte !== empreinte) {
      erreurs.push(
        `${sample} (${page}) : ${sample}/${source} a changé depuis la génération, ${CONSEIL}`,
      );
    }
    if (entree.interfaces !== commitEpingle) {
      erreurs.push(
        `${sample} (${page}) : interfaces ${entree.interfaces} ≠ commit épinglé par le sample ${commitEpingle}, ${CONSEIL}`,
      );
    }
    for (const ext of ['svg', 'py']) {
      if (!fichiersPresents(fichier, ext)) {
        erreurs.push(`${sample} (${page}) : static/blocs/${fichier}.${ext} manquant, ${CONSEIL}`);
      }
    }
  }
  return erreurs;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const cheminManifeste = path.join(site, 'static/blocs/blocs.json');
  let programmes;
  let commit;
  try {
    programmes = await extraireProgrammes(site);
    commit = programmes.length > 0 ? lireCommitInterfaces(site) : null;
  } catch (err) {
    console.error(`Blocs : ${err.message}`);
    process.exit(1);
  }
  const manifeste = fs.existsSync(cheminManifeste)
    ? JSON.parse(fs.readFileSync(cheminManifeste, 'utf-8'))
    : {};
  const erreurs = verifier(programmes, manifeste, commit, (fichier, ext) =>
    fs.existsSync(path.join(site, 'static/blocs', `${fichier}.${ext}`)),
  );
  if (erreurs.length > 0) {
    console.error(`Produits des blocs périmés :\n${erreurs.map((e) => `  - ${e}`).join('\n')}`);
    process.exit(1);
  }
  console.log(`Blocs : ${programmes.length} sample(s) à jour`);
}
