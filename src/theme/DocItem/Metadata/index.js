// Docusaurus : swizzle complet de DocItem/Metadata. Les pages des trois langages ont les
// mêmes titres ; le titre d'onglet, repris par les moteurs de recherche, nomme en plus le
// langage : « Une alarme de proximité en MicroPython ». Le titre affiché dans la page ne
// change pas : le sélecteur de langage est juste au-dessus.
import React from 'react';
import { PageMetadata } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { titreAvecLangage } from '@site/src/components/BasculeLangage/logique.mjs';

export default function DocItemMetadata() {
  const { metadata, frontMatter, assets } = useDoc();
  return (
    <PageMetadata
      title={titreAvecLangage(metadata.title, metadata.permalink)}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  );
}
