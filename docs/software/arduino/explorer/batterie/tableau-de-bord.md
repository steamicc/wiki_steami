---
title: Un tableau de bord de charge
sidebar_position: 3
description: "Charge, courant et temps restant sur l'écran."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un tableau de bord de charge

![Un pilote à lunettes tient le volant derrière un tableau de bord : un cadran, une barre et un sablier](/img/software/explorer/batterie-tableau-de-bord-banniere.webp)

Ce croquis montre à l'écran l'état de la batterie, sa charge, son courant et le temps restant, et les écrit chaque seconde dans le moniteur série.

**Matériel** : la carte et sa batterie.

Sans batterie, l'exemple écrit `BQ27441 absent : vérifier le câblage.`, affiche `Batterie` en haut de l'écran et `Pas de jauge` en rouge au centre, puis s'arrête.

```cpp file=.external/arduino-steami-sample/examples/bq27441/charging-monitor/charging-monitor.ino

```

<EssayerExemple id="bq27441/charging-monitor" source="sample" />

## Essayer

[![Quatre écrans : En charge et Plein, barre verte, câble USB branché ; Sur batterie, barre jaune, câble débranché ; Sur batterie à 20 % ou moins, barre rouge](/img/diagrams/batterie-tableau-de-bord.svg)](pathname:///img/diagrams/batterie-tableau-de-bord.svg)

1. Batterie et câble USB branchés, téléverser le croquis : l'écran affiche `En charge` et une barre verte, ou `Plein` si la batterie est pleine. `En charge` se voit mieux avec une batterie entamée.
2. Débrancher le câble USB : le moniteur série s'arrête, mais l'écran continue, la batterie alimentant la carte. Après quelques secondes, le temps que le courant moyen suive, il affiche `Sur batterie`, une barre jaune (rouge à 20 % ou moins), un courant négatif et `vide` suivi du temps restant.
3. Rebrancher le câble : la barre redevient verte et le courant positif. Avec une batterie pleine, le courant reste en principe près de zéro et l'écran affiche `Plein`.
4. Comparer le temps restant à deux moments : c'est une estimation, qui change avec le courant.

## Ce que montre l'écran

L'écran affiche en haut l'état de la batterie, déduit du signe du courant : `En charge` quand elle se charge, `Sur batterie` quand elle se décharge, `Plein` quand le courant est presque nul et la charge à 100 %, `Repos` quand le courant est presque nul avant 100 %. Au centre, l'état de charge en grands chiffres, par exemple `82`, avec `%` en dessous, puis une barre horizontale remplie depuis la gauche en proportion de la charge : verte pendant la charge et quand la batterie est pleine, jaune sur batterie, rouge sur batterie à 20 % ou moins, gris clair au repos. En bas, deux lignes en gris foncé : le courant moyen avec son signe, par exemple `-48 mA`, et une estimation du temps restant, `plein …` avant la fin de la charge ou `vide …` avant que la batterie soit vide. La deuxième ligne reste vide quand la batterie est pleine ou au repos, ainsi qu'en charge quand la jauge ne donne pas une capacité pleine supérieure à la capacité restante. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

La durée s'écrit en heures et minutes, par exemple `1h25`, en minutes sous une heure, par exemple `40min`, et `>99h` au-delà de 99 heures 59 minutes. Le moniteur série reçoit le même état chaque seconde, sur une ligne : par exemple `Sur batterie, 82 %, -48 mA, vide 10h40` (valeurs données pour l'exemple).

## Comment ça marche

Après l'attente de la liaison série (2 secondes au plus), `setup()` appelle `screen.begin()` avant de démarrer la jauge. Sur la V1c, l'image de l'écran occupe 115 200 octets d'un seul tenant (240 × 240 pixels, 2 octets par pixel), plus faciles à obtenir tant que la mémoire n'a encore rien réservé. À chaque tour, `loop()` lit le courant moyen et l'état de charge, puis `chargeState()` classe le courant avec le seuil `IDLE_CURRENT_MA` (5 mA) : au-dessus de +5 mA, la batterie se charge ; en dessous de −5 mA, elle se décharge ; entre les deux, elle est au repos. D'après le commentaire du code, ce seuil reprend la zone morte de la jauge, sous laquelle elle compte le courant comme nul. `Plein` n'est qu'un cas du repos : celui où l'état de charge atteint 100 %.

Les deux estimations divisent une capacité par le courant du moment, et le facteur `60` les donne en minutes (division entière, arrondie vers le bas) :

- en charge, la capacité qui manque, `capacityFull() - capacityRemaining()`, divisée par le courant ; elle n'est calculée que si la capacité pleine dépasse la capacité restante, sinon la ligne reste vide ;
- sur batterie, la capacité restante, `capacityRemaining()`, divisée par le courant changé de signe.

Ce sont des estimations au courant du moment : quand le courant change, par exemple en fin de charge ou quand la carte consomme plus, la durée annoncée change aussi. Elles reposent sur les capacités en mAh de la jauge, et donc sur les 650 mAh écrits par `begin()` (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/bq27441#le-driver-en-bref)). `formatDuration()` écrit `>99h` au-delà de 99 heures 59 minutes : à quelques mA, l'estimation se compte en jours. Le texte le plus long, `vide 99h59` (10 caractères), tient ainsi sur la ligne du bas de l'écran de 128 pixels, qui coupe les lignes plus longues.

L'affichage reprend la disposition de [ScreenBattery](/docs/software/arduino/reference/exemples/steami-board/ecran/batterie) : `value()` et `bar()` avec le même décalage vertical, `-12`, puis `subtitle(current, eta)` pour les deux lignes du bas ; une ligne vide (`""`) garde sa place. Dans `snprintf()`, `%+d` écrit le courant toujours avec son signe, `+0 mA` compris. La ligne de la console reprend le titre, la charge, le courant et, s'il y en a une, l'estimation, puis `delay(1000)` attend une seconde.

Si la jauge cesse de répondre en cours de route, ses lectures renvoient `0` : l'écran affiche alors `Repos`, `0` et `+0 mA`.
