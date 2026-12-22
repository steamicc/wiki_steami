import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import CodeBlock from '@theme/CodeBlock';
import Layout from '@theme/Layout';
import { codeMicroPython, codeArduino } from '../components/ParcoursLangages/exemples';
import styles from './index.module.css';

const atoutsCarte = ['Écran rond', 'Capteurs', '7 boutons', 'Bluetooth'];

function IconePlay() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

const parcours = [
  {
    titre: 'Blocs avec Vittascience',
    niveau: 'Débutant · Collège',
    lien: '/docs/software/blocs/',
    image: '/blocs/carte__premier-programme.svg',
    largeur: 1002,
    hauteur: 569,
    alt: 'Programme en blocs : répéter indéfiniment, effacer l’écran, dessiner le titre Bonjour, dessiner la température arrondie à une décimale en °C sans étiquette ni couleur, actualiser l’écran, écrire la température dans la console, attendre 1 seconde',
    description:
      'Assembler des blocs dans le navigateur sans rien installer, avec simulateur et code Python côte à côte.',
    liens: [
      { titre: 'Premier essai', lien: '/docs/software/blocs/demarrer/premier-essai' },
      { titre: 'Simulateur', lien: '/docs/software/blocs/outils/simulateur' },
    ],
  },
  {
    titre: 'MicroPython',
    niveau: 'Intermédiaire · Lycée',
    lien: '/docs/software/micropython/',
    code: codeMicroPython,
    langage: 'python',
    description:
      'Écrire en Python et lancer les exemples du wiki directement sur la carte depuis le navigateur.',
    liens: [
      { titre: 'Premier essai', lien: '/docs/software/micropython/demarrer/premier-essai' },
      { titre: 'Explorer la carte', lien: '/docs/software/micropython/explorer/' },
    ],
  },
  {
    titre: 'Arduino (C++)',
    niveau: 'Avancé · Makers / C++',
    lien: '/docs/software/arduino/',
    code: codeArduino,
    langage: 'cpp',
    description: 'Programmer en C++ depuis le wiki, avec Arduino IDE, PlatformIO ou un Codespace.',
    liens: [
      { titre: 'Premier essai', lien: '/docs/software/arduino/demarrer/premier-essai' },
      { titre: 'Installation', lien: '/docs/software/arduino/demarrer/installation' },
    ],
  },
];

const usages = [
  {
    titre: 'Mesurer & afficher',
    lien: '/docs/software/blocs/explorer/',
    description: 'Température, distance, boussole, son et graphiques sur l’écran rond.',
    image: '/img/software/micropython/jumelles/ecran-jauge-v1c.webp',
    alt: 'Écran rond de la STeaMi affichant une jauge d’humidité à 25,1 %',
  },
  {
    titre: 'Des blocs au code',
    lien: '/docs/software/blocs/explorer/avance',
    description: 'Suivre le passage des blocs visuels au code MicroPython.',
    image: '/img/software/blocs/premier-programme-v1c.webp',
    alt: 'Écran rond de la STeaMi affichant le titre Bonjour et la température 25,2 °C, produits par le programme en blocs',
  },
  {
    titre: 'Communiquer en BLE',
    lien: '/docs/software/micropython/explorer/radio/programmes',
    description: 'Échanger des mesures entre cartes ou avec un smartphone.',
    image: '/img/software/micropython/activites/ble-beacon-v1c.webp',
    alt: 'Écran rond de la STeaMi pendant l’activité BLE Beacon : la valeur 25,5 au centre et, en bas, le nom de la carte STeaMi-37DE avec Advertising',
  },
  {
    titre: 'Fiches de classe',
    lien: 'https://wiki.labaixbidouille.com/projets/inovmicro-exao',
    externe: true,
    etiquette: 'Wiki@LAB',
    description: 'Expériences ExAO et séquences pédagogiques prêtes à l’emploi.',
    image: '/img/software/micropython/jumelles/ecran-graphe-v1c.webp',
    alt: 'Écran rond de la STeaMi affichant le graphe de la pression au cours du temps, avec 1016 en titre et BME280 en bas',
  },
];

