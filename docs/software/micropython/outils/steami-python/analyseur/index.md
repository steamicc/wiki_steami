---
title: L'analyseur logique
sidebar_position: 8
description: "Voir ce que la carte STeaMi et ses capteurs se disent pendant une ligne du programme : une première observation, puis les bus I²C, série, Jacdac et SPI comparés, avec l'analyseur logique de STeaMi Python."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore naboutit Qwiic saffiche -->

# L'analyseur logique

Un programme écrit `t.read()`, et 21,5 °C arrive. D'où vient ce nombre ? Pas du microcontrôleur, qui exécute le programme : la température est mesurée par une autre puce, posée ailleurs sur la carte. Il a donc fallu la lui demander, et elle a répondu.

La réponse passe en moins d'une milliseconde, sur deux fils de cuivre. Elle est invisible, et une nouvelle part à chaque lecture. L'onglet **Analyseur logique**, sous le code, permet de suivre la conversation, de la phrase jusqu'aux bits. Aucune carte n'est nécessaire pour commencer : le simulateur suffit.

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
5. Dans la liste, cliquer sur la dernière ligne : **BME280 → carte**, **8 octets**.
6. À droite, cliquer sur la case **0x76 É**, juste après **D** : ses bits s'affichent.

Le panneau est petit : tirer son bord vers le haut, ou cliquer sur **Agrandir le panneau du bas**. Sur cette page et les suivantes, un clic sur une image l'ouvre en grand.

[![Le sous-onglet I²C après l'observation de la ligne 6 : la valeur v = 21.5, la liste des échanges, et l'échange de 8 octets avec le BME280, montré par une phrase, des cases, le schéma des lignes SCL et SDA, puis les bits de l'octet d'adresse 0xEC](/img/software/steami-python/analyseur-i2c.webp)](pathname:///img/software/steami-python/analyseur-i2c.webp)

Au-dessus de la liste, l'éditeur donne la valeur obtenue : « Après la ligne 6 (1er passage) : v = 21.5 ». Le signe ◆ marque les échanges qui ont eu lieu **pendant** la ligne observée. Il y en a plusieurs : pour une seule température, la carte vérifie des réglages, lance une mesure et attend qu'elle soit finie. Les échanges sans ◆ datent d'un autre moment, ici la préparation de la carte et du capteur.

## Les bits et les octets

Sur un fil, une puce ne sait faire que deux choses : mettre la ligne en haut (1) ou en bas (0). Températures, textes et images passent tous par là. Trois mots suffisent pour lire l'analyseur :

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
| le signal  | les lignes SCL et SDA                                    | à quel moment chaque bit se lit : quand SCL est à 1               |

Ce que veulent dire **0x76** et les autres cases est raconté dans [Le bus I²C](./i2c.md).

:::note[Dessiné ou mesuré]

Dans le simulateur, il n'y a pas de fil. L'éditeur **dessine** le signal à partir des octets, et le dit : « Schéma dessiné à partir des octets, ce n'est pas une mesure. » Sur la carte, le signal est **mesuré** sur les vraies lignes.

:::

## Quatre bus, quatre façons de se parler

Un **bus** est un ensemble de fils, avec une règle du jeu pour s'en servir. Pourquoi quatre règles, et pas une seule ? Parce qu'il faut choisir : peu de fils, beaucoup de vitesse, ou beaucoup d'appareils faciles à brancher.

|                             | [I²C](./i2c.md)       | [Série](./serie.md)  | [Jacdac](./jacdac.md)      | [SPI](./spi.md)              |
| --------------------------- | --------------------- | -------------------- | -------------------------- | ---------------------------- |
| Fils de signal              | 2 pour tous           | 1 par sens           | 1 pour tous                | 3, plus 1 par module         |
| Qui donne le rythme ?       | la carte, sur SCL     | une vitesse convenue | une vitesse convenue       | la carte, sur SCK            |
| Comment viser un appareil ? | par son adresse       | un seul en face      | par son identifiant        | par son fil de sélection     |
| Accusé de réception ?       | après chaque octet    | non                  | seulement s'il est demandé | non                          |
| Où, sur la STeaMi ?         | les capteurs internes | vers l'ordinateur    | le connecteur Jacdac       | l'écran, les broches P13-P16 |

Un **accusé de réception** est un signe du destinataire : « bien reçu ». Sans lui, celui qui parle ne sait pas s'il a été entendu.

## Quel sous-onglet choisir

| Sous-onglet                       | Ce qu'il montre                                         | Avec                                      |
| --------------------------------- | ------------------------------------------------------- | ----------------------------------------- |
| [**I²C**](./i2c.md)               | les échanges avec les capteurs de la carte              | simulateur, carte                         |
| [**Série**](./serie.md)           | le texte envoyé à l'ordinateur par `print()`            | simulateur, carte                         |
| [**Jacdac**](./jacdac.md)         | les questions aux modules Jacdac, et leurs réponses     | simulateur, carte                         |
| [**SPI**](./spi.md)               | les octets échangés par les broches P13 à P16           | simulateur, carte                         |
| [**Réglage libre**](./broches.md) | les niveaux 0 ou 1 de quelques broches, au fil du temps | carte ; boutons A et B dans le simulateur |

Le bouton **Pas à pas**, dans le sous-onglet **I²C**, arrête le programme à chaque ligne : voir [Suivre un programme pas à pas](./pas-a-pas.md).

## Sur la carte

Les vraies lignes s'observent de la même façon :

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
