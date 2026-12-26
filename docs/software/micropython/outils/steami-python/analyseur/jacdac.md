---
title: Observer le fil Jacdac
sidebar_label: Le fil Jacdac
sidebar_position: 3
description: "Voir la carte STeaMi interroger un module Jacdac, la réponse et les annonces des modules, et comprendre comment tous partagent un seul fil, dans l'analyseur logique de STeaMi Python."
---

<!-- cspell:ignore Jacdac jacdac KittenBot -->

# Observer le fil Jacdac

Un module Jacdac marche dès qu'il est branché, sans adresse à régler ni broche à choisir. Trois modules à la suite les uns des autres marchent aussi, sur un seul fil de données. Chacun se présente tout seul, et l'analyseur permet de l'entendre.

## Voir une question et sa réponse

Ce programme lit le module Light Sensor deux fois par seconde :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-lumiere/main.py

```

**Dossier** : <LienSample id="communication/jacdac-lumiere" />.

1. Ouvrir le programme dans STeaMi Python, puis cliquer sur **Ouvrir dans un nouveau projet**. Vérifier que **Simulateur** est choisi.
2. Ouvrir l'onglet **Analyseur logique**, puis le sous-onglet **Jacdac**.
3. Dans le code, cliquer sur la ligne `print('Lumière :', capteur.light_level(), '%')`, puis sur **Essayer et observer la ligne 28**. Dans l'éditeur, le programme commence par un long commentaire : cette ligne y porte donc le numéro 28. Un échange s'ajoute à chaque mesure.
4. Sous la carte dessinée, amener le curseur **Light Sensor : lumière** à 100 % : les nouveaux échanges affichent **100 %**.
5. Cliquer sur **Arrêter**, le carré, pour lire tranquillement.
6. Dans la liste, cliquer sur un échange à **50 %**, puis, à droite, sur la case **valeur** de la réponse. Les cases défilent vers la droite.

[![Le sous-onglet Jacdac : la liste des échanges avec le capteur de lumière, l'un d'eux montré par une phrase, les cases de la question et celles de la réponse, le schéma de la ligne DATA, puis les bits de la valeur 50 %, soit 0x00 0x80 ; sous la liste, le bouton Trafic de fond](/img/software/steami-python/analyseur-jacdac.webp)](pathname:///img/software/steami-python/analyseur-jacdac.webp)

- **La phrase** dit qui parle : « La carte demande sa mesure au capteur de lumière (module 82f3). Le module répond 50 %. »
- **Les cases** sont sur deux rangs, la **Question** puis la **Réponse**. Un clic sur une case dit à quoi elle sert. Leurs nombres sont écrits en hexadécimal (voir [Les bits et les octets](./index.md#les-bits-et-les-octets)).
- **Les bits** se lisent comme sur la [voie série](./serie.md) : un départ, huit bits, un arrêt.
- **Le signal** n'a qu'une ligne. Dans le simulateur, il est [dessiné, pas mesuré](./index.md#lire-un-échange).

## Un seul fil, chacun son tour

[![Quatre messages au fil du temps : une question de la carte, la réponse du Light Sensor, une annonce de la carte, une annonce du Slider ; sur le fil DATA, ils se suivent sans jamais se chevaucher](/img/diagrams/analyseur-jacdac-tour.svg)](pathname:///img/diagrams/analyseur-jacdac-tour.svg)

Le fil **DATA** fonctionne comme un canal de talkie-walkie : tout le monde entend tout, et deux voix en même temps donnent du bruit. Chacun écoute donc d'abord, puis attend un petit délai tiré au hasard avant de parler. Sans ce hasard, deux modules qui attendent le même silence risqueraient de partir ensemble.

Un message s'appelle une **trame**. Un long niveau bas l'ouvre, un autre la ferme : « je commence », « terminé ». Il est plus long que tout ce qu'un octet peut produire. Aucun octet ne peut donc l'imiter.

Contrairement au [bus I²C](./i2c.md), il n'y a pas de chef : un bouton Jacdac annonce un appui sans attendre qu'on l'interroge.

## « Je suis là » : comment un module se présente

Chaque module porte un **identifiant** de huit octets, comme un numéro de série. L'éditeur n'en montre que le début : **82f3** pour le module simulé. Deux capteurs de lumière identiques ont deux identifiants différents, et la carte ne les confond pas.

Pour se faire connaître, chaque module envoie environ toutes les demi-secondes une **annonce** : son identifiant, et la liste de ce qu'il sait faire. La carte n'a qu'à écouter. Si les annonces s'arrêtent une ou deux secondes, le module est considéré comme parti.

Sous la liste, **Trafic de fond** rassemble ces trames. L'ouvrir et cliquer sur l'une d'elles : « Le module 82f3 annonce sa présence et ses services : capteur de lumière. » La carte s'annonce aussi, sans service.

## Une trame abîmée se remarque

Un parasite, deux voix mêlées, et un 0 devient un 1. Pour le repérer, chaque trame commence par un **contrôle (CRC)**, un nombre calculé à partir de tous les octets qui suivent. Celui qui reçoit refait le calcul. Si les deux nombres diffèrent, la trame est jetée.

Le contrôle dit qu'il y a une erreur, pas où elle est : il ne répare rien. Une réponse perdue se redemande.

<details>
<summary>Question : 50 % part comme 0x00 0x80, et 100 % comme 0xFF 0xFF. Quel octet part en premier ?</summary>

L'octet de poids faible, celui qui compte le moins. Les deux octets 0x00 puis 0x80 forment le nombre 0x8000, soit 32 768. C'est environ la moitié de 0xFFFF, soit 65 535, qui veut dire 100 %.

</details>

## À essayer

Partir du programme de lumière, déjà observé.

**1. Prévoir les octets.** 100 % part comme 0xFF 0xFF, et 50 % comme 0x00 0x80. Et 25 % ? Mettre le curseur sur 25 % et comparer deux échanges : quelles autres cases ont changé ?

<details>
<summary>Réponse</summary>

**0x00 0x40** : 0x4000 est la moitié de 0x8000. Dans la réponse, le **contrôle (CRC)** change aussi, du tout au tout. Dans la question, rien ne bouge : la carte pose toujours la même, avec le même contrôle.

</details>

**2. Débrancher en pleine conversation.** Pendant que le programme tourne, cliquer sur **Débrancher**, sous **Light Sensor**. La carte va-t-elle continuer à poser sa question ?

<details>
<summary>Réponse</summary>

Quelques fois : les échanges affichent **sans réponse**. Puis les questions cessent. Dans le **Trafic de fond**, il n'y a plus de nouvelle annonce du module 82f3 : la carte le considère comme parti et ne l'interroge plus. Cliquer sur **Brancher** : les annonces reviennent, et les mesures aussi, sans relancer le programme.

</details>

## Sur la carte

1. Brancher le module Light Sensor sur le connecteur Jacdac (voir [Jacdac](../../../parcours/jacdac/index.md)), puis [connecter la carte](../carte.md#connecter-la-carte).
2. Observer la même ligne, avec **Carte** choisi. L'éditeur installe la bibliothèque `jacdac` si elle manque.

Le signal est alors **mesuré** sur la ligne DATA. L'éditeur donne aussi le délai avant la réponse du module. Seuls les deux premiers passages par la ligne sont capturés. Regarder plutôt le deuxième : le premier sert souvent à préparer le module.

Si aucun échange ne s'affiche et que la console dit « not on the Jacdac bus », vérifier le branchement du module.

Sur une V1c, une question et sa réponse ont duré 864,5 µs, dont 250,5 µs de silence avant la réponse. Ce blanc se voit sur le signal : le module attend avant de parler, comme décrit plus haut.

## Voir aussi

- [Brancher des modules Jacdac](../simulateur/connecteur-modules/modules-jacdac.md) dans le simulateur.
- [La ligne de données](../../../../../design/jacdac/ligne.md) et [les trames](../../../../../design/jacdac/trames.md) : les règles complètes, pour aller plus loin.
