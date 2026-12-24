---
title: Une respiration guidée
sidebar_position: 3
description: 'Un cercle qui grandit et rétrécit, à suivre pour se calmer.'
---

<!-- cspell:ignore activites projets -->

# Une respiration guidée

Inspirer pendant que le cercle grandit, bloquer, souffler pendant qu'il rétrécit. A met en pause.

![Écran rond de la carte : Inspire, écrit dans un disque bleu](/img/software/micropython/projets/respiration.webp)

```python file=.external/micropython-steami-sample/examples/projets/respiration/main.py

```

La taille dépend de la **part** du temps écoulé, un nombre entre 0 et 1. Que la carte dessine vite ou lentement, l'étape dure toujours le même temps.

**Défi** : s'arrêter après cinq respirations, avec un message.

<details>
<summary>Une solution</summary>

Remplacer `while True:`, la boucle sans fin, par une boucle qui compte :

```python norun
while compte < 5:
    ...
```

Puis ajouter cette ligne tout à la fin, sans décalage. Elle s'exécute quand la boucle est finie :

```python norun
dessiner('Bravo', 1)
```

</details>

**Dossier** : <LienSample id="projets/respiration" />.

**En Arduino** : [Une respiration guidée](/docs/software/arduino/projets/objets/respiration).

**Pour comprendre** : [Les formes](/docs/software/micropython/explorer/ecran/dessiner/formes).
