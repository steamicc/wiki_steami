---
title: Ne perdre aucun appui
sidebar_position: 2
description: 'Les appuis brefs faits pendant que le programme travaille.'
---

<!-- cspell:ignore activites projets -->

# Ne perdre aucun appui

![Un personnage glisse des lettres dans une boîte pendant qu'un autre, dos tourné, plante un clou](/img/software/explorer/boutons-appuis-brefs-banniere.webp)

Un programme ne lit pas toujours les boutons à temps : il dessine sur l'écran, attend une mesure, ou dort. `Buttons` retrouve quand même, à l'appel suivant, un appui bref fait entre deux appels, quel que soit le temps écoulé :

- **A, B et MENU** : `begin()` met une interruption sur les deux fronts de chaque broche, qui fait l'anti-rebond au moment du front. Un appui bref donne, à l'appel suivant, `was_pressed()` et `was_released()` à `True`, et `is_pressed()` à `False`. `get_presses()` compte chacun des appuis faits entre deux appels.
- **D-PAD** : l'expandeur n'a pas d'interruption vers le microcontrôleur (sa broche `INT_EXPANDER`, PB0, partage la ligne d'interruption EXTI 0 avec MENU, PA0). Chaque appel lit le registre de capture de l'expandeur, qui garde le premier changement arrivé depuis la lecture précédente. Quand une lecture trouve un changement, l'appel relit l'expandeur 20 ms plus tard et ne garde que le niveau d'alors, pour ignorer les rebonds : cet appel dure 20 ms de plus, 40 ms au plus. Un appui bref sur une flèche donne alors la même chose que sur A. En revanche, **deux appuis sur les flèches entre deux lectures n'en donnent qu'un** : l'expandeur ne garde que le premier changement.

Ce programme lit les boutons une seule fois par seconde, pendant 10 secondes :

```python file=.external/micropython-steami-sample/examples/io/appuis-boucle-lente/main.py

```

**Dossier** : <LienSample id="io/appuis-boucle-lente" />.

## Essayer

[![Entre deux lectures séparées d'une seconde, trois tapes sur A comptent pour trois appuis, trois tapes sur UP pour un seul](/img/diagrams/commandes-appuis-brefs.svg)](pathname:///img/diagrams/commandes-appuis-brefs.svg)

1. Lancer le programme : la console écrit `Taper plusieurs fois sur A ou sur UP, pendant 10 secondes`, puis une ligne par seconde.
2. Taper trois fois de suite sur le bouton A : la ligne suivante écrit `A : 3 appui(s), UP : 0 appui(s)`. Si une ligne s'écrit pendant les tapes, elles se partagent entre deux lignes.
3. Taper trois fois aussi vite sur la flèche du haut : la ligne écrit `A : 0 appui(s), UP : 1 appui(s)`. Les deux autres tapes sont perdues.
4. Au bout de dix lignes, le programme se termine. Le relancer pour recommencer.

## Comment ça marche

Chaque ligne donne tous les appuis sur A de la seconde écoulée, mais au plus un appui sur UP : une boucle qui doit compter les appuis rapides sur une flèche lit les boutons souvent, toutes les 5 ms par exemple, comme le programme de la page [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons#lire-les-sept-boutons).

Avec plusieurs objets `Buttons` dans un même programme, les appuis brefs faits entre deux appels vont à celui qui a été démarré ou appelé en dernier. Un seul objet suffit, partagé par tout le programme.
