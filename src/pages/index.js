import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const atoutsCarte = ['Écran rond', '5 capteurs', '7 boutons', 'Bluetooth'];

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

function IconeInfo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

function IconeOeil() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconePrise() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </svg>
  );
}

function VignetteBlocsCode() {
  return (
    <svg viewBox="0 0 156 88" fill="none" className={styles.svgUsage} aria-hidden="true">
      <rect x="6" y="12" width="58" height="16" rx="4" fill="#f5a623" />
      <rect x="14" y="34" width="50" height="16" rx="4" fill="#38bdf8" />
      <rect x="14" y="56" width="42" height="16" rx="4" fill="#4ade80" />
      <path
        d="M72 44 L85 44 M81 39 L86 44 L81 49"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <rect
        x="94"
        y="12"
        width="56"
        height="64"
        rx="6"
        fill="var(--ifm-card-background-color)"
        stroke="var(--ifm-color-emphasis-300)"
        strokeWidth="1.5"
      />
      <rect x="103" y="23" width="26" height="4" rx="2" fill="#f5a623" />
      <rect x="103" y="33" width="36" height="4" rx="2" fill="currentColor" opacity="0.45" />
      <rect x="103" y="43" width="28" height="4" rx="2" fill="#38bdf8" />
      <rect x="103" y="53" width="32" height="4" rx="2" fill="#4ade80" />
      <rect x="103" y="63" width="20" height="4" rx="2" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

function VignetteBle() {
  return (
    <svg viewBox="0 0 156 88" fill="none" className={styles.svgUsage} aria-hidden="true">
      <circle
        cx="38"
        cy="44"
        r="20"
        fill="var(--ifm-card-background-color)"
        stroke="#f5a623"
        strokeWidth="2"
      />
      <circle
        cx="118"
        cy="44"
        r="20"
        fill="var(--ifm-card-background-color)"
        stroke="#38bdf8"
        strokeWidth="2"
      />
      <path
        d="M68 37 C74 31 82 31 88 37"
        stroke="#f5a623"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M63 44 C71 35 85 35 93 44"
        stroke="#f5a623"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M68 51 C74 57 82 57 88 51"
        stroke="#38bdf8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="38" cy="44" r="5" fill="#f5a623" />
      <circle cx="118" cy="44" r="5" fill="#38bdf8" />
    </svg>
  );
}

function VignetteClasse() {
  return (
    <svg viewBox="0 0 156 88" fill="none" className={styles.svgUsage} aria-hidden="true">
      <rect
        x="24"
        y="14"
        width="108"
        height="60"
        rx="8"
        fill="var(--ifm-card-background-color)"
        stroke="var(--ifm-color-emphasis-300)"
        strokeWidth="1.5"
      />
      <line
        x1="36"
        y1="58"
        x2="120"
        y2="58"
        stroke="var(--ifm-color-emphasis-300)"
        strokeWidth="1.2"
      />
      <path
        d="M40 54 L58 38 L76 46 L96 26 L114 34"
        stroke="#f5a623"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="58" cy="38" r="3.5" fill="#f5a623" />
      <circle cx="76" cy="46" r="3.5" fill="#f5a623" />
      <circle cx="96" cy="26" r="3.5" fill="#f5a623" />
    </svg>
  );
}

const parcours = [
  {
    titre: 'Blocs avec Vittascience',
    niveau: 'Débutant · Collège',
    lien: '/docs/software/blocs/',
    image: '/img/software/blocs/premier-programme.png',
    alt: 'Un programme en blocs affichant le titre Bonjour et la température sur l’écran',
    description:
      'Assembler des blocs dans le navigateur sans rien installer, avec simulateur et code Python côte à côte.',
    liens: [
      { titre: 'Premier essai', lien: '/docs/software/blocs/premier-essai' },
      { titre: 'Simulateur', lien: '/docs/software/blocs/outils/simulateur' },
    ],
  },
  {
    titre: 'MicroPython',
    niveau: 'Intermédiaire · Lycée',
    lien: '/docs/software/micropython/',
    image: '/img/software/micropython/accueil-micropython.png',
    alt: 'Un programme MicroPython qui lit les capteurs de température, humidité et pression de la carte',
    description:
      'Écrire en Python et lancer les exemples du wiki directement sur la carte depuis le navigateur.',
    liens: [
      { titre: 'Premier essai', lien: '/docs/software/micropython/premier-essai' },
      { titre: 'Capteurs', lien: '/docs/software/micropython/capteurs/' },
    ],
  },
  {
    titre: 'Arduino (C++)',
    niveau: 'Avancé · Makers / C++',
    lien: '/docs/software/arduino/',
    image: '/img/software/arduino/accueil-arduino-ide.png',
    alt: 'Un croquis Arduino dans l’Arduino IDE pour faire clignoter la LED RGB de la STeaMi',
    description: 'Programmer en C++ depuis le wiki, avec Arduino IDE, PlatformIO ou un Codespace.',
    liens: [
      { titre: 'Premier essai', lien: '/docs/software/arduino/premier-essai' },
      { titre: 'Installation', lien: '/docs/software/arduino/installation' },
    ],
  },
];

const usages = [
  {
    titre: 'Mesurer & afficher',
    lien: '/docs/software/blocs/capteurs/',
    description: 'Température, distance, boussole, son et graphiques sur l’écran rond.',
    image: '/img/software/micropython/jumelles/ecran-jauge-v1c.png',
    alt: 'L’écran rond de la STeaMi affichant une jauge d’humidité',
  },
  {
    titre: 'Des blocs au code',
    lien: '/docs/software/blocs/avance',
    description: 'Suivre le passage des blocs visuels au code MicroPython.',
    vignette: VignetteBlocsCode,
  },
  {
    titre: 'Communiquer en BLE',
    lien: '/docs/software/micropython/activites/bluetooth',
    description: 'Échanger des mesures entre cartes ou avec un smartphone.',
    vignette: VignetteBle,
  },
  {
    titre: 'Fiches de classe',
    lien: 'https://wiki.labaixbidouille.com/projets/inovmicro-exao',
    externe: true,
    etiquette: 'Wiki@LAB',
    description: 'Expériences ExAO et séquences pédagogiques prêtes à l’emploi.',
    vignette: VignetteClasse,
  },
];

const reperesCarte = [
  {
    titre: 'Découvrir la carte',
    lien: '/docs/overview/',
    icone: IconeInfo,
    description: 'Repérer l’écran, les capteurs, les boutons et la batterie.',
  },
  {
    titre: 'Identifier sa version',
    lien: '/docs/hardware/revisions#identifier-sa-version',
    icone: IconeOeil,
    description: 'Différencier V1a, V1b et V1c (port USB et écran).',
  },
  {
    titre: 'Brancher des accessoires',
    lien: '/docs/overview/pinout',
    icone: IconePrise,
    description: 'Connecteur micro:bit, ports Qwiic/STEMMA QT et Jacdac.',
  },
];

const docTechnique = [
  { titre: 'Schémas', lien: '/docs/hardware/schematic' },
  { titre: 'Conception', lien: '/docs/design/' },
  { titre: 'Nomenclature', lien: '/docs/hardware/components/' },
  { titre: 'Fabrication et qualification', lien: '/docs/manufacturing/' },
];

function Presentation() {
  const illustration = useBaseUrl('/img/hardware/steami-render.png');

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
          width="600"
          height="600"
          alt="Illustration de la carte STeaMi avec des yeux souriants à l’écran"
          className={styles.illustration}
          fetchPriority="high"
        />
        <figcaption className={styles.legendeCarte}>{atoutsCarte.join(' · ')}</figcaption>
      </figure>
    </header>
  );
}

function CarteParcours({ item }) {
  const image = useBaseUrl(item.image);

  return (
    <article className={styles.carteParcours}>
      <Link to={item.lien} className={styles.lienCarteParcours}>
        <span className={styles.cadreImage}>
          <img src={image} alt={item.alt} className={styles.imageCarte} loading="lazy" />
        </span>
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
  const Vignette = item.vignette;
  const image = useBaseUrl(item.image || '');
  const propsLien = item.externe ? { href: item.lien } : { to: item.lien };

  return (
    <li>
      <Link {...propsLien} className={styles.carteUsage}>
        <span className={styles.cadreUsage}>
          {item.image ? (
            <img src={image} alt={item.alt} className={styles.photoRonde} loading="lazy" />
          ) : (
            <Vignette />
          )}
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

function CarteRepere({ item }) {
  const Icone = item.icone;

  return (
    <li>
      <Link to={item.lien} className={styles.carteRepere}>
        <span className={styles.iconeRepere} aria-hidden="true">
          <Icone />
        </span>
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
              : le code MicroPython produit s’affiche à côté des blocs.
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
            <Link to="/docs/software/micropython/activites/" className={styles.lienSuite}>
              Toutes les activités <span aria-hidden="true">→</span>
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
