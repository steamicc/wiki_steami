// Sélecteur « MicroPython | Arduino » en haut des pages qui ont une jumelle
// dans l'autre langage (même chemin sous docs/software/micropython/ et
// docs/software/arduino/). Le lien garde l'ancre courante si la jumelle a le
// même identifiant de titre, sinon il mène en haut de la jumelle. Les paires
// et les ancres viennent de src/data/jumelles.json, écrit au build par
// scripts/parite.mjs et publié par plugins/jumelles.js (données vides si le
// fichier manque). Rien n'est affiché hors des deux arbres ni sans jumelle.
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { usePluginData } from '@docusaurus/useGlobalData';
import { LANGAGES, cible, langageDe } from './logique.mjs';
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
  const courant = langageDe(chemin);
  const autre = cible(chemin, hash, jumelles);
  if (!courant || !autre) return null;

  // L'adresse est recalculée au clic avec l'ancre réelle de la barre d'adresse.
  const auClic = (evenement) => {
    if (!clicSimple(evenement)) return;
    const url = cible(chemin, window.location.hash, jumelles)?.url;
    if (url && url !== autre.url) {
      evenement.preventDefault();
      history.push(url);
    }
  };

  return (
    <nav className={styles.bascule} aria-label="Langage de programmation">
      {LANGAGES.map(({ id, libelle }) =>
        id === courant ? (
          <span key={id} className={clsx(styles.option, styles.actif)} aria-current="page">
            {libelle}
          </span>
        ) : (
          <Link
            key={id}
            to={autre.url}
            className={styles.option}
            title={`Même page en ${libelle}`}
            onClick={auClic}
          >
            {libelle}
          </Link>
        ),
      )}
    </nav>
  );
}
