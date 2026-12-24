// Les blocs marqués `simuler` des pages, trouvés comme le build les voit.
import fs from 'node:fs';
import path from 'node:path';
import { listerBlocs } from '../scripts/blocs-micropython.mjs';

const SITE = path.resolve(import.meta.dirname, '..');
const PAGES = path.join(SITE, '.docusaurus/docusaurus-plugin-content-docs/default');
const MARQUE = /^[ \t>]*(?:`{3,}|~{3,})[ \t]*python\b.*[ \t]simuler\b/gm;

/** Adresse dans le site construit d'une page de docs/, telle que le build l'a écrite. */
function adresses() {
  if (!fs.existsSync(PAGES)) throw new Error('.docusaurus/ absent : lancer npm run build');
  return new Map(
    fs
      .readdirSync(PAGES)
      .filter((nom) => nom.startsWith('site-docs-') && nom.endsWith('.json'))
      .map((nom) => JSON.parse(fs.readFileSync(path.join(PAGES, nom), 'utf-8')))
      .map(({ source, permalink }) => [source.replace('@site/', ''), permalink]),
  );
}

/** [{ page, id, exemple, adresse }] ; exemple : `<page>/<exemple>` du sample, ou null. */
export async function blocsSimuler() {
  const pages = fs
    .readdirSync(path.join(SITE, 'docs'), { recursive: true })
    .filter((nom) => /\.mdx?$/.test(nom))
    .map((nom) => path.posix.join('docs', nom.split(path.sep).join('/')))
    .map((chemin) => ({ chemin, texte: fs.readFileSync(path.join(SITE, chemin), 'utf-8') }))
    .filter(({ texte }) => texte.match(MARQUE));
  const lus = await listerBlocs(pages, SITE);
  const refus = lus.find((bloc) => bloc.erreur);
  if (refus) throw new Error(`${refus.page} : ${refus.erreur}`);
  const blocs = lus.filter((bloc) => bloc.simuler);
  // Un bloc écrit autrement que le build ne le comprend ne serait jamais essayé.
  const ecrits = pages.reduce((n, { texte }) => n + texte.match(MARQUE).length, 0);
  if (blocs.length !== ecrits) {
    throw new Error(`${ecrits} bloc(s) « simuler » écrits, ${blocs.length} trouvé(s) par le build`);
  }
  const ou = adresses();
  return blocs.map(({ page, id, source }) => {
    if (!ou.has(page)) throw new Error(`${page} n'est pas dans build/ : lancer npm run build`);
    const exemple = source?.match(/\/examples\/([^/]+\/[^/]+)\/main\.py$/)?.[1] ?? null;
    return { page, id, exemple, adresse: ou.get(page) };
  });
}
