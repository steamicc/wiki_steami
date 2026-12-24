---
title: Quel matériau arrête le mieux le bruit ?
sidebar_position: 4
description: 'Comparer des isolants avec le microphone.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites Materiau projets -->

# Quel matériau arrête le mieux le bruit ?

Placer une radio à une distance fixe. A mesure le bruit sans rien. Entourer la radio d'un matériau, puis B mesure de nouveau : une barre montre le nombre de décibels retirés. La plus haute est verte.

![Écran rond de la carte : le niveau de référence et trois barres, dont la plus haute est verte](/img/software/micropython/projets/isolant-phonique.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/isolant-phonique/isolant-phonique.ino

```

<EssayerExemple id="projets/isolant-phonique" source="sample" />

Chaque mesure est une moyenne sur trois secondes, car le niveau varie sans cesse. Seule la **différence** compte ici : le niveau lui-même est une estimation, sans étalonnage. Changer une seule chose à la fois, le matériau, et garder la même distance.

**Défi** : écrire dans le moniteur série le numéro du meilleur matériau.

<details>
<summary>Une solution</summary>

Dans `mesurerMateriau()`, après `numero++`, chercher la place du plus grand écart. Le tableau ne garde que les six derniers matériaux : le calcul en tient compte.

```cpp norun
    int meilleur = 0;
    for (int i = 1; i < nombreEcarts; i++) {
      if (ecarts[i] > ecarts[meilleur]) {
        meilleur = i;
      }
    }
    Serial.print("Le meilleur : numéro ");
    Serial.println(numero - nombreEcarts + meilleur + 1);
```

</details>

**En MicroPython** : [Quel matériau arrête le mieux le bruit ?](/docs/software/micropython/projets/instruments/isolant-phonique).

**Pour comprendre** : [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau).
