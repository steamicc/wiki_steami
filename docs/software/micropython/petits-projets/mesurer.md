---
title: 'Mesurer autour de soi'
sidebar_position: 2
description: "Cinq instruments de mesure en MicroPython pour la carte STeaMi : podomètre, compteur d'étages, thermomètre mini-maxi, isolation phonique et vitesse."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore projets  -->

# Mesurer autour de soi

La carte devient un instrument de mesure. Chaque projet transforme la lecture d'un capteur en une grandeur utile : des pas, des étages, une vitesse.

<TOCInline toc={toc} />

## Un podomètre {#podometre}

Marcher avec la carte à la main ou dans une poche. L'arc avance vers l'objectif, et un visage content le fête. MENU remet à zéro. Dans le simulateur, **Secouer** fait un pas : attendre deux secondes entre deux secousses.

![Écran rond de la carte : 3 pas et le début d'un arc jaune](/img/software/micropython/projets/podometre.webp)

```python file=.external/micropython-steami-sample/examples/projets/podometre/main.py

```

À chaque pas, la force mesurée monte puis redescend. Le programme utilise **deux** seuils : un pas compte au-dessus de 1,25 g, et le suivant n'est possible qu'après un retour sous 1,1 g. Avec un seul seuil, une force qui tremble autour de lui compterait plusieurs pas.

**Défi** : afficher aussi la distance parcourue, avec des pas de 65 cm.

<details>
<summary>Une solution</summary>

Ajouter une constante, à mesurer sur sa propre marche :

```python norun
PAS_M = 0.65  # longueur d'un pas
```

Puis une ligne dans `afficher()` :

```python norun
        ecran.value(pas, unit='pas')
        ecran.subtitle(str(round(pas * PAS_M)) + ' m')
```

</details>

**Dossier** : <LienSample id="projets/podometre" />.

## Compter les étages montés {#etages}

Monter un escalier avec la carte : elle compte les étages. La pression de l'air baisse d'environ 1 hPa quand on monte de 8 mètres, et le capteur sent un écart bien plus petit. MENU remet à zéro.

![Écran rond de la carte : le nombre d'étages montés](/img/software/micropython/projets/etages.webp)

```python file=.external/micropython-steami-sample/examples/projets/etages/main.py

```

Le programme retient la pression du point le plus bas, `point_bas`, et mesure l'écart. Après chaque étage compté, ce point remonte d'un étage : redescendre ne retire rien. La météo change aussi la pression, mais lentement. Une porte qui claque ou un courant d'air peuvent tromper la carte.

**Défi** : afficher dans la console la hauteur totale montée, en mètres.

<details>
<summary>Une solution</summary>

Chaque étage compte pour `ETAGE_M` mètres :

```python norun
        print('Étages :', etages)
        print('Hauteur :', etages * ETAGE_M, 'm')
```

</details>

**Dossier** : <LienSample id="projets/etages" />.

## Un thermomètre mini-maxi {#thermometre-mini-maxi}

Comme les thermomètres de jardin, la carte garde la température la plus basse (aiguille bleue) et la plus haute (aiguille rouge). L'aiguille blanche suit la mesure. A recommence.

![Écran rond de la carte : un cadran gradué de -10 à 50, une aiguille blanche, une bleue et une rouge](/img/software/micropython/projets/thermometre-mini-maxi.webp)

```python file=.external/micropython-steami-sample/examples/projets/thermometre-mini-maxi/main.py

```

`min(mini, temperature)` donne le plus petit des deux nombres : le minimum ne change que si la nouvelle mesure est plus basse. La console écrit un nom devant chaque nombre, et l'onglet [Courbes](../outils/steami-python/courbes.md) de STeaMi Python les trace.

**Défi** : faire biper la carte quand la température dépasse 30 °C.

<details>
<summary>Une solution</summary>

Importer `tone`, puis ajouter une condition dans la boucle :

```python norun
from steami import Buttons, Screen, Temperature, tone
```

```python norun
    if temperature > 30:
        tone(880, 200)
        print('Trop chaud !')
```

</details>

**Dossier** : <LienSample id="projets/thermometre-mini-maxi" />.

## Quel matériau arrête le mieux le bruit ? {#isolant-phonique}

Placer une radio à une distance fixe. A mesure le bruit sans rien. Entourer la radio d'un matériau, puis B mesure de nouveau : une barre montre le nombre de décibels retirés. La plus haute est verte.

![Écran rond de la carte : le niveau de référence et trois barres, dont la plus haute est verte](/img/software/micropython/projets/isolant-phonique.webp)

```python file=.external/micropython-steami-sample/examples/projets/isolant-phonique/main.py

```

Chaque mesure est une moyenne sur trois secondes, car le niveau varie sans cesse. Seule la **différence** compte ici : le niveau lui-même est une estimation, sans étalonnage. Changer une seule chose à la fois, le matériau, et garder la même distance.

**Défi** : écrire dans la console le numéro du meilleur matériau.

<details>
<summary>Une solution</summary>

`max()` donne le plus grand écart et `index()` son rang dans la liste, qui commence à 0 :

```python norun
        print('Le meilleur : numéro', ecarts.index(max(ecarts)) + 1)
```

</details>

**Dossier** : <LienSample id="projets/isolant-phonique" />.

## Mesurer une vitesse sans contact {#vitesse}

Poser la carte écran vers le haut et approcher la main. La carte chronomètre son passage entre deux lignes invisibles, à 60 cm puis à 20 cm. Reculer au-delà de 60 cm avant de recommencer.

![Écran rond de la carte : Vitesse, une valeur en m/s et le record](/img/software/micropython/projets/vitesse.webp)

```python file=.external/micropython-steami-sample/examples/projets/vitesse/main.py

```

La vitesse est la distance divisée par le temps : 0,4 m parcouru en 0,5 s donne 0,8 m/s. Le capteur ne fait qu'un nombre limité de mesures par seconde : plus le passage est rapide, moins le résultat est précis.

**Défi** : afficher la vitesse en km/h.

<details>
<summary>Une solution</summary>

Une heure compte 3 600 secondes et un kilomètre 1 000 mètres : il faut multiplier par 3,6. Seul l'affichage change :

```python norun
    ecran.value('{:.1f}'.format(vitesse * 3.6), unit='km/h')
    ecran.subtitle('Record {:.1f}'.format(record * 3.6), color=GREEN)
```

</details>

**Dossier** : <LienSample id="projets/vitesse" />.
