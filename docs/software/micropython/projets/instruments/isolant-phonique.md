---
title: Quel matériau arrête le mieux le bruit ?
sidebar_position: 4
description: 'Comparer des isolants avec le microphone.'
---

<!-- cspell:ignore activites projets -->

# Quel matériau arrête le mieux le bruit ?

Placer une radio à une distance fixe. A mesure le bruit sans rien. Entourer la radio d'un matériau, puis B mesure de nouveau : une barre montre le nombre de décibels retirés. La plus haute est verte.

![Écran rond de la carte : le niveau de référence et trois barres, dont la plus haute est verte](/img/software/micropython/projets/isolant-phonique.webp)

```python file=.external/micropython-steami-sample/examples/projets/isolant-phonique/main.py

```

Chaque mesure est une moyenne sur trois secondes, car le niveau varie sans cesse. Seule la **différence** compte ici : le niveau lui-même est une estimation, sans étalonnage. Changer une seule chose à la fois, le matériau, et garder la même distance.

**Défi** : écrire dans la console le numéro du meilleur matériau.

<details>
<summary>Une solution</summary>

`max()` donne le plus grand écart et `index()` son rang dans la liste, qui commence à 0. La liste ne garde que les six derniers matériaux : le calcul en tient compte.

```python norun
        meilleur = numero - len(ecarts) + ecarts.index(max(ecarts)) + 1
        print('Le meilleur : numéro', meilleur)
```

</details>

**Dossier** : <LienSample id="projets/isolant-phonique" />.

**En Arduino** : [Quel matériau arrête le mieux le bruit ?](/docs/software/arduino/projets/instruments/isolant-phonique).

**Pour comprendre** : [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau).
