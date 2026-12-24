---
title: Une respiration guidée
sidebar_position: 3
description: 'Un cercle qui grandit et rétrécit, à suivre pour se calmer.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une respiration guidée

Respirer calmement en suivant un cercle qui grandit et rétrécit. Quelques minutes à ce rythme aident à se détendre.

**Matériel** : la carte seule.

## Essayer

[![Le cercle grandit quand on inspire, garde sa taille quand on bloque sa respiration, puis rétrécit plus lentement quand on souffle](/img/diagrams/projet-respiration.svg)](pathname:///img/diagrams/projet-respiration.svg)

1. S'asseoir confortablement et poser la carte devant soi.
2. **Inspire** : inspirer pendant que le cercle grandit, 4 secondes.
3. **Bloque** : retenir sa respiration, 2 secondes.
4. **Souffle** : souffler pendant que le cercle rétrécit, 6 secondes.
5. Continuer quelques minutes. Le **bouton A** met en pause, puis reprend.

Le rythme ne convient pas ? Reprendre sa respiration normale, sans forcer.

## À l'écran

<video src="/img/software/micropython/projets/respiration-video.webm" poster="/img/software/micropython/projets/respiration-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le cercle grandit avec le mot Inspire et rapetisse avec le mot Souffle ; le bouton A met en pause"></video>

Un cercle bleu et, au centre, ce qu'il faut faire : « Inspire », « Bloque » ou « Souffle ».

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/respiration/respiration.ino

```

<EssayerExemple id="projets/respiration" source="sample" />

## Comprendre le croquis

- **Comment régler la taille du cercle ?** Le croquis calcule la **part** du temps déjà passée dans l'étape : 0 au début, 0,5 à la moitié, 1 à la fin. À 0,5, le cercle est à mi-chemin entre sa petite et sa grande taille.
- **Pourquoi ne pas l'agrandir d'un pixel à chaque dessin ?** La durée dépendrait alors de la vitesse de la carte. Avec la part du temps, une étape de 4 secondes dure toujours 4 secondes.

**Défi** : s'arrêter après cinq respirations, avec un message.

<details>
<summary>Une solution</summary>

Au début de `loop()`, `return` termine le tour sans lancer de nouvelle respiration :

```cpp norun
  if (compte == 5) {
    dessinerCercle("Bravo", 1);
    ecran.show();
    delay(1000);
    return;
  }
```

</details>

**En MicroPython** : [Une respiration guidée](/docs/software/micropython/projets/objets/respiration).

**Pour comprendre** : [Les formes](/docs/software/arduino/explorer/ecran/dessiner/formes).
