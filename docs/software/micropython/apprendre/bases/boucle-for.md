---
title: La boucle for
sidebar_position: 6
description: 'Un compte à rebours.'
---

<!-- cspell:ignore bases imbriquees -->

# La boucle for

Une boucle répète des lignes sans les recopier. `for` convient quand le nombre de tours est connu d'avance, [`while`](/docs/software/micropython/apprendre/bases/boucle-while) quand il dépend de ce qui se passe.

`for` donne à une variable toutes les valeurs d'une suite, l'une après l'autre. Ici, `nombre` vaut 5, puis 4, 3, 2 et 1 : un compte à rebours.

![Écran rond de la carte : Départ dans, puis le nombre 3 en grand](/img/software/micropython/bases/boucle-for.webp)

```python file=.external/micropython-steami-sample/examples/bases/boucle-for/main.py simuler consigne="Regarder le compte à rebours. Activer le son pour entendre le bip de la fin."

```

`range(5, 0, -1)` se lit : partir de 5, s'arrêter **avant** 0, avancer de -1. Avec un seul nombre, `range(5)` donne 0, 1, 2, 3 et 4.

**Défi** : faire entendre un bip court à chaque nombre.

<details>
<summary>Une solution</summary>

Ajouter une ligne **dans** la boucle, donc décalée comme les autres. `tone()` prend la hauteur en hertz et la durée en millisecondes :

```python norun
    ecran.show()
    tone(440, 100)
    sleep(1)
```

</details>

**Dossier** : <LienSample id="bases/boucle-for" />.

**La suite** : [La boucle while](/docs/software/micropython/apprendre/bases/boucle-while)
