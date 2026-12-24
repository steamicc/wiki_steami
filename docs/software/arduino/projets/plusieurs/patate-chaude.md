---
title: La patate chaude
sidebar_position: 1
description: 'La passer avant la fin du temps, par radio.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La patate chaude

Un jeu à partir de deux cartes. A lance la partie. La carte qui a la patate bipe de plus en plus vite : appuyer sur A pour la passer à une autre, prise au hasard. La passer coûte une seconde, et à la dernière il est trop tard. Celle qui la tient quand le temps est écoulé a perdu, et relance la partie avec A.

**Matériel** : deux cartes ou plus, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/patate-chaude) : les messages sont les mêmes.

![Écran rond de la carte : un grand disque jaune, la patate, et A : passer !](/img/software/micropython/projets/patate-chaude.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/patate-chaude/patate-chaude.ino

```

<EssayerExemple id="projets/patate-chaude" source="sample" />

Chaque annonce ressemble à `7:BC46:12` : la septième passe, la patate chez BC46, encore 12 secondes. Une carte qui entend un numéro plus grand que le sien prend cette nouvelle et la répète. Si la carte qui a la patate s'éteint ou s'éloigne, toutes peuvent relancer.

**Défi** : à trois cartes ou plus, interdire de rendre la patate à celle qui vient de la donner.

<details>
<summary>Une solution</summary>

Retenir qui avait la patate avant chaque nouvelle. D'abord, en haut du croquis :

```cpp norun
String precedent;  // la carte qui l'avait avant
```

Dans `ecouter()`, juste avant de prendre la nouvelle :

```cpp norun
      precedent = porteur;
      porteur = lue.porteur;
```

Enfin dans `donner()`, après le test `nombre == 0`, retirer cette carte du tableau. S'il ne reste personne, à deux joueurs par exemple, rien ne change :

```cpp norun
  int gardes = 0;
  for (int i = 0; i < nombre; i++) {
    if (autres[i] != precedent) {
      autres[gardes] = autres[i];
      gardes++;
    }
  }
  if (gardes > 0) {
    nombre = gardes;
  }
```

</details>

**En MicroPython** : [La patate chaude](/docs/software/micropython/projets/plusieurs/patate-chaude).

**Pour comprendre** : [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
