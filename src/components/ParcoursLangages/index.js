// Trois parcours (blocs, MicroPython, Arduino) montrant le même premier
// programme, comme la section « Choisir comment programmer » de l'accueil :
//   <ParcoursLangages parcours={[{ titre, niveau, texte, lien, image, alt }]} />
//   <ParcoursLangages parcours={[{ titre, niveau, texte, lien, code, langage }]} />
// Une carte porte soit une image (blocs détourés), soit du code coloré.
import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import CodeBlock from '@theme/CodeBlock';
import ApercuBlocs from './ApercuBlocs';
import styles from './styles.module.css';

function Carte({ item }) {
  const image = useBaseUrl(item.image || '');
  return (
    <article className={styles.carte}>
      {item.apercus ? (
        <ApercuBlocs apercus={item.apercus} />
      ) : (
        <div className={item.code ? styles.cadreCode : styles.cadreImage}>
          {item.code ? (
            <CodeBlock language={item.langage}>{item.code}</CodeBlock>
          ) : (
            <img src={image} alt={item.alt} className={styles.image} loading="lazy" />
          )}
        </div>
      )}
      <Link to={item.lien} className={styles.corps}>
        <span className={styles.ligneTitre}>
          <span className={styles.titre}>{item.titre}</span>
          <span className={styles.niveau}>{item.niveau}</span>
        </span>
        <span className={styles.texte}>{item.texte}</span>
      </Link>
    </article>
  );
}

export default function ParcoursLangages({ parcours }) {
  return (
    <div className={styles.grille}>
      {parcours.map((item) => (
        <Carte key={item.lien} item={item} />
      ))}
    </div>
  );
}
