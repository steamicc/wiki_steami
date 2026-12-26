---
title: L'analyseur logique
sidebar_position: 8
description: "Voir ce que la carte STeaMi et un capteur se disent pendant une ligne du programme, avec l'analyseur logique de STeaMi Python : un premier échange I²C, dans le simulateur puis sur la carte."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore naboutit Qwiic saffiche -->

# L'analyseur logique

Un programme écrit `t.read()`, et une température arrive. Entre les deux, la carte a parlé avec un capteur. L'onglet **Analyseur logique**, sous le code, montre cette conversation, de la phrase jusqu'aux bits.

Aucune carte n'est nécessaire pour commencer : le simulateur suffit.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Les bits et les octets

L'analyseur montre des nombres. Quelques mots suffisent pour les lire :

- un **bit** vaut 0 ou 1 ;
- huit bits forment un **octet**, un nombre de 0 à 255 (voir [Compter en binaire](../../../apprendre/bases/binaire.md)). Ses bits sont numérotés de 0 à 7 : le bit 0 compte pour 1, le bit 7 pour 128 ;
- l'éditeur écrit les octets en **hexadécimal**, une écriture plus courte qui commence par **0x** : 0x76 est le nombre 118.

## Première observation : lire une température

La carte parle à ses capteurs par un **bus I²C** : deux fils partagés par tous. **SCL** porte l'horloge, qui donne le rythme. **SDA** porte les données. Chaque appareil a une **adresse**, et ne répond que si la carte l'appelle.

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

Au-dessus de la liste, l'éditeur donne la valeur obtenue : « Après la ligne 6 (1er passage) : v = 21.5 ».

Le signe ◆ marque les échanges qui ont eu lieu **pendant** la ligne observée. Les autres ont eu lieu à un autre moment du programme : ici, la préparation de la carte et du capteur. Le **pont DAPLink**, en haut de la liste, n'est pas un capteur : c'est une autre puce de la carte, où le programme lit la configuration de la carte.

## Lire un échange

Le même échange se lit à quatre niveaux :

| Niveau     | Ce qui s'affiche                                         | Ce qu'il apprend                                                  |
| ---------- | -------------------------------------------------------- | ----------------------------------------------------------------- |
| la phrase  | « La carte lit 8 octets dans le BME280 (0x76) : … »      | qui parle à qui, et de quoi                                       |
| les octets | une case par octet, entre **D** (début) et **A** (arrêt) | ce qui passe sur le fil, dans l'ordre ; ✓ : l'octet est bien reçu |
| les bits   | les huit 0 ou 1 de la case choisie                       | comment un nombre s'écrit sur un fil                              |
| le signal  | les lignes SCL et SDA                                    | à quel moment chaque bit se lit : quand SCL est à 1               |

**0x76** est l'adresse du capteur BME280, qui mesure la température, la pression et l'humidité. **0xF7** est le numéro de la première case de sa mémoire que la carte veut lire, un **registre**.

<details>
<summary>Question : pourquoi l'adresse 0x76 apparaît-elle deux fois ?</summary>

La carte fait deux choses. Elle écrit d'abord au capteur (**É**) le numéro du registre qui l'intéresse. Puis elle lit (**L**) ce que contient le capteur à partir de là. À chaque changement de sens, elle recommence par **D** et par l'adresse.

La lettre fait partie de l'octet envoyé : l'adresse 0x76 part comme 0xEC pour écrire, et comme 0xED pour lire.

</details>

:::note[Dessiné ou mesuré]

Dans le simulateur, il n'y a pas de fil. L'éditeur **dessine** le signal à partir des octets, et le dit : « Schéma dessiné à partir des octets, ce n'est pas une mesure. » Sur la carte, le signal est **mesuré** sur les vraies lignes.

:::

## Quel sous-onglet choisir

| Sous-onglet                       | Ce qu'il montre                                         | Avec                                      |
| --------------------------------- | ------------------------------------------------------- | ----------------------------------------- |
| **I²C** (cette page)              | les échanges avec les capteurs de la carte              | simulateur, carte                         |
| [**Série**](./serie.md)           | le texte envoyé à l'ordinateur par `print()`            | simulateur, carte                         |
| [**Jacdac**](./jacdac.md)         | les questions aux modules Jacdac, et leurs réponses     | simulateur, carte                         |
| [**SPI**](./spi.md)               | les octets échangés par les broches P13 à P16           | simulateur, carte                         |
| [**Réglage libre**](./broches.md) | les niveaux 0 ou 1 de quelques broches, au fil du temps | carte ; boutons A et B dans le simulateur |

Le bouton **Pas à pas**, dans le sous-onglet **I²C**, arrête le programme à chaque ligne : voir [Suivre un programme pas à pas](./pas-a-pas.md).

## Sur la carte

Le même programme s'observe sur la vraie carte :

1. [Connecter la carte](../carte.md#connecter-la-carte). Le choix passe sur **Carte**.
2. Cliquer sur la ligne `v = t.read()`, puis sur **Essayer et observer la ligne 6**.
3. Choisir un échange dans la liste.

Ce qui change :

- la liste ne contient que les échanges mesurés pendant la ligne observée. Au-dessus, l'éditeur écrit « Mesuré sur la carte · pendant la ligne 6, 1er passage », puis le nombre d'échanges ;
- sous le signal, il donne la durée réelle de l'échange ;
- l'horloge SCL n'est pas aussi régulière que sur le dessin : c'est le programme de la carte qui la fabrique, coup par coup ;
- dans une boucle, seuls les deux premiers passages par la ligne sont capturés ;
- seul le bus interne, celui des capteurs de la carte, est observé. Le connecteur Qwiic ne l'est pas.

[![Le même échange de 8 octets mesuré sur la carte : la valeur v = 24.17, 9 échanges dans la liste, les lignes SCL et SDA avec des créneaux de largeurs inégales, et la durée de l'échange, 644 µs](/img/software/steami-python/analyseur-i2c-carte.webp)](pathname:///img/software/steami-python/analyseur-i2c-carte.webp)

Sur une carte V1a ou V1b, la température vient d'un autre capteur : son nom et son adresse sont différents (voir [Révisions](../../../../../hardware/revisions.md)).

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
