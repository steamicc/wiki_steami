// cspell:ignore Ecran ecran fache
// Un écran de steami_screen à côté de sa maquette, avec leur ressemblance :
//   <EcranMaquette nom="02_battery" description="un titre, 72 % et une barre" />
// et le tableau de toutes les ressemblances : <TableauMaquettes />
// Les images et les scores sont ceux que la bibliothèque mesure dans tests/mockups, à la version
// épinglée dans micropython.json : rien n'est à mettre à jour ici.
import React from 'react';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import scores from '@site/.external/micropython-steami-lib/tests/mockups/scores.json';
import { ECRANS, PANNEAUX, pourcent } from './ecrans.mjs';
import styles from './styles.module.css';

const images = require.context(
  '@site/.external/micropython-steami-lib/tests/mockups',
  true,
  /^\.\/(ref|render)\/.*\.png$/,
);

function adresse(fichier) {
  const image = images(`./${fichier}`);
  return image.default ?? image;
}

function Comparaison({ nom, taille, description }) {
  const { similarity, missing, extra } = scores[nom][taille];
  return (
    <div className={styles.comparaison}>
      <figure>
        <img
          className={taille === 128 ? styles.gris : undefined}
          src={adresse(`ref/${nom}.png`)}
          alt={`Maquette : ${description}`}
          loading="lazy"
        />
        <figcaption>Maquette</figcaption>
      </figure>
      <figure>
        <img
          className={styles.pixels}
          src={adresse(`render/${nom}-${taille}.png`)}
          alt={`Écran de ${taille} pixels : ${description}`}
          loading="lazy"
        />
        <figcaption>Écran de {taille} pixels</figcaption>
      </figure>
      <p className={styles.score}>
        <strong>{pourcent(similarity)}</strong>
        de ressemblance
        <small>
          manque à l’écran : {pourcent(missing)}
          <br />
          en plus à l’écran : {pourcent(extra)}
        </small>
      </p>
    </div>
  );
}

export default function EcranMaquette({ nom, description }) {
  return (
    <ReleaseTabs>
      {PANNEAUX.map(({ releases, taille }) => (
        <Release key={taille} releases={releases}>
          <Comparaison nom={nom} taille={taille} description={description} />
        </Release>
      ))}
    </ReleaseTabs>
  );
}

export function TableauMaquettes() {
  return (
    <table>
      <thead>
        <tr>
          <th>Écran</th>
          <th>V1c</th>
          <th>V1a, V1b</th>
        </tr>
      </thead>
      <tbody>
        {ECRANS.map(({ nom, titre, ancre }) => (
          <tr key={nom}>
            <td>
              <a href={`#${ancre}`}>{titre}</a>
            </td>
            <td>{pourcent(scores[nom][240].similarity)}</td>
            <td>{pourcent(scores[nom][128].similarity)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
