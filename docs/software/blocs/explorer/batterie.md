---
title: Batterie
sidebar_position: 8
description: Lire la charge, la tension et l'état de la batterie de la carte STeaMi avec les blocs.
---

# Batterie

La jauge de batterie de la carte mesure la batterie branchée sur la carte. Sans batterie, quand la carte vit sur l'USB seul, la jauge ne répond pas et ses blocs renvoient 0. Deux blocs de **Capteurs › STeaMi** ont un menu qui choisit la mesure.

| Choix du bloc **[BQ27441] état de charge (%)** | Ce qu'il donne                         |
| ---------------------------------------------- | -------------------------------------- |
| état de charge (%)                             | de 0 à 100 %                           |
| tension (mV)                                   | autour de 4200 mV batterie pleine      |
| courant moyen (mA)                             | positif en charge, négatif en décharge |
| capacité totale (mAh), capacité restante (mAh) | l'énergie disponible                   |

| Choix du bloc **[BQ27441] tension (V)** | Ce qu'il donne                                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| tension (V)                             | autour de 4,2 V batterie pleine                                                                     |
| temps restant (min)                     | le temps avant la décharge complète, au courant du moment ; -1 quand la batterie ne se décharge pas |
| état de santé (%)                       | la capacité de la batterie comparée à celle d'une batterie neuve                                    |
| température                             | la température de la batterie, en °C                                                                |

Le bloc **[BQ27441] en charge** vaut vrai pendant la charge par le câble USB.

## Lire la charge, la tension et l'état de charge

<Blocs sample="batterie/niveau" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Batterie, afficher la jauge de l'état de charge en % de 0 à 100, actualiser l'écran, écrire la tension en V dans la console, écrire en charge dans la console, attendre 2 secondes" />

Batterie pleine et câble USB branché :

![Écran rond de 240 pixels d'une V1c : Batterie en titre, une jauge circulaire remplie de 0 à 100](/img/software/blocs/batterie-charge-v1c.webp)

La console écrit la tension en volts, puis `False` : la batterie pleine ne charge plus.

```text
4.162
False
```

## Capacité, santé et temps restant

Les autres choix des deux blocs se lisent de la même façon. Le temps restant n'a de sens que câble USB débranché, quand la carte vit sur sa batterie : branchée et pleine, elle vaut -1.

## Avec le pilote BQ27441

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote BQ27441 donne accès à ce qu'elle ne propose pas, comme le suivi détaillé de la charge et de la décharge. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote BQ27441](../../micropython/explorer/batterie.md#avec-le-pilote-bq27441).

## Voir aussi

- La même page [en MicroPython](../../micropython/explorer/batterie.md) et [en Arduino](../../arduino/explorer/batterie.md).
- [Batterie en MicroPython](../../micropython/explorer/batterie.md) : le pilote BQ27441.
