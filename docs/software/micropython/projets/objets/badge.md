---
title: Un badge animé
sidebar_position: 1
description: 'Son nom, entouré de points qui tournent.'
---

<!-- cspell:ignore activites projets -->

# Un badge animé

Écrire son nom à la place de `'Camille'`, huit lettres au plus. A change la couleur, B ajoute un visage. Posée écran vers le bas, la carte efface son dessin.

![Écran rond de la carte : Camille en jaune, entouré de douze points dont trois allumés](/img/software/micropython/projets/badge.webp)

```python file=.external/micropython-steami-sample/examples/projets/badge/main.py

```

Trois points sur douze sont allumés, ceux dont le numéro donne 0 dans `(i - image) % 4`. `image` augmente à chaque tour de boucle : les points semblent tourner. Leurs places sont calculées une seule fois, au début, car cosinus et sinus prennent du temps.

**Défi** : ajouter sa classe ou son métier sous le nom.

<details>
<summary>Une solution</summary>

Une ligne suffit, à côté de celle qui écrit le nom :

```python norun
            ecran.text(NOM, color=couleur, scale=echelle)
            ecran.subtitle('4e B')
```

</details>

**Dossier** : <LienSample id="projets/badge" />.

**En Arduino** : [Un badge animé](/docs/software/arduino/projets/objets/badge).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
