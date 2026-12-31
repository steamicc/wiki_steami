// Une image à côté du texte qui en parle (deux colonnes sur grand écran,
// empilées en mobile) :
//   <FigureCote image="/img/…" alt="…" largeur={240}>…texte, listes…</FigureCote>
import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ApercuBlocs from '../ParcoursLangages/ApercuBlocs';
import styles from './styles.module.css';

export default function FigureCote({ image, alt, apercus, largeur = 260, children }) {
  const src = useBaseUrl(image || '');
  return (
    <div className={styles.colonnes}>
      {apercus ? (
        <div className={styles.figure} style={{ width: largeur }}>
          <ApercuBlocs apercus={apercus} className={styles.cadreApercus} />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={styles.figure}
          style={{ width: largeur }}
          loading="lazy"
        />
      )}
      <div className={styles.texte}>{children}</div>
    </div>
  );
}
