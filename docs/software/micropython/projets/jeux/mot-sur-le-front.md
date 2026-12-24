---
title: Deviner le mot sur son front
sidebar_position: 8
description: 'La carte sur le front, les autres font deviner le mot.'
---

<!-- cspell:ignore activites projets melanger -->

# Deviner le mot sur son front

Tenir la carte contre son front, écran vers les autres, qui décrivent le mot sans le dire. Trouvé : baisser la tête, écran vers le sol. Trop dur : lever la tête, écran vers le plafond. Se redresser entre deux mots. La partie dure une minute.

![Écran rond de la carte : un mot à deviner en grand, dans un arc jaune qui montre le temps restant](/img/software/micropython/projets/mot-sur-le-front.webp)

```python file=.external/micropython-steami-sample/examples/projets/mot-sur-le-front/main.py

```

`MOTS` se remplace par des animaux, des métiers ou les notions d'un cours. `melanger()` met la liste dans le désordre une fois, et `pop()` retire le dernier mot : aucun ne revient avant que tous soient passés.

**Défi** : afficher dans la console, à la fin, la liste des mots passés.

<details>
<summary>Une solution</summary>

Créer une liste vide au début de `jouer()`, à côté de `trouves` :

```python norun
    trouves = 0
    passes = []
```

Y ranger chaque mot passé :

```python norun
                    print('Passé :', mot)
                    passes.append(mot)
```

L'afficher quand le temps est écoulé, avant `return` :

```python norun
            print('À revoir :', passes)
```

</details>

**Dossier** : <LienSample id="projets/mot-sur-le-front" />.

**En Arduino** : [Deviner le mot sur son front](/docs/software/arduino/projets/jeux/mot-sur-le-front).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
