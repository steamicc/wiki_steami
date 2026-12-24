---
title: Une boule magique
sidebar_position: 3
description: 'Poser une question, retourner la carte, lire la réponse.'
---

<!-- cspell:ignore activites projets reponse retournee -->

# Une boule magique

Penser à une question dont la réponse est oui ou non. Poser la carte écran vers le bas, puis la retourner : une réponse remonte peu à peu à la surface.

![Écran rond de la carte : une réponse en blanc dans un triangle bleu](/img/software/micropython/projets/boule-magique.webp)

```python file=.external/micropython-steami-sample/examples/projets/boule-magique/main.py

```

Le programme attend `SCREEN_DOWN`, **puis** `SCREEN_UP`. La variable `retournee` se souvient de la première position : sans elle, une carte simplement posée écran vers le haut répondrait sans arrêt.

**Défi** : ne jamais donner deux fois de suite la même réponse.

<details>
<summary>Une solution</summary>

Créer `reponse = None` avant la boucle principale, puis tirer de nouveau tant que la réponse est la même :

```python norun
        ancienne = reponse
        while reponse == ancienne:
            reponse = choice(REPONSES)
```

</details>

**Dossier** : <LienSample id="projets/boule-magique" />.

**En Arduino** : [Une boule magique](/docs/software/arduino/projets/jeux/boule-magique).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
