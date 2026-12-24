---
title: Deviner le mot sur son front
sidebar_position: 8
description: 'La carte sur le front, les autres font deviner le mot.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets melanger -->

# Deviner le mot sur son front

Tenir la carte contre son front, écran vers les autres, qui décrivent le mot sans le dire. Trouvé : baisser la tête, écran vers le sol. Trop dur : lever la tête, écran vers le plafond. Se redresser entre deux mots. La partie dure une minute.

![Écran rond de la carte : un mot à deviner en grand, dans un arc jaune qui montre le temps restant](/img/software/micropython/projets/mot-sur-le-front.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/mot-sur-le-front/mot-sur-le-front.ino

```

<EssayerExemple id="projets/mot-sur-le-front" source="sample" />

`MOTS` se remplace par des animaux, des métiers ou les notions d'un cours. `melanger()` met le paquet dans le désordre, et `tirerMot()` en prend un à la fois : aucun ne revient avant que tous soient passés.

**Défi** : afficher dans le moniteur série, à la fin, la liste des mots passés.

<details>
<summary>Une solution</summary>

Créer un texte vide au début de `jouer()`, à côté de `trouves` :

```cpp norun
  int trouves = 0;
  String passes;
```

Y ajouter chaque mot passé :

```cpp norun
      annoncer("Passé : ", mot);
      passes += mot;
      passes += " ";
```

L'afficher quand le temps est écoulé, avant `return` :

```cpp norun
      Serial.print("À revoir : ");
      Serial.println(passes);
      return trouves;
```

</details>

**En MicroPython** : [Deviner le mot sur son front](/docs/software/micropython/projets/jeux/mot-sur-le-front).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
