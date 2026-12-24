---
title: Une tortue qui dessine
sidebar_position: 4
description: 'Avancer, tourner, recommencer : des figures en quelques lignes.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une tortue qui dessine

Dessiner en donnant des ordres très simples, « avance » et « tourne », à une tortue qui laisse un trait derrière elle. C'est l'idée du langage Logo et du module `turtle` de Python.

**Matériel** : la carte seule.

## Essayer

[![La tortue avance et trace un premier côté, tourne de 90 degrés sur place, puis avance encore. En répétant quatre fois avancer puis tourner, elle dessine un carré et revient à son point de départ](/img/diagrams/projet-tortue.svg)](pathname:///img/diagrams/projet-tortue.svg)

1. Démarrer le croquis et suivre le trait : la tortue dessine un carré.
2. Appuyer sur le **bouton A** pour le dessin suivant : une étoile, une spirale, puis une rosace.
3. Trouver le carré dans le croquis et changer son angle de 90 en 80. Que devient le dessin ?

## À l'écran

<video src="/img/software/micropython/projets/tortue-video.webm" poster="/img/software/micropython/projets/tortue-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un carré, une spirale puis une rosace se dessinent trait après trait ; le bouton A passe au dessin suivant"></video>

Le dessin, tracé trait après trait, et son nom en bas. La tortue elle-même ne se voit pas.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/tortue/tortue.ino

```

<EssayerExemple id="projets/tortue" source="sample" />

## Comprendre le croquis

- **Que retient la tortue ?** Sa position et sa direction, rangées ensemble dans la structure `Tortue`. Chaque ordre part de là où le précédent s'est arrêté.
- **Pourquoi 90 degrés pour un carré ?** Pour revenir dans sa direction de départ, la tortue doit faire un tour complet, 360 degrés. Avec quatre coins, cela fait 360 ÷ 4 = 90 degrés par coin.
- **Et 144 degrés pour l'étoile ?** Une étoile à cinq branches demande **deux** tours complets : 720 ÷ 5 = 144 degrés.

**Défi** : dessiner une maison, un carré surmonté d'un triangle.

<details>
<summary>Une solution</summary>

Après le carré, la tortue est revenue à son départ, tournée vers la droite. Il reste le toit :

```cpp norun
void maison(Tortue &tortue) {
  tortue.aller(33, 44);
  for (int i = 0; i < 4; i++) {
    tortue.avancer(34);
    tortue.tourner(90);
  }
  tortue.tourner(-60);
  tortue.avancer(34);
  tortue.tourner(120);
  tortue.avancer(34);
}
```

Ajouter enfin cette ligne au début du tableau `DESSINS` :

```cpp norun
  {"Maison", maison},
```

</details>

**En MicroPython** : [Une tortue qui dessine](/docs/software/micropython/projets/objets/tortue).

**Pour comprendre** : [Les formes](/docs/software/arduino/explorer/ecran/dessiner/formes).
