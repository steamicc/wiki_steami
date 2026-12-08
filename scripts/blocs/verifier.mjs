// Contrôle du build : les produits des blocs (static/blocs/) sont à jour.
// Chaque programme marqué `blocs=<nom>` doit avoir une entrée du manifeste avec
// la même empreinte et le commit d'interfaces épinglé (interfaces.json), et ses
// fichiers <nom>.svg et <nom>.py doivent exister. Sinon : sortie 1 avec la liste.
// Une entrée dont le programme a disparu n'est pas signalée (le workflow Blocs
// retire les orphelins) : seuls les programmes marqués sont contrôlés.
// Usage : npm run lint:blocs (après le prebuild, qui récupère .external/).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraireProgrammes } from './extraire.mjs';

const CONSEIL = 'lancer le workflow Blocs';

/**
 * Messages d'erreur (vide si tout va bien). `fichiersPresents(nom, ext)` dit si
 * static/blocs/<nom>.<ext> existe (ext : 'svg' ou 'py').
 */
export function verifier(programmes, manifeste, commitEpingle, fichiersPresents) {
  const erreurs = [];
  for (const { nom, page, empreinte } of programmes) {
    const entree = manifeste[nom];
    if (!entree) {
      erreurs.push(`${nom} (${page}) : absent du manifeste, ${CONSEIL}`);
      continue;
    }
    if (entree.empreinte !== empreinte) {
      erreurs.push(`${nom} : le code de ${page} a changé depuis la génération, ${CONSEIL}`);
    }
    if (entree.interfaces !== commitEpingle) {
      erreurs.push(
        `${nom} (${page}) : interfaces ${entree.interfaces} ≠ commit épinglé ${commitEpingle}, ${CONSEIL}`,
      );
    }
    for (const ext of ['svg', 'py']) {
      if (!fichiersPresents(nom, ext)) {
        erreurs.push(`${nom} (${page}) : static/blocs/${nom}.${ext} manquant, ${CONSEIL}`);
      }
    }
  }
  return erreurs;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const lire = (chemin, defaut) =>
    fs.existsSync(chemin) ? JSON.parse(fs.readFileSync(chemin, 'utf-8')) : defaut;
  const programmes = await extraireProgrammes(site);
  const manifeste = lire(path.join(site, 'static/blocs/blocs.json'), {});
  const { commit } = lire(path.join(site, 'interfaces.json'), {});
  const erreurs = verifier(programmes, manifeste, commit, (nom, ext) =>
    fs.existsSync(path.join(site, 'static/blocs', `${nom}.${ext}`)),
  );
  if (erreurs.length > 0) {
    console.error(`Produits des blocs périmés :\n${erreurs.map((e) => `  - ${e}`).join('\n')}`);
    process.exit(1);
  }
  console.log(`Blocs : ${programmes.length} programme(s) à jour`);
}
