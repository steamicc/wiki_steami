// <Bloc type="sensors_steami_humidity" /> : un bloc de l'éditeur Vittascience
// STeaMi, seul, tel qu'il apparaît dans la boîte à outils (valeurs par défaut).
// Image static/blocs/bloc__<type>.svg rendue par le workflow Blocs
// (scripts/blocs/rendre-blocs.mjs) ; texte alternatif : le texte du bloc lu
// dans le SVG. Affiché en ligne, à l'échelle du texte (voir logique.mjs) :
// utilisable dans une phrase ou une cellule de tableau. Données : manifeste des
// blocs isolés publié par plugins/blocs.js ; un type absent du manifeste fait
// échouer le build.
import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';
import { entreeDuBloc, fichierBloc, hauteurAffichee } from './logique.mjs';
import styles from './styles.module.css';

export default function Bloc({ type }) {
  const { texte, largeur, hauteur } = entreeDuBloc(usePluginData('wiki-blocs'), type);
  const image = useBaseUrl(`/blocs/${fichierBloc(type)}.svg`);
  return (
    <img
      className={styles.bloc}
      src={image}
      alt={texte}
      width={largeur}
      height={hauteur}
      style={{ height: hauteurAffichee(hauteur) }}
    />
  );
}
