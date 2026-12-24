---
title: Compter les étages montés
sidebar_position: 2
description: "La pression de l'air baisse quand on monte."
---

<!-- cspell:ignore activites projets -->

# Compter les étages montés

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

**En Arduino** : [Compter les étages montés](/docs/software/arduino/projets/instruments/etages).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
