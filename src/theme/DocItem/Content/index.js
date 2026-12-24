// Docusaurus : swizzle par enveloppe (le thème d'origine reste la base). Le
// sélecteur MicroPython | Arduino | Blocs précède le contenu des pages qui ont une
// jumelle ; ailleurs, il n'affiche rien. Les attributs data-pagefind-* délimitent ce que
// la recherche indexe (plugins/recherche.js), avec le langage et le fil d'Ariane. Une page absente
// des menus (unlisted) l'est aussi de la recherche.
import React from 'react';
import Content from '@theme-original/DocItem/Content';
import { useDoc, useSidebarBreadcrumbs } from '@docusaurus/plugin-content-docs/client';
import BasculeLangage from '@site/src/components/BasculeLangage';
import { langageIndexe, SEPARATEUR } from '@site/src/components/Recherche/logique.mjs';

export default function ContentWrapper(props) {
  const { metadata } = useDoc();
  const rubriques = (useSidebarBreadcrumbs() ?? []).slice(0, -1);
  return (
    <>
      <BasculeLangage />
      <div
        data-pagefind-body={metadata.unlisted ? undefined : true}
        data-pagefind-filter={`langage:${langageIndexe(metadata.permalink)}`}
        data-pagefind-meta="fil[data-fil]"
        data-fil={rubriques.map((r) => r.label).join(SEPARATEUR)}
      >
        <Content {...props} />
      </div>
    </>
  );
}
