---
title: L'analyseur logique
sidebar_position: 8
description: "Voir ce que la carte STeaMi et ses capteurs se disent pendant une ligne du programme : une première observation, puis les bus I²C, série, Jacdac et SPI comparés, avec l'analyseur logique de STeaMi Python."
---

import TOCInline from '@theme/TOCInline';
import { AccueilCartes } from '@site/src/components/AccueilSection';

export const vues = [
{
titre: 'Le bus I²C',
texte: 'Deux fils pour presque tous les capteurs. La carte appelle : pourquoi un seul répond-il ?',
image: '/img/software/steami-python/analyseur-vignette-i2c.webp',
alt: "Quatre puces dessinées, debout sur les deux mêmes fils : l'une répond, les trois autres se taisent",
lien: '/docs/software/micropython/outils/steami-python/analyseur/i2c',
},
{
titre: 'La voie série',
texte: "Le texte d'un print() part vers l'ordinateur, lettre par lettre, sans fil d'horloge.",
image: '/img/software/steami-python/analyseur-vignette-serie.webp',
alt: 'Une puce envoie à un ordinateur une file de dix petits blocs, sur un seul fil',
lien: '/docs/software/micropython/outils/steami-python/analyseur/serie',
},
{
titre: 'Le fil Jacdac',
texte: 'Un seul fil pour tous les modules. Chacun se présente, puis parle à son tour.',
image: '/img/software/steami-python/analyseur-vignette-jacdac.webp',
alt: 'Quatre modules différents sur un même fil : un seul parle dans un talkie-walkie, les autres écoutent',
lien: '/docs/software/micropython/outils/steami-python/analyseur/jacdac',
},
{
titre: 'Le bus SPI',
texte: "Impossible d'envoyer un octet sans en recevoir un. À voir sur les broches P13 à P16.",
image: '/img/software/steami-python/analyseur-vignette-spi.webp',
alt: "Deux puces se font face et font tourner un anneau de perles : ce qui part de l'une arrive chez l'autre, dans les deux sens à la fois",
lien: '/docs/software/micropython/outils/steami-python/analyseur/spi',
},
{
titre: 'Les broches',
texte: 'Zéro ou un, au fil du temps : à quoi ressemble un appui sur un bouton ? Sous-onglet Réglage libre.',
image: '/img/software/steami-python/analyseur-vignette-broches.webp',
alt: 'Une puce appuie sur un bouton, une autre regarde à la loupe la ligne qui descend',
lien: '/docs/software/micropython/outils/steami-python/analyseur/broches',
},
{
titre: 'Pas à pas',
texte: 'Arrêter le programme à chaque ligne et regarder ce qui vient de changer, dans le simulateur.',
image: '/img/software/steami-python/analyseur-vignette-pas-a-pas.webp',
alt: "Une puce arrêtée sur une ligne de code, qu'elle regarde à la loupe",
lien: '/docs/software/micropython/outils/steami-python/analyseur/pas-a-pas',
},
];

<!-- cspell:ignore illustree naboutit Qwiic saffiche -->

# L'analyseur logique

Un programme écrit `t.read()`, et 21,5 °C arrive. D'où vient ce nombre ? Pas du microcontrôleur, qui exécute le programme : la température est mesurée par une autre puce, posée ailleurs sur la carte. Le microcontrôleur lui a donc posé une question, et cette puce a répondu.

La réponse passe en moins d'une milliseconde, sur deux pistes de cuivre, et rien ne se voit. L'onglet **Analyseur logique**, sous le code, montre cette conversation : d'abord en français, puis bit par bit. Aucune carte n'est nécessaire pour commencer : le simulateur suffit.

![Deux puces dessinées se parlent par un fil ; une grande loupe posée sur le fil montre huit perles, pleines ou vides, et une troisième puce les regarde avec curiosité](/img/software/steami-python/analyseur-banniere.webp)

