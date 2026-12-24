---
title: Pierre, feuille, ciseaux
sidebar_position: 2
description: 'Jouer contre la carte, ou à deux cartes par radio.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Pierre, feuille, ciseaux

Choisir avec la croix : gauche pour pierre, haut pour feuille, droite pour ciseaux. Une victoire donne un point, et la partie continue tant que la carte est allumée. La carte joue au hasard. Avec deux cartes et ce même croquis, MENU sur chacune fait jouer l'une contre l'autre par radio, si la [pile radio](/docs/software/preparer/pile-radio) est installée.

![Écran rond de la carte : Pierre à gauche, Feuille en haut, Ciseaux à droite et le score 0 - 0](/img/software/micropython/projets/pierre-feuille-ciseaux.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/pierre-feuille-ciseaux/pierre-feuille-ciseaux.ino

```

<EssayerExemple id="projets/pierre-feuille-ciseaux" source="sample" />

Les choix ont un numéro : 0 pour pierre, 1 pour feuille, 2 pour ciseaux. Chacun bat le précédent, et pierre bat ciseaux. Le reste de `(monChoix - sonChoix + 3) % 3` suffit donc : 0 égalité, 1 gagné, 2 perdu. Le `+ 3` évite un reste négatif : en C++, `-1 % 3` vaut -1.

**Défi** : terminer la partie dès qu'un joueur a 5 points, puis en recommencer une.

<details>
<summary>Une solution</summary>

À la fin de `jouer()`, juste avant `inviter()`, regarder le plus grand des deux scores :

```cpp norun
  if (max(mesPoints, sesPoints) == 5) {
    Serial.println("Partie finie");
    mesPoints = 0;
    sesPoints = 0;
  }
  inviter();
```

</details>

**En MicroPython** : [Pierre, feuille, ciseaux](/docs/software/micropython/projets/jeux/pierre-feuille-ciseaux).

**Pour comprendre** : [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
