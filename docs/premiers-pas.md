---
title: Premiers pas
description: Brancher la carte STeaMi, choisir comment la programmer (blocs, MicroPython ou Arduino) et lancer un premier programme en cinq minutes.
---

import { AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';
import ParcoursLangages from '@site/src/components/ParcoursLangages';
import {
apercusBlocs,
codeMicroPython,
codeArduino,
} from '@site/src/components/ParcoursLangages/exemples';
import FigureCote from '@site/src/components/FigureCote';
import Link from '@docusaurus/Link';

export const etapes = [
{
titre: 'Vérifier le matériel',
texte: 'Une carte STeaMi, un câble USB de données et un ordinateur avec Chrome ou Edge.',
lien: '/docs/premiers-pas#ce-quil-faut',
},
{
titre: 'Choisir son langage',
texte: 'Blocs avec Vittascience ou MakeCode, MicroPython ou Arduino (C++) selon le niveau et le projet.',
lien: '/docs/premiers-pas#choisir-un-premier-essai',
},
{
titre: 'Lancer le premier programme',
texte: 'Brancher la carte en USB et afficher la température à l’écran en cinq minutes.',
lien: '/docs/software/blocs/demarrer',
},
];

export const parcoursEssai = [
{
titre: 'Blocs',
niveau: 'Débutant · Collège',
texte:
'Pour débuter sans rien installer : assembler des blocs dans le navigateur avec MakeCode (JavaScript) ou Vittascience (MicroPython) et tester dans le simulateur.',
lien: '/docs/software/blocs/demarrer',
apercus: apercusBlocs,
},
{
titre: 'MicroPython',
niveau: 'Intermédiaire · Lycée',
texte:
'Pour programmer en Python (lycée, études, projets) : lire un programme et le lancer directement depuis le wiki avec le bouton Essayer sur la carte.',
lien: '/docs/software/micropython/demarrer/premier-essai',
code: codeMicroPython,
langage: 'python',
},
{
titre: 'Arduino (C++)',
niveau: 'Avancé · Makers / C++',
texte:
'Pour les projets C++ et les makers : téléverser un premier exemple déjà compilé depuis le wiki, puis développer avec Arduino IDE, PlatformIO ou un Codespace.',
lien: '/docs/software/arduino/demarrer/premier-essai',
code: codeArduino,
langage: 'cpp',
},
];

export const photosSuite = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-jauge-v1c.webp',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100, à 25,1 %",
lien: '/docs/software/blocs/explorer/ecran/widgets/jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Capteurs',
image: '/img/software/blocs/boussole-cap-v1c.webp',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/blocs/explorer/mouvement/boussole',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-graphe-v1c.webp',
alt: "L'écran rond affiche le titre Pression, la dernière valeur et la courbe des mesures",
lien: '/docs/software/blocs/explorer/ecran/widgets/graphe',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-face-gallery-v1c.webp',
alt: "L'écran rond affiche un visage souriant jaune",
lien: '/docs/software/blocs/explorer/ecran/widgets/visages',
},
];

# Premiers pas avec STeaMi

En cinq minutes, la carte STeaMi s'allume et exécute un premier programme qui mesure la température et l'affiche à l'écran, directement depuis le navigateur, sans logiciel à installer sur l'ordinateur.

:::tip Pas de carte sous la main ?

Les simulateurs de [Vittascience](./software/blocs/outils/vittascience/simulateur.md) et de [MakeCode](./software/blocs/outils/makecode/simulateur.md) permettent d'assembler et d'exécuter un programme en blocs sur une carte STeaMi virtuelle, dans n'importe quel navigateur.

:::

<AccueilEtapes etapes={etapes} />

## Ce qu'il faut avant de brancher {#ce-quil-faut}