## Que veut-on observer ?

Première visite ? Commencer par [lire une température](#première-observation--lire-une-température), puis revenir choisir ici.

<AccueilCartes cartes={vues} illustree />

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Première observation : lire une température

```python run
from steami import Temperature

t = Temperature()
t.begin()

v = t.read()
print("temp:", v)
```

1. Ouvrir le programme dans STeaMi Python et vérifier que **Simulateur** est choisi.
2. Ouvrir l'onglet **Analyseur logique**. Le sous-onglet **I²C** est déjà choisi.
3. Dans le code, cliquer sur la ligne `v = t.read()`.
4. Cliquer sur **Essayer et observer la ligne 6**. Le programme se lance, et la liste des échanges se remplit.
5. Dans la liste, cliquer sur le dernier échange : **BME280 → carte**, **8 octets**.
6. À droite, cliquer sur la case **0x76 É**, juste après **D** : ses bits s'affichent.

Le panneau est petit : tirer son bord vers le haut, ou cliquer sur **Agrandir le panneau du bas**. Sur cette page et les suivantes, un clic sur une image l'ouvre en grand.

[![Le sous-onglet I²C après l'observation de la ligne 6 : la valeur v = 21.5, la liste des échanges, et l'échange de 8 octets avec le BME280, montré par une phrase, des cases, le schéma des lignes SCL et SDA, puis les bits de l'octet d'adresse 0xEC](/img/software/steami-python/analyseur-i2c.webp)](pathname:///img/software/steami-python/analyseur-i2c.webp)

Au-dessus de la liste, l'éditeur donne la valeur obtenue : « Après la ligne 6 (1er passage) : v = 21.5 ». Le signe ◆ marque les échanges qui ont eu lieu **pendant** la ligne observée. Il y en a plusieurs : pour une seule température, la carte vérifie des réglages, lance une mesure et attend qu'elle soit finie. Les échanges sans ◆ datent d'un autre moment, ici la préparation de la carte et du capteur.

## Les bits et les octets

Vu par l'analyseur, un fil n'a que deux états : en haut (1) ou en bas (0). Températures, textes et images passent tous par là. Trois mots suffisent pour lire l'analyseur :

- un **bit** vaut 0 ou 1 ;
- huit bits forment un **octet**, un nombre de 0 à 255 (voir [Compter en binaire](../../../apprendre/bases/binaire.md)). Ses bits sont numérotés de 0 à 7 : le bit 0 compte pour 1, le bit 7 pour 128 ;
- l'éditeur écrit les octets en **hexadécimal**, une écriture plus courte qui commence par **0x** : 0x76 est le nombre 118. Deux signes suffisent alors pour n'importe quel octet, de 0x00 à 0xFF.

## Lire un échange

Le même échange se lit à quatre niveaux, du plus lisible au plus proche du fil :

| Niveau     | Ce qui s'affiche                                         | Ce qu'il apprend                                                  |
| ---------- | -------------------------------------------------------- | ----------------------------------------------------------------- |
| la phrase  | « La carte lit 8 octets dans le BME280 (0x76) : … »      | qui parle à qui, et de quoi                                       |
| les octets | une case par octet, entre **D** (début) et **A** (arrêt) | ce qui passe sur le fil, dans l'ordre ; ✓ : l'octet est bien reçu |
| les bits   | les huit 0 ou 1 de la case choisie                       | comment un nombre s'écrit sur un fil                              |
| le signal  | deux lignes : SCL, l'horloge, et SDA, les données        | à quel moment chaque bit se lit : quand SCL est à 1               |

Ce que veulent dire **0x76** et les autres cases est raconté dans [Le bus I²C](./i2c.md).

:::note[Dessiné ou mesuré]

Dans le simulateur, il n'y a pas de fil. L'éditeur **dessine** le signal à partir des octets, et le dit : « Schéma dessiné à partir des octets, ce n'est pas une mesure. » Sur la carte, le signal est **mesuré** sur les vraies lignes.

:::

## Quatre bus, quatre façons de se parler

Un **bus** est un ensemble de fils, avec une règle du jeu pour s'en servir. Pourquoi quatre règles, et pas une seule ? Parce qu'il faut choisir : peu de fils, beaucoup de vitesse, ou beaucoup d'appareils faciles à brancher.

| Bus                   | Sur la STeaMi                  | Fils de signal       | Le rythme          |
| --------------------- | ------------------------------ | -------------------- | ------------------ |
| [I²C](./i2c.md)       | presque tous les capteurs      | 2 pour tous          | donné par la carte |
| [Série](./serie.md)   | le texte vers l'ordinateur     | 1 par sens           | convenu d'avance   |
| [Jacdac](./jacdac.md) | les modules Jacdac             | 1 pour tous          | convenu d'avance   |
| [SPI](./spi.md)       | l'écran, les broches P13 à P16 | 3, plus 1 par module | donné par la carte |

Quand plusieurs appareils partagent les mêmes fils, il faut dire à qui l'on parle. L'I²C appelle chaque puce par son **adresse**, Jacdac reconnaît chaque module à son **identifiant**, et le SPI tire un fil de plus vers chaque module. La voie série n'a pas ce souci : il n'y a qu'un appareil en face.

Dernière différence : l'**accusé de réception**, un signe du destinataire qui veut dire « bien reçu ». Sans lui, celui qui parle ne sait pas s'il a été entendu. L'I²C en prévoit un pour chaque octet, Jacdac seulement s'il est demandé. La voie série et le SPI n'en ont pas.

## Sur la carte

Le signal des vrais fils s'observe de la même façon :

1. [Connecter la carte](../carte.md#connecter-la-carte). Le choix passe sur **Carte**.
2. Cliquer sur la ligne `v = t.read()`, puis sur **Essayer et observer la ligne 6**.
3. Choisir un échange dans la liste.

La liste ne contient alors que ce qui a été mesuré pendant la ligne observée. Dans une boucle, seuls les deux premiers passages par la ligne sont capturés. La page de chaque bus montre ce qui change encore.

## Quand rien ne s'affiche

| Message                                                                | Solution                                                                                                                                                                           |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| « Aucune instruction à observer à partir de cette ligne. »             | Le curseur est après la fin du programme : cliquer sur une ligne de code                                                                                                           |
| « Seules les lignes de main.py s'observent. »                          | Ouvrir l'onglet **main.py**                                                                                                                                                        |
| « Choisir « Ouvrir dans un nouveau projet » pour observer une ligne… » | C'est l'aperçu d'un exemple : cliquer sur **Ouvrir dans un nouveau projet**                                                                                                        |
| « Aucun échange I²C pendant la ligne … »                               | Dans le simulateur, la ligne n'a rien demandé à un capteur : en observer une autre. Le message est le même si la ligne n'a pas été exécutée : vérifier la condition qui la précède |
| « Aucun échange sur le bus I²C interne pendant la ligne … »            | Sur la carte, la ligne n'a rien demandé à un capteur de la carte : en observer une autre                                                                                           |
| « Le programme n'est pas passé par la ligne … »                        | Sur la carte, la ligne n'a pas été exécutée : vérifier la condition qui la précède                                                                                                 |

<span id="première-capture--le-bouton-a" /><span id="les-réglages" /><span id="lire-et-mesurer" /><span id="quand-la-capture-naboutit-pas" />Pour les captures de broches, voir [Quand la capture n'aboutit pas](./broches.md#quand-la-capture-naboutit-pas).

## Voir aussi

- [Bus I2C](../../../explorer/broches/i2c/index.md) : les bus de la carte et leurs broches.
- [Observer et corriger un programme](../simulateur/observer.md) : la courbe, les boutons et les curseurs.
