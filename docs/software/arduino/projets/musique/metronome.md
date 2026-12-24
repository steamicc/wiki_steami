---
title: Un métronome
sidebar_position: 6
description: "Donner la mesure, au son et à l'écran."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets elif -->

# Un métronome

Donner le rythme à un musicien, avec un son bien régulier. Le premier temps de chaque mesure est plus aigu, pour ne pas se perdre.

**Matériel** : la carte seule.

## Essayer

[![À 100 battements par minute, 600 millisecondes séparent deux battements : 60 000 millisecondes dans une minute, divisées par 100. Le premier battement de chaque mesure de quatre temps est plus aigu](/img/diagrams/projet-metronome.svg)](pathname:///img/diagrams/projet-metronome.svg)

| Bouton                               | Ce qu'il fait                               |
| ------------------------------------ | ------------------------------------------- |
| **A**                                | lance ou arrête le métronome                |
| **Haut** et **bas** de la croix      | un battement par minute de plus ou de moins |
| **Droite** et **gauche** de la croix | dix de plus ou de moins                     |
| **B**                                | choisit une mesure à 2, 3 ou 4 temps        |

## À l'écran

<video src="/img/software/micropython/projets/metronome-video.webm" poster="/img/software/micropython/projets/metronome-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bouton A lance le métronome, un rond se remplit à chaque temps, la croix change le tempo et le bouton B le nombre de temps"></video>

Le grand nombre est le **tempo**, en battements par minute (bpm). En dessous, un rond par temps : celui du temps en cours est plein, et le premier est rouge.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/metronome/metronome.ino

```

<EssayerExemple id="projets/metronome" source="sample" />

## Comprendre le croquis

- **Combien de temps entre deux battements ?** Une minute compte 60 000 millisecondes. À 100 battements par minute, il faut attendre 60 000 ÷ 100 = 600 ms.
- **Pourquoi partir du battement précédent ?** Le croquis calcule l'heure du prochain battement en ajoutant 600 ms à l'heure **prévue** du précédent (`precedent += attente`). S'il partait de l'instant présent, le temps passé à dessiner l'écran s'ajouterait à chaque battement, et le métronome ralentirait.

**Défi** : afficher le nom italien du tempo : Lento sous 60, Andante sous 108, Allegro sous 168, Presto au-delà.

<details>
<summary>Une solution</summary>

Une fonction qui renvoie un texte. `return` la termine : les `else` sont inutiles.

```cpp norun
const char* nomDuTempo() {
  if (tempo < 60) {
    return "Lento";
  }
  if (tempo < 108) {
    return "Andante";
  }
  if (tempo < 168) {
    return "Allegro";
  }
  return "Presto";
}
```

Puis changer le titre, dans `afficher()` :

```cpp norun
  ecran.title(nomDuTempo());
```

Ces limites varient d'un métronome à l'autre.

</details>

**En MicroPython** : [Un métronome](/docs/software/micropython/projets/musique/metronome).

**Pour comprendre** : [Buzzer](/docs/software/arduino/explorer/son/buzzer).
