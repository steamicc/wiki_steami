---
title: Lire la charge, la tension et le courant
sidebar_position: 1
description: "La charge sur une jauge à l'écran, la tension dans la console."
---

<!-- cspell:ignore activites projets -->

# Lire la charge, la tension et le courant

Ce programme montre la charge sur une jauge à l'écran. Toutes les 2 secondes, il écrit aussi dans la console la tension, puis si la batterie est en charge. Le courant se lit avec le bloc **[BQ27441] état de charge (%)**, choix **courant moyen (mA)** :

<Blocs sample="batterie/niveau" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Batterie, afficher la jauge de l'état de charge en % de 0 à 100, actualiser l'écran, écrire la tension en V dans la console, écrire en charge dans la console, attendre 2 secondes" />

Batterie pleine et câble USB branché :

![Écran rond de 240 pixels d'une V1c : Batterie en titre, une jauge circulaire remplie de 0 à 100](/img/software/blocs/batterie-charge-v1c.webp)

La console écrit la tension en volts, puis `False` : la batterie pleine ne charge plus.

```text
4.162
False
```
