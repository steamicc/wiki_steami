import React from 'react';
import sample from '@site/exemples-micropython-sample.json';
import { texteSample, urlSample } from './logique.mjs';

// Lien vers le dossier d'un programme de micropython-steami-sample à la version
// épinglée dans exemples-micropython-sample.json :
//   <LienSample id="activites/led-blink" />                 → texte « examples/activites/led-blink »
//   <LienSample id="activites/led-blink">le programme</LienSample>
// Disponible dans toutes les pages sans import (src/theme/MDXComponents.js).
// scripts/check-micropython-blocks.py vérifie que le dossier existe dans l'archive.
export default function LienSample({ id, children }) {
  return (
    <a href={urlSample(sample.version, id)} target="_blank" rel="noopener noreferrer">
      {children ?? <code>{texteSample(id)}</code>}
    </a>
  );
}
