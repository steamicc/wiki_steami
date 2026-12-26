---
title: Avec le pilote BQ27441
sidebar_position: 6
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

<!-- cspell:ignore activites projets -->

# Avec le pilote BQ27441

Le pilote BQ27441 lit la jauge directement, sans passer par `Battery`. Ce programme écrit toutes les 10 secondes la charge, la tension, le courant et les capacités.

Le programme de cette page vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](/docs/software/micropython/reference/capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/bq27441/examples/fuel_gauge.py

```

## Essayer

[![Entre la batterie et la carte, une résistance permet à la jauge BQ27441 de mesurer le courant ; elle mesure aussi la tension, et en déduit la charge. Le pilote sait de plus noter la capacité de la batterie, lire la puissance et régler des seuils](/img/diagrams/batterie-pilote.svg)](pathname:///img/diagrams/batterie-pilote.svg)

1. Batterie et câble USB branchés, lancer le programme : `Fuel Gauge Test` s'écrit, puis cinq lignes toutes les 10 secondes : la charge (`State of Charge:`), la tension (`Battery Voltage:`), le courant moyen (`Average Current:`), la capacité pleine (`Full Capacity:`) et la capacité restante (`Remaining Capacity:`).
2. Regarder le courant : il est positif pendant la charge, proche de 0 avec une batterie pleine.
3. Lire la capacité écrite sur la batterie. Si elle n'est pas de 650 mAh, la donner au pilote dans une copie du programme, par exemple `fg = BQ27441(i2c, capacity_mAh=1000)`. Relancer le programme d'origine remet 650 mAh.

## Comment ça marche

Sans batterie, la jauge n'est pas sur le bus I²C : le constructeur lève une erreur `OSError` qui demande de brancher une batterie. Le constructeur indique à la jauge la capacité de la batterie, 650 mAh par défaut ; pour une autre batterie, la passer en paramètre : `BQ27441(i2c, capacity_mAh=1000)`.

D'autres programmes utilisent ce pilote :

- [Une alarme de batterie faible](/docs/software/micropython/explorer/batterie/alarme) ;
- [Un tableau de bord de charge](/docs/software/micropython/explorer/batterie/tableau-de-bord) ;
- [Un journal de la batterie](/docs/software/micropython/explorer/batterie/journal), qui **modifie la carte** ;
- [Le Tamagotchi de la batterie](/docs/software/micropython/projets/objets/tamagotchi), un petit personnage qui vit selon la charge.

Exemples à essayer sur la carte : [Exemples BQ27441](/docs/software/micropython/reference/exemples/bq27441).
