// <Blocs programme="carte-version" alt="…" /> : un programme en blocs (image
// static/blocs/<nom>.svg) avec son code MicroPython régénéré, un lien qui
// l'ouvre dans l'éditeur de blocs de Vittascience et le bouton « Essayer sur la
// carte ». Données : manifeste et codes publiés par plugins/blocs.js ; un nom
// absent du manifeste fait échouer le build.
import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';
import EssayerMicroPython from '../EssayerMicroPython';
import communs from '../EssayerExemple/styles.module.css';
import { lienVittascience } from '../EssayerMicroPython/logique.mjs';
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
  return (
    <div>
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
      >
        <img className={styles.image} src={image} alt={alt} />
      </div>
      <div
        role="tabpanel"
        id={id('micropython', 'panneau')}
        aria-labelledby={id('micropython', 'onglet')}
        hidden={onglet !== 'micropython'}
      >
        <CodeBlock language="python">{code}</CodeBlock>
      </div>
      <div className={styles.actions}>
        <a
          className={communs.boutonSecondaire}
          href={lienVittascience(code, [], 'blocks')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ouvrir dans Vittascience (nouvel onglet)"
        >
          Ouvrir dans Vittascience
        </a>
      </div>
      <EssayerMicroPython id={`blocs/${programme}`} code={code} vittascience={false} />
    </div>
  );
}
