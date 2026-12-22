---
title: Ne perdre aucun appui
sidebar_position: 2
description: 'Les appuis brefs faits pendant que le programme travaille.'
---

<!-- cspell:ignore activites projets -->

# Ne perdre aucun appui

Un programme ne lit pas toujours les boutons à temps : il dessine sur l'écran, attend une mesure, ou dort. `Buttons` retrouve quand même, à l'appel suivant, un appui bref fait entre deux appels, quel que soit le temps écoulé :

- **A, B et MENU** : `begin()` met une interruption sur les deux fronts de chaque broche, qui fait l'anti-rebond au moment du front. Un appui bref donne, à l'appel suivant, `was_pressed()` et `was_released()` à `True`, et `is_pressed()` à `False`. `get_presses()` compte chacun des appuis faits entre deux appels.
- **D-PAD** : l'expandeur n'a pas d'interruption vers le microcontrôleur (sa broche `INT_EXPANDER`, PB0, partage la ligne d'interruption EXTI 0 avec MENU, PA0). Chaque appel lit le registre de capture de l'expandeur, qui garde le premier changement arrivé depuis la lecture précédente. Quand une lecture trouve un changement, l'appel relit l'expandeur 20 ms plus tard et ne garde que le niveau d'alors, pour ignorer les rebonds : cet appel dure 20 ms de plus, 40 ms au plus. Un appui bref sur une flèche donne alors la même chose que sur A. En revanche, **deux appuis sur les flèches entre deux lectures n'en donnent qu'un** : l'expandeur ne garde que le premier changement.

Ce programme lit les boutons une seule fois par seconde. Pendant chaque seconde, taper plusieurs fois sur A, puis sur UP :

```python file=.external/micropython-steami-sample/examples/io/appuis-boucle-lente/main.py

```

**Dossier** : <LienSample id="io/appuis-boucle-lente" />.

Chaque ligne donne tous les appuis sur A de la seconde écoulée, mais au plus un appui sur UP : une boucle qui doit compter les appuis rapides sur une flèche lit les boutons souvent, toutes les 5 ms par exemple, comme le programme de la page [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons#lire-les-sept-boutons).

Avec plusieurs objets `Buttons` dans un même programme, les appuis brefs faits entre deux appels vont à celui qui a été démarré ou appelé en dernier. Un seul objet suffit, partagé par tout le programme.
