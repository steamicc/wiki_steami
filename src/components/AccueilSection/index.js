// Composants de l'accueil d'une section du wiki, utilisés par
// docs/software/blocs/index.md :
//   <AccueilCartes cartes={[{ titre, texte, image, alt, lien }]} />
//     (option illustree : images 16:9 qui remplissent tout le cadre)
//   <AccueilEtapes etapes={[{ titre, texte, lien }]} />
//   <AccueilGalerie photos={[{ titre, sousTitre, image, alt, lien }]} />
// Les titres de section restent en Markdown dans la page (sommaire, ancres).
// Liens et images : chemins absolus du site ; une entrée incomplète fait
// échouer le build (logique.mjs).
import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ApercuBlocs from '../ParcoursLangages/ApercuBlocs';
import {
  cleEntree,
  verifierEntrees,
  CHAMPS_CARTE,
  CHAMPS_ETAPE,
  CHAMPS_PHOTO,
} from './logique.mjs';
import styles from './styles.module.css';

function Image({ src, alt, className }) {
  return <img src={useBaseUrl(src)} alt={alt} className={className} loading="lazy" />;
}

export function AccueilCartes({ cartes, illustree = false }) {
  verifierEntrees('cartes', cartes, CHAMPS_CARTE);
  return (
    <div className={styles.cartes}>
      {cartes.map((carte) =>
        carte.apercus ? (
          <article key={cleEntree(carte)} className={styles.carte}>
            <Link to={carte.lien} className={styles.lienCarte}>
              {(carte.ancres || []).map((id) => (
                <span key={id} id={id} />
              ))}
              <div className={styles.corpsCarte}>
                <span className={styles.titre}>{carte.titre}</span>
                <span className={styles.texte}>{carte.texte}</span>
              </div>
            </Link>
            <ApercuBlocs apercus={carte.apercus} className={styles.cadreApercus} />
          </article>
        ) : (
          <Link key={cleEntree(carte)} to={carte.lien} className={styles.carte}>
            {/* Ancres d'une ancienne page découpée : un vieux lien tombe sur la carte. */}
            {(carte.ancres || []).map((id) => (
              <span key={id} id={id} />
            ))}
            <div className={styles.corpsCarte}>
              <span className={styles.titre}>{carte.titre}</span>
              <span className={styles.texte}>{carte.texte}</span>
            </div>
            <div className={illustree ? styles.cadreIllustre : styles.cadreImage}>
              <Image src={carte.image} alt={carte.alt} className={styles.imageCarte} />
            </div>
          </Link>
        ),
      )}
    </div>
  );
}

export function AccueilEtapes({ etapes }) {
  verifierEntrees('etapes', etapes, CHAMPS_ETAPE);
  return (
    <ol className={styles.etapes}>
      {etapes.map((etape, i) => (
        <li key={cleEntree(etape)} className={styles.etape}>
          <span className={styles.numero} aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <Link to={etape.lien} className={styles.titre}>
              {etape.titre}
            </Link>
            <span className={styles.texte}>{etape.texte}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function AccueilGalerie({ photos }) {
  verifierEntrees('photos', photos, CHAMPS_PHOTO);
  return (
    <div className={styles.galerie}>
      {photos.map((photo) => (
        <Link key={cleEntree(photo)} to={photo.lien} className={styles.photo}>
          <span className={styles.titre}>{photo.titre}</span>
          <Image src={photo.image} alt={photo.alt} className={styles.imageRonde} />
          <span className={styles.sousTitre}>{photo.sousTitre}</span>
        </Link>
      ))}
    </div>
  );
}
