import React from 'react';
import micropython from '@site/exemples-micropython-sample.json';
import arduino from '@site/exemples-arduino-sample.json';
import { texteSample, urlSample } from './logique.mjs';

// Lien vers le dossier d'un programme de micropython-steami-sample à la version
// épinglée dans exemples-micropython-sample.json :
//   <LienSample id="activites/led-blink" />                 → texte « examples/activites/led-blink »
//   <LienSample id="activites/led-blink">le programme</LienSample>
//   <LienSample id="exao/pendule" langage="arduino" />     → le croquis d'arduino-steami-sample
// Disponible dans toutes les pages sans import (src/theme/MDXComponents.js).
// scripts/check-micropython-blocks.py vérifie que le dossier existe dans l'archive.
const VERSIONS = { micropython: micropython.version, arduino: arduino.version };

export default function LienSample({ id, langage = 'micropython', children }) {
  return (
    <a href={urlSample(VERSIONS[langage], id, langage)} target="_blank" rel="noopener noreferrer">
      {children ?? <code>{texteSample(id)}</code>}
    </a>
  );
}
