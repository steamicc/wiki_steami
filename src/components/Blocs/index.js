// <Blocs programme="carte-version" alt="…" /> : un programme en blocs (image
// static/blocs/<nom>.svg) avec son code MicroPython régénéré, un lien qui
// l'ouvre dans l'éditeur de blocs de Vittascience et le bouton « Essayer sur la
// carte », le tout dans le cadre d'EssayerMicroPython. Données : manifeste et codes publiés par plugins/blocs.js ; un nom
// absent du manifeste fait échouer le build.
import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';
import EssayerMicroPython from '../EssayerMicroPython';
import { ONGLETS, entreeDuManifeste, ongletInitial } from './logique.mjs';
import styles from './styles.module.css';

const LIBELLES = { blocs: 'Blocs', micropython: 'MicroPython' };

export default function Blocs({ programme, alt }) {
  const { code } = entreeDuManifeste(usePluginData('wiki-blocs'), programme);
  if (!alt) {
    throw new Error(`<Blocs programme="${programme}"> : l'attribut alt est obligatoire.`);
  }
  const image = useBaseUrl(`/blocs/${programme}.svg`);
  const [onglet, setOnglet] = useState('blocs');
  useEffect(() => {
    setOnglet(ongletInitial(window.location.hash));
  }, []);
  const id = (nom, role) => `blocs-${programme}-${role}-${nom}`;
  // Le cadre, la barre de commandes (Essayer, Vittascience, état de la carte)
  // et tout le comportement de la carte sont ceux d'EssayerMicroPython ; ce
  // composant ne fournit que le corps : sélecteur et panneaux. « Essayer » lance
  // toujours le code régénéré, quel que soit l'onglet affiché.
  return (
    <EssayerMicroPython id={`blocs/${programme}`} code={code} vittascience="blocs">
      <div className={styles.corps}>
        <div className={styles.onglets} role="tablist" aria-label="Affichage du programme">
          {ONGLETS.map((nom) => (
            <button
              key={nom}
              type="button"
              role="tab"
              id={id(nom, 'onglet')}
              aria-selected={onglet === nom}
              aria-controls={id(nom, 'panneau')}
              className={clsx(styles.onglet, onglet === nom && styles.actif)}
              onClick={() => setOnglet(nom)}
            >
              {LIBELLES[nom]}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id={id('blocs', 'panneau')}
          aria-labelledby={id('blocs', 'onglet')}
          hidden={onglet !== 'blocs'}
          className={styles.panneauImage}
        >
          <img className={styles.image} src={image} alt={alt} />
        </div>
        <div
          role="tabpanel"
          id={id('micropython', 'panneau')}
          aria-labelledby={id('micropython', 'onglet')}
          hidden={onglet !== 'micropython'}
          className={styles.panneauCode}
        >
          <CodeBlock language="python">{code}</CodeBlock>
        </div>
      </div>
    </EssayerMicroPython>
  );
}
