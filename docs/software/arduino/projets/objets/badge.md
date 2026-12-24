---
title: Un badge animé
sidebar_position: 1
description: 'Son nom, entouré de points qui tournent.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un badge animé

Écrire son nom à la place de `"Camille"`, huit lettres au plus. A change la couleur, B ajoute un visage. Posée écran vers le bas, la carte efface son dessin.

![Écran rond de la carte : Camille en jaune, entouré de douze points dont trois allumés](/img/software/micropython/projets/badge.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/badge/badge.ino

```

<EssayerExemple id="projets/badge" source="sample" />

Trois points sur douze sont allumés, ceux dont le numéro donne 0 dans `(i - image) % 4`. `image` augmente à chaque image : les points semblent tourner. Leurs places sont calculées une seule fois, au début, car cosinus et sinus prennent du temps.

**Défi** : ajouter sa classe ou son métier sous le nom.

<details>
<summary>Une solution</summary>

Une ligne suffit dans `dessinerNom()`, après celle qui écrit le nom :

```cpp norun
    ecran.subtitle("4e B");
```

</details>

**En MicroPython** : [Un badge animé](/docs/software/micropython/projets/objets/badge).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
