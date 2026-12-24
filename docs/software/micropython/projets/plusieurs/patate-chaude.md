---
title: La patate chaude
sidebar_position: 1
description: 'La passer avant la fin du temps, par radio.'
---

<!-- cspell:ignore activites projets -->

# La patate chaude

Un jeu à partir de deux cartes. A lance la partie. La carte qui a la patate bipe de plus en plus vite : appuyer sur A pour la passer à une autre, prise au hasard. La passer coûte une seconde, et à la dernière il est trop tard. Celle qui la tient quand le temps est écoulé a perdu, et relance la partie avec A.

**Matériel** : deux cartes ou plus, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune. Sans carte, l'ouvrir dans deux onglets de STeaMi Python (voir [À plusieurs cartes](/docs/software/micropython/projets/plusieurs)).

![Écran rond de la carte : un grand disque jaune, la patate, et A : passer !](/img/software/micropython/projets/patate-chaude.webp)

```python file=.external/micropython-steami-sample/examples/projets/patate-chaude/main.py

```

Chaque annonce ressemble à `7:BC46:12` : la septième passe, la patate chez BC46, encore 12 secondes. Une carte qui entend un numéro plus grand que le sien prend cette nouvelle et la répète. Si la carte qui a la patate s'éteint ou s'éloigne, toutes peuvent relancer.

**Défi** : à trois cartes ou plus, interdire de rendre la patate à celle qui vient de la donner.

<details>
<summary>Une solution</summary>

Retenir qui avait la patate avant chaque nouvelle. D'abord, au début du programme :

```python norun
precedent = ''  # la carte qui l'avait avant
```

Dans la boucle, juste avant de prendre la nouvelle :

```python norun
        precedent = porteur
        passe, porteur, reste = nouvelle
```

Enfin dans `donner()`, avant le tirage. `or autres` garde toutes les cartes si le tri n'en laisse aucune, à deux joueurs par exemple :

```python norun
    autres = [carte for carte in autres if carte != precedent] or autres
```

</details>

**Dossier** : <LienSample id="projets/patate-chaude" />.

**En Arduino** : [La patate chaude](/docs/software/arduino/projets/plusieurs/patate-chaude).

**Pour comprendre** : [Messages radio](/docs/software/micropython/explorer/radio/messages-radio).
