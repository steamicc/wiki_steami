// Photos des modules Jacdac, tirées du catalogue Jacdac :
//   <PhotosJacdac modules={['keycap-button', 'rotary-button']} />
// La licence des photos (CC BY 4.0) demande le crédit, le lien vers la licence et la
// mention des modifications : la légende les porte, ne pas l'enlever. Un module inconnu
// fait échouer le build. Sous le crédit, la page du produit et les boutiques (produits.mjs) ;
// `achat={false}` les retire, pour la page qui les donne déjà.
import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { produitsDe } from './produits.mjs';
import styles from './styles.module.css';

const MODULES = {
  'keycap-button': ['Keycap Button', 'une touche de clavier noire et carrée au centre'],
  'rotary-button': ['Rotary Button', 'un bouton rond noir à tourner, au centre'],
  slider: ['Slider', 'un curseur noir sur une glissière, repères MIN et MAX aux deux bouts'],
  'light-sensor': ['Light Sensor', 'un petit capteur clair au centre'],
  'magnet-sensor': ['Magnet Sensor', 'une petite puce noire au centre'],
  'rgb-ring': ['RGB Ring', 'huit LED réparties sur un anneau'],
  accelerometer: ['Accelerometer', 'les axes X, Y et Z dessinés près de la puce'],
  'env-sensor': ['Env Sensor', 'le capteur isolé par une découpe de la carte'],
  'haptic-output': ['Haptic Output', 'un moteur vibrant rond et plat au centre'],
  power: ['Power', 'une prise USB-C, un interrupteur et un connecteur blanc'],
  relay: ['Relay', 'un relais blanc et un bornier vert à deux vis'],
  'rgb-strip': ['RGB Strip', 'un bornier vert à trois vis pour le ruban de LED'],
  servo: ['Servo', 'deux connecteurs à trois broches pour les servomoteurs'],
  'ultrasonic-sensor': ['Ultrasonic Sensor', 'deux cylindres métalliques côte à côte'],
  'moisture-sensor': ['Moisture Sensor', 'une longue lame blanche à planter, avec un trait max'],
  'solar-sensor': ['Solar Sensor', 'une petite cellule ronde sensible à la lumière'],
  'sonar-sensor': ['Sonar Sensor', 'deux cylindres métalliques marqués TX et RX'],
  'line-sensor': ['Line Sensor', 'trois petits capteurs alignés sur un bord, une bille au centre'],
  'ph-sensor': ['pH Sensor', 'une prise ronde en métal pour la sonde, sur un bord'],
  'dial-button': ['Dial Button', 'un bouton rond argenté à tourner, au centre'],
  'touch-sensor': ['Touch Sensor', 'trois cercles imprimés là où poser le doigt'],
  'led-lights': ['LED Lights', 'huit LED réparties en cercle'],
};
// Ces modules sont de Forward Education, les autres de KittenBot.
const FORWARD = [
  'moisture-sensor',
  'solar-sensor',
  'sonar-sensor',
  'line-sensor',
  'ph-sensor',
  'dial-button',
  'touch-sensor',
  'led-lights',
];
const CATALOGUE = 'https://github.com/microsoft/jacdac/tree/main/devices';

function Photo({ module }) {
  if (!MODULES[module]) throw new Error(`PhotosJacdac : module inconnu « ${module} »`);
  const [nom, detail] = MODULES[module];
  return (
    <div className={styles.module}>
      <img
        src={useBaseUrl(`/img/software/jacdac/modules/${module}.webp`)}
        alt={`Module ${nom} : ${detail}`}
        width={800}
        height={600}
        loading="lazy"
      />
      <span>{nom}</span>
    </div>
  );
}

function Achat({ modules }) {
  return produitsDe(modules).map(({ nom, url, achat }) => (
    <div key={nom}>
      Vendu dans le {nom} : <Link to={url}>page du fabricant</Link> ·{' '}
      <Link to={achat}>où l'acheter</Link>
    </div>
  ));
}

export default function PhotosJacdac({ modules, achat = true }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.photos}>
        {modules.map((module) => (
          <Photo key={module} module={module} />
        ))}
      </div>
      <figcaption>
        {modules.length > 1 ? 'Photos' : 'Photo'} :{' '}
        <Link
          to={`${CATALOGUE}/${FORWARD.includes(modules[0]) ? 'forward-education' : 'kittenbot'}`}
        >
          catalogue Jacdac
        </Link>{' '}
        (Microsoft et contributeurs),{' '}
        <Link to="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</Link>,{' '}
        {modules.length > 1 ? 'redimensionnées' : 'redimensionnée'}.
        {achat && <Achat modules={modules} />}
      </figcaption>
    </figure>
  );
}
