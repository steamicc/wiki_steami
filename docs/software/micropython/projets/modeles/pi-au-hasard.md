---
title: Trouver pi au hasard
sidebar_position: 2
description: 'Lancer des points et compter ceux du disque.'
---

<!-- cspell:ignore activites projets -->

# Trouver pi au hasard

La carte lance des points au hasard dans un carré. Certains tombent dans le disque, en jaune, les autres dans les coins, en bleu. Leur proportion donne une valeur de pi.

![Écran rond de la carte : un carré rempli de points, jaunes dans le disque et bleus dans les coins, et une valeur de pi proche de 3,14](/img/software/micropython/projets/pi-au-hasard.webp)

```python file=.external/micropython-steami-sample/examples/projets/pi-au-hasard/main.py

```

Pour un carré de côté 2, la surface vaut 4 et celle du disque vaut pi. La part de points dans le disque est donc proche de pi / 4. Le résultat s'améliore lentement : pour une décimale de plus, il faut environ cent fois plus de points.

**Défi** : arrêter le programme dès que pi arrondi vaut 3,14, et afficher le nombre de points. Est-ce une bonne façon de savoir si le calcul est précis ?

<details>
<summary>Une solution</summary>

Créer `valeur = 0` avant la boucle, puis changer sa condition :

```python norun
valeur = 0
while round(valeur, 2) != 3.14:
    ...
```

Une dernière ligne, après la boucle :

```python norun
print('3.14 après', points, 'points')
```

Relancer plusieurs fois : le nombre change beaucoup. Le programme peut tomber sur 3,14 par chance, avec peu de points. S'arrêter au moment qui arrange n'est pas une preuve de précision.

</details>

**Dossier** : <LienSample id="projets/pi-au-hasard" />.

**En Arduino** : [Trouver pi au hasard](/docs/software/arduino/projets/modeles/pi-au-hasard).

**Pour comprendre** : [Les formes](/docs/software/micropython/explorer/ecran/dessiner/formes).
