---
title: Trouver pi au hasard
sidebar_position: 2
description: 'Lancer des points et compter ceux du disque.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites Resultat projets -->

# Trouver pi au hasard

La carte lance des points au hasard dans un carré. Certains tombent dans le disque, en jaune, les autres dans les coins, en bleu. Leur proportion donne une valeur de pi.

![Écran rond de la carte : un carré rempli de points, jaunes dans le disque et bleus dans les coins, et une valeur de pi proche de 3,14](/img/software/micropython/projets/pi-au-hasard.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/pi-au-hasard/pi-au-hasard.ino

```

<EssayerExemple id="projets/pi-au-hasard" source="sample" />

Pour un carré de côté 2, la surface vaut 4 et celle du disque vaut pi. La part de points dans le disque est donc proche de pi / 4. Le résultat s'améliore lentement : pour une décimale de plus, il faut environ cent fois plus de points.

**Défi** : s'arrêter dès que pi arrondi vaut 3,14, et afficher le nombre de points. Est-ce une bonne façon de savoir si le calcul est précis ?

<details>
<summary>Une solution</summary>

Créer une variable en haut du croquis :

```cpp norun
bool trouve = false;
```

À la fin de `afficherResultat()`, comparer pi arrondi, en centièmes, à 314 :

```cpp norun
  if ((valeur + 50) / 100 == 314) {
    trouve = true;
    Serial.print("3.14 après ");
    Serial.print(points);
    Serial.println(" points");
  }
```

Puis changer la condition au début de `loop()` :

```cpp norun
  if (trouve || points >= TOTAL) {
```

Relancer plusieurs fois avec **Reset** : le nombre change beaucoup. La carte peut tomber sur 3,14 par chance, avec peu de points. S'arrêter au moment qui arrange n'est pas une preuve de précision.

</details>

**En MicroPython** : [Trouver pi au hasard](/docs/software/micropython/projets/modeles/pi-au-hasard).

**Pour comprendre** : [Les formes](/docs/software/arduino/explorer/ecran/dessiner/formes).
