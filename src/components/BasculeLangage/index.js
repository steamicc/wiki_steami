// Sélecteur « MicroPython | Arduino | Blocs » en haut des pages qui ont au
// moins une jumelle dans un autre langage (même chemin sous
// docs/software/micropython/, docs/software/arduino/ et docs/software/blocs/).
// Un langage sans jumelle est grisé. Le lien garde l'ancre courante si la
// jumelle a le même identifiant de titre, sinon il mène en haut de la jumelle.
// Les jumelles et les ancres viennent de src/data/jumelles.json, écrit au build
// par scripts/parite.mjs et publié par plugins/jumelles.js (données vides si le
// fichier manque). Rien n'est affiché hors des trois arbres ni sans jumelle.
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { usePluginData } from '@docusaurus/useGlobalData';
import { cibles } from './logique.mjs';
import styles from './styles.module.css';

function clicSimple(evenement) {
  return (
    evenement.button === 0 &&
    !evenement.metaKey &&
    !evenement.ctrlKey &&
    !evenement.shiftKey &&
    !evenement.altKey
  );
}

export default function BasculeLangage() {
  const { metadata } = useDoc();
  const { hash } = useLocation();
  const history = useHistory();
  const jumelles = usePluginData('wiki-jumelles');
  const chemin = metadata.permalink;
  const options = cibles(chemin, hash, jumelles);
  if (!options) return null;

  // L'adresse est recalculée au clic avec l'ancre réelle de la barre d'adresse.
  const auClic = (langage, adresse) => (evenement) => {
    if (!clicSimple(evenement)) return;
    const url = cibles(chemin, window.location.hash, jumelles)?.find(
      (c) => c.langage === langage,
    )?.url;
    if (url && url !== adresse) {
      evenement.preventDefault();
      history.push(url);
    }
  };

  return (
    <nav className={styles.bascule} aria-label="Langage de programmation">
      {options.map(({ langage, libelle, courant, url }) => {
        if (courant) {
          return (
            <span key={langage} className={clsx(styles.option, styles.actif)} aria-current="page">
              {libelle}
            </span>
          );
        }
        if (!url) {
          return (
            <span
              key={langage}
              className={clsx(styles.option, styles.absent)}
              title={`Pas encore de page équivalente en ${libelle}`}
            >
              {libelle}
            </span>
          );
        }
        return (
          <Link
            key={langage}
            to={url}
            className={styles.option}
            title={`Même page en ${libelle}`}
            onClick={auClic(langage, url)}
          >
            {libelle}
          </Link>
        );
      })}
    </nav>
  );
}
