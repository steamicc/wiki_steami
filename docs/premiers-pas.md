---
title: Premiers pas
description: Brancher la carte STeaMi, choisir comment la programmer (blocs, MicroPython ou Arduino) et lancer un premier programme en cinq minutes.
---

import { AccueilCartes, AccueilEtapes, AccueilGalerie } from '@site/src/components/AccueilSection';

export const etapes = [
{
titre: 'Vérifier le matériel',
texte: 'Une carte STeaMi, un câble USB de données et un ordinateur avec Chrome ou Edge.',
lien: '/docs/premiers-pas#ce-quil-faut',
},
{
titre: 'Choisir son langage',
texte: 'Blocs avec Vittascience, MicroPython ou Arduino (C++) selon le niveau et le projet.',
lien: '/docs/premiers-pas#choisir-un-premier-essai',
},
{
titre: 'Lancer le premier programme',
texte: 'Brancher la carte en USB et afficher la température à l’écran en cinq minutes.',
lien: '/docs/software/blocs/premier-essai',
},
];

export const cartesEssai = [
{
titre: 'Blocs avec Vittascience',
texte:
'Pour débuter dès le collège, sans rien installer : assembler des blocs dans le navigateur, tester dans le simulateur et voir le code Python à côté.',
image: '/img/software/blocs/premier-programme.png',
alt: 'Un programme en blocs : répéter indéfiniment, effacer l’écran, dessiner le titre Bonjour et la température, attendre 1 seconde',
lien: '/docs/software/blocs/premier-essai',
},
{
titre: 'MicroPython',
texte:
'Pour programmer en Python (lycée, études, projets) : lire un programme et le lancer directement depuis le wiki avec le bouton Essayer sur la carte.',
image: '/img/software/micropython/accueil-micropython.png',
alt: 'Un programme MicroPython qui importe Humidity, Pressure et Temperature de la bibliothèque steami, puis démarre les trois capteurs',
lien: '/docs/software/micropython/premier-essai',
},
{
titre: 'Arduino (C++)',
texte:
'Pour les projets C++ et les makers : téléverser un premier exemple déjà compilé depuis le wiki, puis développer avec Arduino IDE, PlatformIO ou un Codespace.',
image: '/img/software/arduino/accueil-arduino-ide.png',
alt: 'Un croquis dans l’Arduino IDE, carte STeaMi Board choisie, qui fait clignoter la LED en rouge, vert puis bleu',
lien: '/docs/software/arduino/premier-essai',
},
];

export const photosSuite = [
{
titre: "Une jauge d'humidité",
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-jauge-v1c.png',
alt: "L'écran rond affiche une jauge d'humidité graduée de 0 à 100, à 25,1 %",
lien: '/docs/software/micropython/ecran#jauge',
},
{
titre: 'Une boussole',
sousTitre: 'Capteurs',
image: '/img/software/blocs/boussole-cap-v1c.png',
alt: "L'écran rond affiche une rose des vents graduée N, E, S, W et son aiguille",
lien: '/docs/software/blocs/capteurs/boussole',
},
{
titre: 'Un graphe en direct',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-graphe-v1c.png',
alt: "L'écran rond affiche le titre Pression, la dernière valeur et la courbe des mesures",
lien: '/docs/software/micropython/ecran#graphe',
},
{
titre: 'Des visages',
sousTitre: 'Écran',
image: '/img/software/micropython/jumelles/ecran-face-gallery-v1c.png',
alt: "L'écran rond affiche un visage souriant en gros pixels",
lien: '/docs/software/micropython/ecran#visages',
},
];

# Premiers pas avec STeaMi

En cinq minutes, la carte STeaMi s'allume et exécute un premier programme qui mesure la température et l'affiche à l'écran — directement depuis le navigateur, sans logiciel à installer sur l'ordinateur.

:::tip Pas de carte sous la main ?

Le [simulateur de Vittascience](./software/blocs/outils/simulateur.md) permet d'assembler et d'exécuter un programme en blocs sur une carte STeaMi virtuelle, dans n'importe quel navigateur.

:::

<AccueilEtapes etapes={etapes} />

## Ce qu'il faut avant de brancher {#ce-quil-faut}

