---
title: Observer et corriger un programme
sidebar_position: 2
description: "Tracer une courbe, voir les échanges avec un capteur et le signal d'un bouton, trouver une erreur avec les curseurs, dans le simulateur de l'éditeur STeaMi Python."
---

import TOCInline from '@theme/TOCInline';

# Observer et corriger un programme

Le simulateur aide à comprendre ce que fait un programme : la courbe montre une mesure au fil du temps, l'analyseur logique montre un échange avec un capteur ou le signal d'un bouton, et les curseurs rejouent chaque cas.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Dessiner une courbe avec le curseur

Le [programme de la serre](./index.md#lancer-un-premier-programme) écrit la température avec `print()` : l'éditeur peut la tracer.

1. Ouvrir ce programme dans STeaMi Python, cliquer sur **Essayer**, puis ouvrir l'onglet **Courbes**, sous le code.
2. Choisir **10 s**, puis faire monter et descendre lentement le curseur **Température**.

![Le programme de la serre dans le simulateur : la courbe temp monte de 21,5 à 29 °C, descend à 17 °C puis remonte à 26,5 °C, en suivant le curseur ; la carte affiche 26.5 C et sa LED est rouge](/img/software/steami-python/simulateur-courbe.webp)

La courbe montre à quel moment le seuil est franchi. Elle s'enregistre pour un tableur : voir [Les courbes](../courbes.md#lire-et-exporter).

## Voir ce que le programme échange

L'[analyseur logique](../analyseur/index.md) montre aussi ce que la carte échange avec ses capteurs, avec l'ordinateur ou avec des modules Jacdac. Il peut arrêter le programme [à chaque ligne](../analyseur/pas-a-pas.md). Dans le simulateur, le signal est dessiné à partir des octets : ce n'est pas une mesure.

## Voir le signal d'un bouton

Le sous-onglet **Réglage libre** de l'[analyseur logique](../analyseur/broches.md) montre si une broche vaut 0 ou 1 au fil du temps. Dans le simulateur, il observe les boutons **A** (broche P5) et **B** (broche P11). Aucun programme n'est nécessaire : s'il y en a un en cours, **Capturer** l'arrête.

1. Vérifier que **Simulateur** est choisi, puis ouvrir l'onglet **Analyseur logique**, sous le code, et choisir **Réglage libre**. P5 est déjà cochée : cocher aussi **P11**.
2. Cliquer sur **Capturer**. La capture attend un appui sur A pendant 10 secondes au plus, puis dure 2 secondes.
3. Sur la carte dessinée, tenir **A** environ une demi-seconde, le relâcher, puis appuyer brièvement sur **B**.
4. Mesurer l'appui sur A : cliquer sur la ligne de P5 au début de l'appui, puis Maj+clic à la fin. La durée s'affiche en dessous.

![Le sous-onglet Réglage libre dans le simulateur : la ligne de P5, le bouton A, reste en bas pendant 604 ms entre les repères A et B, puis remonte ; celle de P11, le bouton B, descend un peu plus tard pendant environ 300 ms](/img/software/steami-python/simulateur-analyseur.webp)

La ligne est en bas pendant l'appui : la broche vaut 1 au repos et 0 quand le bouton est appuyé.

Deux mesures à essayer, en gardant les mêmes réglages :

- la durée de l'appui le plus court possible sur A ;
- le temps qui sépare le début de deux appuis rapides sur A.

Sur la vraie carte, ce sous-onglet observe aussi d'autres broches, et la même capture permet de chercher d'éventuels **rebonds** du bouton : voir [Première capture](../analyseur/broches.md#première-capture--le-bouton-a).

## Trouver une erreur avec les curseurs

Les curseurs donnent en quelques secondes des températures difficiles à obtenir dans une classe. Ils aident à vérifier chaque cas d'un programme. Celui-ci devrait allumer la LED en rouge quand il fait chaud, en bleu quand il fait froid, et l'éteindre entre les deux. Il contient une erreur :

```python run
from time import sleep
from steami import Led, Temperature

led = Led()
capteur = Temperature()
capteur.begin()

while True:
    t = capteur.read()
    print("temp:", t)
    if t > 25:
        led.on(Led.RED)
    elif t < 18:
        led.on(Led.BLUE)
    sleep(0.2)
```

Le lancer, puis suivre ce tableau dans l'ordre :

| Curseur | LED attendue | LED obtenue |
| ------- | ------------ | ----------- |
| 30 °C   | rouge        | rouge       |
| 21 °C   | éteinte      | **rouge**   |
| 10 °C   | bleue        | **magenta** |

Chercher ce qui manque avant d'ouvrir la solution.

<details>
<summary>La solution</summary>

Le programme allume des couleurs, mais n'en éteint jamais. Le rouge reste donc allumé à 21 °C, et se mélange au bleu à 10 °C. Il faut tout éteindre avant de choisir la couleur, en ajoutant une ligne avant `if t > 25:` :

```python norun
    led.off()
```

Relancer, puis refaire les trois essais du tableau.

</details>

Pour un autre programme, essayer de la même façon une valeur de chaque côté d'un seuil, le seuil lui-même, puis les deux bouts du curseur.
