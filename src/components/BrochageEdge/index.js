// Brochage illustré du connecteur de bord (page docs/overview/pinout.md).
//   <FigureBrochage clair="/img/diagrams/brochage-edge-v1c.svg"
//                   sombre="/img/diagrams/brochage-edge-v1c-sombre.svg" alt="…" />
//   <TableauBrochesEdge />   petites broches, lues dans src/data/brochage-edge.json
// Le JSON et les deux SVG sont générés par scripts/brochage-edge.mjs depuis les tables de
// docs/hardware/main-components/connectors/edge-connector.md : ne pas les modifier à la main.
import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import donnees from '@site/src/data/brochage-edge.json';

// Figure zoomable : un clic ouvre le SVG seul (zoom natif du navigateur), le thème suit le site.
// Sans variante sombre, la même image sert aux deux thèmes (SVG à fond propre).
export function FigureBrochage({ clair, sombre, alt, resume, largeurMax = 560 }) {
  const urlClair = useBaseUrl(clair);
  const urlSombre = useBaseUrl(sombre ?? clair);
  return (
    <figure style={{ margin: '0 0 var(--ifm-leading)' }}>
      <a
        href={urlClair}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${alt} (ouvrir en grand)`}
      >
        <ThemedImage
          alt={alt}
          sources={{ light: urlClair, dark: urlSombre }}
          style={{
            display: 'block',
            width: '100%',
            maxWidth: `${largeurMax}px`,
            height: 'auto',
            margin: '0 auto',
          }}
        />
      </a>
      <figcaption style={{ textAlign: 'center', fontSize: '0.9rem' }}>
        {resume ? `${resume} ` : ''}
        <a href={urlClair} target="_blank" rel="noopener noreferrer">
          Ouvrir en grand
        </a>{' '}
        pour zoomer.
      </figcaption>
    </figure>
  );
}

// Regroupe les contacts fins d'alimentation (P17 et P18, P21 et P22) sur une ligne.
export function lignesPetitesBroches(contacts) {
  const lignes = [];
  const fins = { pwr: [], gnd: [] };
  for (const c of contacts) {
    if (c.croc) continue;
    if (c.type === 'pwr' || c.type === 'gnd') fins[c.type].push(c);
    else lignes.push({ broche: c.id, role: c.role });
  }
  if (fins.pwr.length)
    lignes.push({
      broche: fins.pwr.map((c) => c.id).join(', '),
      role: 'Alimentation 3,3 V (contacts fins 3V3)',
    });
  if (fins.gnd.length)
    lignes.push({
      broche: fins.gnd.map((c) => c.id).join(', '),
      role: 'Masse (contacts fins GND)',
    });
  return lignes;
}

export function TableauBrochesEdge() {
  const lignes = lignesPetitesBroches(donnees.contacts);
  return (
    <table>
      <thead>
        <tr>
          <th>Broche</th>
          <th>Rôle</th>
        </tr>
      </thead>
      <tbody>
        {lignes.map((l) => (
          <tr key={l.broche}>
            <td>
              <strong>{l.broche}</strong>
            </td>
            <td>{l.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
