---
title: Compter les étages montés
sidebar_position: 2
description: "La pression de l'air baisse quand on monte."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Compter les étages montés

Monter un escalier avec la carte : elle compte les étages. La pression de l'air baisse d'environ 1 hPa quand on monte de 8 mètres, et le capteur sent un écart bien plus petit. MENU remet à zéro.

![Écran rond de la carte : le nombre d'étages montés](/img/software/micropython/projets/etages.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/etages/etages.ino

```

<EssayerExemple id="projets/etages" source="sample" />

Le croquis retient la pression du point le plus bas, `pointBas`, et mesure l'écart. Après chaque étage compté, ce point remonte d'un étage : redescendre ne retire rien. La météo change aussi la pression, mais lentement. Une porte qui claque ou un courant d'air peuvent tromper la carte.

**Défi** : afficher dans le moniteur série la hauteur totale montée, en mètres.

<details>
<summary>Une solution</summary>

Chaque étage compte pour `ETAGE_M` mètres. Dans `loop()`, après la ligne qui écrit le nombre d'étages :

```cpp norun
    Serial.print("Hauteur : ");
    Serial.print(etages * ETAGE_M, 1);
    Serial.println(" m");
```

</details>

**En MicroPython** : [Compter les étages montés](/docs/software/micropython/projets/instruments/etages).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer).
