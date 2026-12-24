---
title: Une tortue qui dessine
sidebar_position: 4
description: 'Avancer, tourner, recommencer : des figures en quelques lignes.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Une tortue qui dessine

Une tortue avance et tourne en laissant un trait, comme dans le langage Logo ou le module `turtle` de Python. A passe au dessin suivant : un carré, une étoile, une spirale, une rosace.

![Écran rond de la carte : une rosace de carrés rouges et bleus](/img/software/micropython/projets/tortue.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/tortue/tortue.ino

```

<EssayerExemple id="projets/tortue" source="sample" />

La structure `Tortue` range ensemble une position, une direction et les ordres qui les changent. Chaque ordre part de là où le précédent s'est arrêté. Pour l'étoile, la tortue tourne de 144 degrés, cinq fois : 720 degrés, soit deux tours complets.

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
