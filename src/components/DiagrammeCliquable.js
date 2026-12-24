import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Schéma SVG dont les blocs sont des liens.
// Un SVG affiché par <img> (syntaxe Markdown) ne suit pas ses liens : un cadre les garde, et le
// SVG reste un document séparé, avec son propre fond et ses propres styles. Une balise object
// ferait de même, mais Chromium et WebKit la bloquent sur une page isolée
// (scripts/contenu-isolable.test.mjs).
// Les liens du SVG sont relatifs à son URL (../../docs/...) et portent target="_top" :
// ils suivent donc le baseUrl du site et s'ouvrent dans l'onglet, pas dans le cadre.
// Un cadre n'ajuste pas le SVG à sa taille : l'ancre #cadre active, dans le SVG, le style qui le
// fait (scripts/diagrammes-cliquables.test.mjs). Le schéma ouvert seul garde sa taille d'origine.
//
// Exemple :
// <DiagrammeCliquable src="/img/diagrams/architecture-v1c.svg" width={800} height={1232}
//   alt="Schéma bloc de la STeaMi V1c : …" />
export default function DiagrammeCliquable({
  src,
  alt,
  width,
  height,
  consigne = 'Cliquer sur un bloc pour ouvrir sa page.',
}) {
  const url = useBaseUrl(src);
  const taille = {
    display: 'block',
    border: 0,
    width: '100%',
    maxWidth: `${width}px`,
    height: 'auto',
    aspectRatio: `${width} / ${height}`,
    margin: '0 auto',
  };
  return (
    <figure style={{ margin: '0 0 var(--ifm-leading)' }}>
      <iframe src={`${url}#cadre`} title={alt} scrolling="no" style={taille} />
      <figcaption style={{ textAlign: 'center', fontSize: '0.9rem' }}>
        {consigne}{' '}
        <a href={url} target="_blank" rel="noopener noreferrer">
          Ouvrir le schéma seul
        </a>{' '}
        pour l&apos;agrandir.
      </figcaption>
    </figure>
  );
}