const reperesCarte = [
  {
    titre: 'Découvrir la carte',
    lien: '/docs/overview/',
    description: 'Repérer l’écran, les capteurs, les boutons et la batterie.',
    visuel: 'haut',
  },
  {
    titre: 'Identifier sa version',
    lien: '/docs/hardware/revisions#identifier-sa-version',
    description: 'Différencier V1a, V1b et V1c (port USB et écran).',
    visuel: 'versions',
  },
  {
    titre: 'Brancher des accessoires',
    lien: '/docs/overview/pinout',
    description: 'Connecteur micro:bit, ports Qwiic/STEMMA QT et Jacdac.',
    visuel: 'connecteur',
  },
];

const docTechnique = [
  { titre: 'Schémas', lien: '/docs/hardware/schematic' },
  { titre: 'Conception', lien: '/docs/design/' },
  { titre: 'Nomenclature', lien: '/docs/hardware/components/' },
  { titre: 'Fabrication et qualification', lien: '/docs/manufacturing/' },
];

function Presentation() {
  const illustration = useBaseUrl('/img/accueil/carte-v1c-yeux.webp');

  return (
    <header className={styles.presentation}>
      <div className={styles.presentationTexte}>
        <h1>Prendre en main STeaMi</h1>
        <p className={styles.accroche}>
          Une carte éducative tout-en-un pour <strong>mesurer, programmer et communiquer</strong>.
          Branchez-la en USB pour lancer un premier programme, ou testez directement dans le
          navigateur.
        </p>
        <div className={styles.actionsHero}>
          <Link to="/docs/premiers-pas" className={styles.boutonPrincipal}>
            <span>Démarrer en 5 min</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link to="/docs/software/blocs/outils/simulateur" className={styles.boutonSecondaire}>
            <IconePlay />
            <span>Essayer sans carte</span>
          </Link>
        </div>
      </div>

      <figure className={styles.visuelHero}>
        <img
          src={illustration}
          width="640"
          height="972"
          alt="Photo de la carte STeaMi V1c vue de face : écran rond allumé sur deux yeux jaunes en arc de cercle, pastilles crocodile dorées, boutons et connecteur micro:bit"
          className={styles.illustration}
          fetchPriority="high"
        />
        <figcaption>
          <ul className={styles.pastilles}>
            {atoutsCarte.map((atout) => (
              <li key={atout}>{atout}</li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </header>
  );
}

function CarteParcours({ item }) {
  const image = useBaseUrl(item.image || '');

  return (
    <article className={styles.carteParcours}>
      <div className={item.code ? styles.cadreCode : styles.cadreImage}>
        {item.code ? (
          <CodeBlock language={item.langage}>{item.code}</CodeBlock>
        ) : (
          <img
            src={image}
            width={item.largeur}
            height={item.hauteur}
            alt={item.alt}
            className={styles.imageCarte}
            loading="lazy"
          />
        )}
      </div>
      <Link to={item.lien} className={styles.lienCarteParcours}>
        <span className={styles.corpsParcours}>
          <span className={styles.enteteParcours}>
            <span className={styles.titreCarte}>{item.titre}</span>
            <span className={styles.niveauCarte}>{item.niveau}</span>
          </span>
          <span className={styles.texteCarte}>{item.description}</span>
        </span>
      </Link>
      <div className={styles.raccourcisParcours}>
        {item.liens.map(({ titre, lien }, index) => (
          <React.Fragment key={lien}>
            {index > 0 && <span aria-hidden="true">·</span>}
            <Link to={lien}>{titre}</Link>
          </React.Fragment>
        ))}
      </div>
    </article>
  );
}

function CarteUsage({ item }) {
  const image = useBaseUrl(item.image);
  const propsLien = item.externe ? { href: item.lien } : { to: item.lien };

  return (
    <li>
      <Link {...propsLien} className={styles.carteUsage}>
        <span className={styles.cadreUsage}>
          <img
            src={image}
            width="480"
            height="480"
            alt={item.alt}
            className={styles.ecranRond}
            loading="lazy"
          />
        </span>
        <span className={styles.corpsUsage}>
          <span className={styles.enteteUsage}>
            <span className={styles.titreCarte}>
              {item.titre} <span aria-hidden="true">{item.externe ? '↗' : '→'}</span>
            </span>
            {item.etiquette && <span className={styles.etiquetteUsage}>{item.etiquette}</span>}
          </span>
          <span className={styles.texteCarte}>{item.description}</span>
        </span>
      </Link>
    </li>
  );
}

function VisuelRepere({ type }) {
  const photoHaut = useBaseUrl('/img/accueil/carte-photo-haut.webp');
  const photoBas = useBaseUrl('/img/accueil/carte-photo-bas.webp');
  const v1b = useBaseUrl('/img/accueil/carte-photo-v1b-haut.webp');
  const v1c = useBaseUrl('/img/accueil/carte-photo-v1c-haut.webp');

  if (type === 'versions') {
    return (
      <span className={styles.cadreRepere}>
        <span className={styles.versions}>
          <span className={styles.version}>
            <img
              src={v1b}
              width="700"
              height="512"
              alt="Photo du haut d’une carte STeaMi V1b : écran monochrome allumé sur deux yeux blancs en arc de cercle"
              loading="lazy"
            />
            <span className={styles.etiquetteVersion}>V1b</span>
          </span>
          <span className={styles.version}>
            <img
              src={v1c}
              width="700"
              height="512"
              alt="Photo du haut d’une carte STeaMi V1c : écran couleur allumé sur deux yeux jaunes en arc de cercle"
              loading="lazy"
            />
            <span className={styles.etiquetteVersion}>V1c</span>
          </span>
        </span>
      </span>
    );
  }

  const haut = type === 'haut';
  return (
    <span className={styles.cadreRepere}>
      <img
        src={haut ? photoHaut : photoBas}
        width="700"
        height="378"
        alt={
          haut
            ? 'Photo du haut de la carte STeaMi V1c : écran rond allumé sur deux yeux jaunes en arc de cercle, pastilles crocodile, connecteurs Jacdac et capteurs'
            : 'Photo du bas de la carte STeaMi V1c : boutons, LED RGB et connecteur micro:bit doré'
        }
        className={haut ? styles.photoHaut : styles.photoBas}
        loading="lazy"
      />
    </span>
  );
}

function CarteRepere({ item }) {
  return (
    <li>
      <Link to={item.lien} className={styles.carteRepere}>
        <VisuelRepere type={item.visuel} />
        <span className={styles.contenuRepere}>
          <span className={styles.titreCarte}>
            {item.titre} <span aria-hidden="true">→</span>
          </span>
          <span className={styles.texteCarte}>{item.description}</span>
        </span>
      </Link>
    </li>
  );
}

export default function Home() {
  return (
    <Layout
      title="Accueil"
      description="Guides de prise en main, parcours Blocs, MicroPython et Arduino, activités et documentation de la carte éducative STeaMi."
      wrapperClassName={styles.accueilWrapper}
    >
      <main className={styles.accueil}>
        <Presentation />

        <section className={styles.section} aria-labelledby="choisir-programmation">
          <div className={styles.enteteSection}>
            <h2 id="choisir-programmation">Choisir comment programmer</h2>
            <p className={styles.aideSection}>
              Pour débuter sans installation, commencez en <strong>blocs avec Vittascience</strong>{' '}
              : le code MicroPython produit s’affiche à côté des blocs. Le même programme s’écrit
              presque pareil dans les trois langages et tourne sur toutes les cartes :{' '}
              <Link to="/docs/software/un-programme">
                un programme, toutes les cartes, tous les langages
              </Link>
              .
            </p>
          </div>
          <div className={styles.grilleParcours}>
            {parcours.map((item) => (
              <CarteParcours key={item.titre} item={item} />
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="que-faire-carte">
          <div className={styles.enteteLigne}>
            <h2 id="que-faire-carte">Que voulez-vous faire avec la carte ?</h2>
            <Link to="/docs/software/micropython/projets/" className={styles.lienSuite}>
              Tous les projets <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={styles.grilleUsages}>
            {usages.map((item) => (
              <CarteUsage key={item.titre} item={item} />
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="connaitre-carte">
          <h2 id="connaitre-carte">Connaître sa carte</h2>
          <ul className={styles.grilleReperes}>
            {reperesCarte.map((item) => (
              <CarteRepere key={item.lien} item={item} />
            ))}
          </ul>
          <div className={styles.ligneTechnique}>
            <span className={styles.libelleTechnique}>
              Documentation électronique &amp; open-hardware :
            </span>
            <ul className={styles.liensTechniques}>
              {docTechnique.map(({ titre, lien }, index) => (
                <li key={lien}>
                  {index > 0 && (
                    <span className={styles.separateur} aria-hidden="true">
                      ·
                    </span>
                  )}
                  <Link to={lien}>{titre}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </Layout>
  );
}
