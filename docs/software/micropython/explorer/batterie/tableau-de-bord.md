---
title: Un tableau de bord de charge
sidebar_position: 3
description: "Charge, courant et temps restant sur l'écran."
---

<!-- cspell:ignore activites projets etat duree -->

# Un tableau de bord de charge

![Un pilote à lunettes tient le volant derrière un tableau de bord : un cadran, une barre et un sablier](/img/software/explorer/batterie-tableau-de-bord-banniere.webp)

Ce programme montre à l'écran l'état de la batterie, sa charge, son courant et le temps restant, et les écrit chaque seconde dans la console.

**Matériel** : la carte et sa batterie.

Sans batterie, l'exemple écrit `BQ27441 absent : vérifier le câblage.`, affiche `Batterie` en haut de l'écran et `Pas de jauge` en rouge au centre, puis s'arrête.

```python file=.external/micropython-steami-sample/examples/bq27441/charging-monitor/main.py

```

**Dossier** : <LienSample id="bq27441/charging-monitor" />.

## Essayer

[![Quatre écrans : En charge et Plein, barre verte, câble USB branché ; Sur batterie, barre jaune, câble débranché ; Sur batterie à 20 % ou moins, barre rouge](/img/diagrams/batterie-tableau-de-bord.svg)](pathname:///img/diagrams/batterie-tableau-de-bord.svg)

1. Batterie et câble USB branchés, enregistrer le programme en `main.py` et redémarrer la carte : l'écran affiche `En charge` et une barre verte, ou `Plein` si la batterie est pleine. `En charge` se voit mieux avec une batterie entamée.
2. Débrancher le câble USB : le programme continue sur la batterie, sans console. Après quelques secondes, le temps que le courant moyen suive, l'écran affiche `Sur batterie`, une barre jaune, un courant négatif et `vide` suivi du temps restant.
3. Rebrancher le câble : la barre redevient verte et le courant positif. Avec une batterie pleine, le courant reste en principe près de zéro et l'écran affiche `Plein`.
4. Sans carte, lancer le programme dans le [simulateur de STeaMi Python](/docs/software/micropython/outils/steami-python/simulateur/capteurs-boutons#tous-les-curseurs-et-les-gestes) : le bouton **Brancher l'USB** branche ou débranche le câble. Câble débranché, baisser le curseur **Batterie** à 20 % ou moins : la barre devient rouge.

## Ce que montre l'écran

L'écran affiche en haut l'état de la batterie, déduit du signe du courant : `En charge` quand elle se charge, `Sur batterie` quand elle se décharge, `Plein` quand le courant est presque nul et la charge à 100 %, `Repos` quand le courant est presque nul avant 100 %. Au centre, l'état de charge en grands chiffres, par exemple `82`, avec `%` en dessous, puis une barre horizontale remplie depuis la gauche en proportion de la charge : verte pendant la charge et quand la batterie est pleine, jaune sur batterie, rouge sur batterie à 20 % ou moins, gris clair au repos. En bas, deux lignes en gris foncé : le courant moyen avec son signe, par exemple `-48 mA`, et une estimation du temps restant, `plein …` avant la fin de la charge ou `vide …` avant que la batterie soit vide. La deuxième ligne reste vide quand la batterie est pleine ou au repos, ainsi qu'en charge quand la jauge ne donne pas une capacité pleine supérieure à la capacité restante. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels.

La durée s'écrit en heures et minutes, par exemple `1h25`, en minutes sous une heure, par exemple `40min`, et `>99h` au-delà de 99 heures 59 minutes. La console reçoit le même état chaque seconde, sur une ligne : par exemple `Sur batterie, 82 %, -48 mA, vide 10h40` (valeurs données pour l'exemple).

## Comment ça marche

Le programme crée l'écran et appelle `begin()` de l'écran avant de créer la jauge. Sur la V1c, l'image de l'écran occupe 28 800 octets d'un seul tenant (240 × 240 pixels, deux pixels par octet), plus faciles à obtenir tant que la mémoire n'a encore rien réservé. À chaque tour, `lire_etat()` lit le courant moyen et l'état de charge, puis classe le courant avec le seuil `COURANT_REPOS_MA` (5 mA) : au-dessus de +5 mA, la batterie se charge ; en dessous de −5 mA, elle se décharge ; entre les deux, elle est au repos. D'après le commentaire du code, ce seuil reprend la zone morte de la jauge, sous laquelle elle compte le courant comme nul. `Plein` n'est qu'un cas du repos : celui où l'état de charge atteint 100 %.

Les deux estimations divisent une capacité par le courant du moment, et le facteur `60` les donne en minutes (division entière `//`, arrondie vers le bas) :

- en charge, la capacité qui manque, `capacity_full() - capacity_remaining()`, divisée par le courant ; elle n'est calculée que si la capacité pleine dépasse la capacité restante, sinon la ligne reste vide ;
- sur batterie, la capacité restante, `capacity_remaining()`, divisée par le courant changé de signe.

Ce sont des estimations au courant du moment : quand le courant change, par exemple en fin de charge ou quand la carte consomme plus, la durée annoncée change aussi. Elles reposent sur les capacités en mAh de la jauge, et donc sur les 650 mAh écrits par le constructeur (voir [Le pilote en bref](/docs/software/micropython/reference/exemples/bq27441#le-driver-en-bref)). `formater_duree()` écrit `>99h` au-delà de 99 heures 59 minutes : à quelques mA, l'estimation se compte en jours. Le texte le plus long, `vide 99h59` (10 caractères), tient ainsi sur la ligne du bas de l'écran de 128 pixels, qui coupe les lignes plus longues.

L'affichage utilise les widgets de `Screen` (voir [Titre, valeur et barre](/docs/software/micropython/explorer/ecran/widgets/titre-valeur-barre)) : `title()` pour l'état, `value()` pour la charge et son unité, `bar()` pour la barre, puis `subtitle(current, eta)` pour les deux lignes du bas ; une ligne vide (`""`) garde sa place. `value()` et `bar()` reçoivent le même décalage vertical, `y_offset=-12`, en pixels de l'écran de 128. Le format `{:+d}` écrit le courant toujours avec son signe, `+0 mA` compris. La ligne de la console reprend le titre, la charge, le courant et, s'il y en a une, l'estimation, puis `sleep_ms(1000)` attend une seconde.

Si la jauge cesse de répondre en cours de route, la lecture lève une erreur `OSError` : le programme écrit `Lecture du BQ27441 impossible.`, affiche `Pas de jauge` à l'écran et réessaie à la seconde suivante. Il reprend l'affichage dès que la jauge répond de nouveau.

Le croquis Arduino équivalent est sur la page [Un tableau de bord de charge](/docs/software/arduino/explorer/batterie/tableau-de-bord).
