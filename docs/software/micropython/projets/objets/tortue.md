---
title: Une tortue qui dessine
sidebar_position: 4
description: 'Avancer, tourner, recommencer : des figures en quelques lignes.'
---

<!-- cspell:ignore activites projets -->

# Une tortue qui dessine

Une tortue avance et tourne en laissant un trait, comme dans le langage Logo ou le module `turtle` de Python. A passe au dessin suivant : un carré, une étoile, une spirale, une rosace.

![Écran rond de la carte : une rosace de carrés rouges et bleus](/img/software/micropython/projets/tortue.webp)

```python file=.external/micropython-steami-sample/examples/projets/tortue/main.py

```

La classe `Tortue` range ensemble une position, une direction et les ordres qui les changent. Chaque ordre part de là où le précédent s'est arrêté. Pour l'étoile, la tortue tourne de 144 degrés, cinq fois : 720 degrés, soit deux tours complets.

**Défi** : dessiner une maison, un carré surmonté d'un triangle.

<details>
<summary>Une solution</summary>

Après le carré, la tortue est revenue à son départ, tournée vers la droite. Il reste le toit :

```python norun
def maison(tortue):
    tortue.aller(33, 44)
    for _ in range(4):
        tortue.avancer(34)
        tortue.tourner(90)
    tortue.tourner(-60)
    tortue.avancer(34)
    tortue.tourner(120)
    tortue.avancer(34)
```

Ajouter enfin `('Maison', maison)` au début de la liste `DESSINS`.

</details>

**Dossier** : <LienSample id="projets/tortue" />.

**En Arduino** : [Une tortue qui dessine](/docs/software/arduino/projets/objets/tortue).

**Pour comprendre** : [Les formes](/docs/software/micropython/explorer/ecran/dessiner/formes).