- **Une carte STeaMi** : le port USB se trouve tout en haut de la partie ronde (**USB-C** sur la V1c, **micro-USB** sur les V1a et V1b).
- **Un câble USB qui transporte les données** : attention, certains câbles de charge ne transmettent pas de données. Quand la carte est bien branchée, elle s'allume et un lecteur nommé **`STEAMI`** apparaît sur l'ordinateur (inutile de l'ouvrir).
- **Un ordinateur avec Chrome ou Edge** : ces deux navigateurs communiquent directement avec la carte par USB, sans rien installer. Avec Firefox ou Safari, le simulateur fonctionne normalement et chaque guide indique l'alternative pour envoyer un programme sur la carte (Thonny, `mpremote` ou glisser-déposer sur le lecteur `STEAMI`).

:::note Sous Linux

Windows et macOS n'ont besoin d'aucun pilote. Sous Linux, une règle `udev` (à installer une seule fois) donne au navigateur l'accès à la carte : voir [Linux : accès à la carte](./software/linux-udev.md).

:::

## Choisir un premier essai {#choisir-un-premier-essai}

Les trois parcours ci-dessous réalisent la même première expérience : lire la température de la carte et l'afficher. Ils s'appuient sur les mêmes capteurs et le même écran rond — il est donc facile de commencer en blocs, puis de passer au Python ou au C++ par la suite.

<AccueilCartes cartes={cartesEssai} />

| Parcours                                                   | Idéal pour                     | Outil utilisé                                | Installation sur l'ordinateur |
| ---------------------------------------------------------- | ------------------------------ | -------------------------------------------- | ----------------------------- |
| [**Blocs**](./software/blocs/premier-essai.md)             | Collège, découverte, ateliers  | Navigateur (`vittascience.steami.cc`)        | Aucune                        |
| [**MicroPython**](./software/micropython/premier-essai.md) | Lycée, initiation Python, ExAO | Navigateur (bouton **Essayer sur la carte**) | Aucune                        |
| [**Arduino (C++)**](./software/arduino/premier-essai.md)   | Projets avancés, makers, C++   | Navigateur, Arduino IDE ou PlatformIO        | Aucune pour le premier essai  |

## Essayer sans carte {#essayer-sans-carte}

Le [simulateur de Vittascience](./software/blocs/outils/simulateur.md) exécute le programme directement dans le navigateur sur une carte dessinée à l'écran. Il fonctionne dans tous les navigateurs et permet de préparer une séance en classe ou de vérifier un programme avant de brancher la carte.

![Le simulateur de Vittascience affichant la carte STeaMi avec « Bonjour 20 °C » à l'écran et le curseur du capteur de température](/img/software/blocs/outils-simulateur.png)

- **Tester immédiatement** : choisir sa révision de carte (V1c par défaut) et lancer le programme en un clic.
- **Faire varier les capteurs** : déplacer le curseur de température, d'humidité, de distance ou de son pour observer la réaction de l'écran.
- **Avancer pas à pas** : suivre quel bloc s'exécute et inspecter la valeur des variables.

## Repérer les éléments de la carte {#reperer-les-elements-de-la-carte}

<div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', margin: '1rem 0 1.5rem' }}>
  <img
    src="/img/software/carte-v1c-dessus.webp"
    alt="Photo de la face avant d'une carte STeaMi V1c allumée avec des yeux souriants sur l'écran rond"
    style={{ width: '200px', maxWidth: '100%', height: 'auto', flex: '0 0 auto', margin: '0 auto' }}
  />
  <div style={{ flex: '1 1 280px' }}>
    <ul>
      <li><strong>En haut</strong> : le port USB (alimentation et programmation) et les voyants d'état.</li>
      <li><strong>Au centre</strong> : l'écran rond pour afficher mesures, textes, graphiques et visages.</li>
      <li><strong>Autour de l'écran</strong> : les capteurs intégrés (température, humidité, pression, distance, mouvement, boussole, microphone).</li>
      <li><strong>En bas</strong> : la croix directionnelle, les boutons <strong>Menu</strong>, <strong>A</strong> et <strong>B</strong>, la LED RGB, le buzzer et le connecteur doré compatible micro:bit.</li>
      <li><strong>À l'arrière</strong> : la batterie rechargeable par USB (une journée d'autonomie), le bouton <strong>Reset</strong> et les connecteurs d'extension I2C.</li>
    </ul>
  </div>
</div>

### Reconnaître sa version en un coup d'œil

Les programmes du wiki fonctionnent sur toutes les versions de la carte. Deux repères suffisent pour identifier la vôtre :

| Repère          | V1a et V1b                     | V1c     |
| --------------- | ------------------------------ | ------- |
| Port USB        | Micro-USB                      | USB-C   |
| Écran rond      | Monochrome (niveaux de gris)   | Couleur |
| Circuit imprimé | Vert (V1a) ou noir (V1b série) | Noir    |

Pour aller plus loin : [Vue d'ensemble de la carte](./overview/index.md), [Brochage et connecteurs](./overview/pinout.md) et [Révisions de la carte](./hardware/revisions.md#identifier-sa-version).

## En cas de blocage {#en-cas-de-blocage}

- **Le lecteur `STEAMI` n'apparaît pas au branchement** : essayer un autre câble USB (un câble uniquement destiné à la charge ne fonctionne pas) ou un autre port USB.
- **Le navigateur ne propose pas la carte** : vérifier que la page est ouverte dans **Chrome** ou **Edge**. Sous Linux, vérifier que la [règle udev](./software/linux-udev.md) est installée.
- **La carte ne répond pas ou paraît occupée** : fermer Thonny, `mpremote` ou tout autre onglet connecté à la carte, puis appuyer sur le bouton **Reset** à l'arrière.
- **Un encart propose d'installer MicroPython** : c'est normal sur une carte neuve ou qui contenait un programme Arduino. L'installation prend moins d'une minute depuis le navigateur (sauvegarder d'abord ses fichiers si la carte a déjà servi).

## Et ensuite ? {#et-ensuite}

Une fois le premier programme lancé, voici quelques pistes pour continuer à explorer la carte :

<AccueilGalerie photos={photosSuite} />

- [Programmation](./software/index.md) : retrouver tous les guides par capteur, écran, boutons et Bluetooth.
- [Des blocs au code](./software/blocs/avance.md) : comprendre comment passer des blocs Vittascience au MicroPython.
- [Activités](./software/micropython/activites/index.md) et [fiches pédagogiques du Wiki@LAB](https://wiki.labaixbidouille.com/projets/inovmicro-exao) : expériences ExAO, jeux, sonomètre, robot et communication sans fil.