- **Une carte STeaMi** : le port USB se trouve tout en haut de la partie ronde (**USB-C** sur la V1c, **micro-USB** sur les V1a et V1b).
- **Un câble USB qui transporte les données** : attention, certains câbles de charge ne transmettent pas de données. Quand la carte est bien branchée, elle s'allume et un lecteur nommé **`STEAMI`** apparaît sur l'ordinateur (inutile de l'ouvrir).
- **Un ordinateur avec Chrome ou Edge** : ces deux navigateurs communiquent directement avec la carte par USB, sans rien installer. Avec Firefox ou Safari, le simulateur fonctionne normalement et chaque guide indique l'alternative pour envoyer un programme sur la carte (Thonny, `mpremote` ou glisser-déposer sur le lecteur `STEAMI`).

:::note Sous Linux

Windows et macOS n'ont besoin d'aucun pilote. Sous Linux, une règle `udev` (à installer une seule fois) donne au navigateur l'accès à la carte : voir [Linux : accès à la carte](./software/preparer/linux-udev.md).

:::

## Choisir un premier essai {#choisir-un-premier-essai}

Les trois parcours ci-dessous réalisent la même première expérience : lire la température de la carte et l'afficher. Ils s'appuient sur les mêmes capteurs et le même écran rond : il est donc facile de commencer en blocs, puis de passer au Python ou au C++ par la suite (voir [Un programme, toutes les cartes, tous les langages](./software/un-programme/index.md)).

<ParcoursLangages parcours={parcoursEssai} />

- [**Blocs**](./software/blocs/demarrer/index.md) : navigateur ([Vittascience](./software/blocs/demarrer/premier-essai.md) ou [MakeCode](./software/blocs/demarrer/makecode.md)), aucune installation. Idéal pour le collège, la découverte et les ateliers.
- [**MicroPython**](./software/micropython/demarrer/premier-essai.md) : navigateur (bouton **Essayer sur la carte**), aucune installation. Idéal pour le lycée, l'initiation à Python et l'ExAO.
- [**Arduino (C++)**](./software/arduino/demarrer/premier-essai.md) : navigateur, Arduino IDE ou PlatformIO, aucune installation pour le premier essai. Idéal pour les projets avancés, les makers et le C++.

## Essayer sans carte {#essayer-sans-carte}

<FigureCote
apercus={[
{
id: 'makecode',
label: 'MakeCode',
image: '/img/software/makecode/simulateur.webp',
alt: "La carte STeaMi simulée dans MakeCode affichant Météo et 22 °C, avec les curseurs de capteurs dessous",
},
{
id: 'vittascience',
label: 'Vittascience',
image: '/img/software/blocs/simulateur-carte-virtuelle.webp',
alt: "La carte STeaMi virtuelle du simulateur Vittascience, avec « Bonjour 20 °C » sur l'écran rond",
},
]}
largeur={265}

>

    <p>Les simulateurs de <Link to="/docs/software/blocs/outils/vittascience/simulateur">Vittascience</Link> et de <Link to="/docs/software/blocs/outils/makecode/simulateur">MakeCode</Link> exécutent le programme directement dans le navigateur sur une carte dessinée à l'écran. Ils fonctionnent dans tous les navigateurs et permettent de préparer une séance en classe ou de vérifier un programme avant de brancher la carte.</p>

    <ul>
      <li><strong>Tester immédiatement</strong> : lancer le programme sur la carte simulée en un clic (et choisir la révision de carte dans Vittascience).</li>
      <li><strong>Faire varier les capteurs</strong> : déplacer le curseur de température, d'humidité, de distance ou de son pour observer la réaction de l'écran.</li>
      <li><strong>Avancer pas à pas</strong> : suivre quel bloc s'exécute et inspecter la valeur des variables.</li>
    </ul>

</FigureCote>

## Repérer les éléments de la carte {#reperer-les-elements-de-la-carte}

<FigureCote
image="/img/hardware/carte-v1c-recto-verso.webp"
alt="Photo des deux faces de la carte STeaMi V1c. À gauche, la face avant : écran rond allumé sur deux yeux jaunes en arc de cercle, pastilles dorées autour, LED RGB, croix directionnelle, boutons Menu, A et B, connecteur doré en bas. À droite, la face arrière : port USB-C en haut, puces et capteurs, buzzer, bouton Reset, connecteurs I2C sur les côtés."
largeur={360}

>

    <ul>

      <li><strong>En haut</strong> : le port USB (alimentation et programmation) et les voyants d'état.</li>
      <li><strong>Au centre</strong> : l'écran rond pour afficher mesures, textes, graphiques et visages.</li>
      <li><strong>Autour de l'écran</strong> : les capteurs intégrés (température, humidité, pression, distance, mouvement, boussole, microphone).</li>
      <li><strong>En bas</strong> : la croix directionnelle, les boutons <strong>Menu</strong>, <strong>A</strong> et <strong>B</strong>, la LED RGB, le buzzer et le connecteur doré compatible micro:bit.</li>
      <li><strong>À l'arrière</strong> : le connecteur de batterie (batterie LiPo non fournie, rechargée par USB), le bouton <strong>Reset</strong> et les connecteurs d'extension I2C.</li>
    </ul>

</FigureCote>

Une carte annotée de ces éléments est proposée dans la [Vue d'ensemble de la carte](./overview/index.md).

### Reconnaître sa version en un coup d'œil

Les programmes du wiki fonctionnent sur toutes les versions de la carte. Deux repères suffisent pour identifier la vôtre :

<div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem 0 1.25rem' }}>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src="/img/hardware/steami-v1c-recto-yeux.webp" alt="Carte STeaMi V1c vue de face : circuit imprimé noir, écran rond couleur allumé sur deux yeux jaunes en arc de cercle, au tracé lisse" loading="lazy" style={{ width: '140px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1c</strong><br />USB-C, écran couleur</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src="/img/hardware/steami-v1b-recto-yeux.webp" alt="Carte STeaMi V1b de série vue de face : circuit imprimé noir, écran rond OLED monochrome allumé sur deux yeux blancs en arc de cercle, aux pixels plus gros" loading="lazy" style={{ width: '140px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1b</strong><br />micro-USB, monochrome</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src="/img/hardware/steami-v1a-recto-yeux.webp" alt="Carte STeaMi au circuit imprimé vert (V1a) : connecteur micro-USB, écran OLED monochrome allumé sur deux yeux blancs en arc de cercle, aux pixels plus gros" loading="lazy" style={{ width: '140px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1a</strong><br />micro-USB, circuit vert</figcaption>
  </figure>
</div>

Les écrans affichent ici les yeux du programme par défaut. Sur la V1c, l'écran couleur de 240 × 240 pixels les dessine en jaune, avec un tracé lisse. Sur les V1a et V1b, l'écran de 128 × 128 pixels en niveaux de gris les dessine en blanc, avec des pixels plus gros.

| Repère          | V1a et V1b                     | V1c     |
| --------------- | ------------------------------ | ------- |
| Port USB        | Micro-USB                      | USB-C   |
| Écran rond      | Monochrome (niveaux de gris)   | Couleur |
| Circuit imprimé | Vert (V1a) ou noir (V1b série) | Noir    |

Pour aller plus loin : [Vue d'ensemble de la carte](./overview/index.md), [Brochage et connecteurs](./overview/pinout.md) et [Révisions de la carte](./hardware/revisions.md#identifier-sa-version).

## En cas de blocage {#en-cas-de-blocage}

- **Le lecteur `STEAMI` n'apparaît pas au branchement** : essayer un autre câble USB (un câble uniquement destiné à la charge ne fonctionne pas) ou un autre port USB.
- **Le navigateur ne propose pas la carte** : vérifier que la page est ouverte dans **Chrome** ou **Edge**. Sous Linux, vérifier que la [règle udev](./software/preparer/linux-udev.md) est installée.
- **La carte ne répond pas ou paraît occupée** : fermer Thonny, `mpremote` ou tout autre onglet connecté à la carte, puis appuyer sur le bouton **Reset** à l'arrière.
- **Un encart propose d'installer MicroPython** : c'est normal sur une carte neuve ou qui contenait un programme Arduino. L'installation prend moins d'une minute depuis le navigateur (sauvegarder d'abord ses fichiers si la carte a déjà servi).

Les autres problèmes, classés par symptôme, sont dans la page [Dépannage](./software/preparer/depannage.md).

## Et ensuite ? {#et-ensuite}

Le premier programme tourne ? La suite s'apprend dans l'ordre, en programmes courts : la LED, les boutons, le son, l'écran, puis les capteurs et les premiers montages.

- **Continuer en blocs** : [Apprendre](./software/blocs/apprendre/index.md)
- **Continuer en MicroPython** : [Apprendre](./software/micropython/apprendre/index.md), avec les bases de Python
- **Continuer en Arduino** : [Apprendre](./software/arduino/apprendre/index.md)

Pour essayer autre chose tout de suite, choisir une photo :

<AccueilGalerie photos={photosSuite} />

La page [Programmation](./software/index.md) présente tout le reste : une page par composant, des projets et des parcours sur plusieurs séances. Pour préparer une séance, voir [Pour la classe](./software/pour-la-classe/index.md).
