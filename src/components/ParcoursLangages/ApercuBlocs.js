import React, { useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function ApercuBlocs({ apercus }) {
  const [indexActif, setIndexActif] = useState(0);
  const courant = apercus[indexActif] || apercus[0];
  const src = useBaseUrl(courant.image);

  return (
    <div className={styles.cadreApercus}>
      <div className={styles.basculeApercus} role="tablist" aria-label="Éditeur de blocs">
        {apercus.map((apercu, index) => {
          const actif = index === indexActif;
          return (
            <button
              key={apercu.id}
              type="button"
              role="tab"
              aria-selected={actif}
              className={
                actif ? `${styles.boutonApercu} ${styles.boutonApercuActif}` : styles.boutonApercu
              }
              onClick={() => setIndexActif(index)}
            >
              {apercu.label}
            </button>
          );
        })}
      </div>
      <img
        src={src}
        width={courant.largeur}
        height={courant.hauteur}
        alt={courant.alt}
        className={styles.image}
        loading="lazy"
      />
    </div>
  );
}
