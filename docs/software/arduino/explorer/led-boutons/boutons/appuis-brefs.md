---
title: Ne perdre aucun appui
sidebar_position: 2
description: 'Les appuis brefs faits pendant que le programme travaille.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Ne perdre aucun appui

![Un personnage glisse des lettres dans une boîte pendant qu'un autre, dos tourné, plante un clou](/img/software/explorer/boutons-appuis-brefs-banniere.webp)

Un croquis ne lit pas toujours les boutons à temps : il dessine sur l'écran, attend une mesure, ou fait un `delay()`. `SteamiButtons` retrouve quand même, à l'appel suivant, un appui bref fait entre deux appels, quel que soit le temps écoulé :

- **A, B et MENU** : `begin()` met une interruption sur les deux fronts de chaque broche, qui fait l'anti-rebond au moment du front. Un appui bref donne, à l'appel suivant, `wasPressed()` et `wasReleased()` à `true`, et `isPressed()` à `false`. `getPresses()` compte chacun des appuis faits entre deux appels.
- **D-PAD** : l'extenseur n'a pas d'interruption vers le microcontrôleur (sa broche `INT_EXPANDER`, PB0, partage la ligne d'interruption EXTI 0 avec MENU, PA0). Chaque appel lit le registre de capture de l'extenseur, qui garde le premier changement arrivé depuis la lecture précédente. Quand une lecture trouve un changement, l'appel relit l'extenseur 20 ms plus tard et ne garde que le niveau d'alors, pour ignorer les rebonds : cet appel dure 20 ms de plus, 40 ms au plus. Un appui bref sur une flèche donne alors la même chose que sur A. En revanche, **deux appuis sur les flèches entre deux lectures n'en donnent qu'un** : l'extenseur ne garde que le premier changement.

Ce croquis lit les boutons une seule fois par seconde :

```cpp file=.external/arduino-steami-sample/examples/io/appuis-boucle-lente/appuis-boucle-lente.ino

```

<EssayerExemple id="io/appuis-boucle-lente" source="sample" />

## Essayer

[![Entre deux lectures séparées d'une seconde, trois tapes sur A comptent pour trois appuis, trois tapes sur UP pour un seul](/img/diagrams/commandes-appuis-brefs.svg)](pathname:///img/diagrams/commandes-appuis-brefs.svg)

1. Lancer le croquis : le moniteur série écrit `Taper plusieurs fois sur A ou sur UP`, puis une ligne par seconde.
2. Taper trois fois de suite sur le bouton A : la ligne suivante écrit `A : 3 appui(s), UP : 0 appui(s)`. Si une ligne s'écrit pendant les tapes, elles se partagent entre deux lignes.
3. Taper trois fois aussi vite sur la flèche du haut : la ligne écrit `A : 0 appui(s), UP : 1 appui(s)`. Les deux autres tapes sont perdues.

## Comment ça marche

Chaque ligne donne tous les appuis sur A de la seconde écoulée, mais au plus un appui sur UP : un croquis qui doit compter les appuis rapides sur une flèche lit les boutons souvent, toutes les 5 ms par exemple, comme le croquis de la page [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons#lire-les-sept-boutons).

Avec plusieurs objets `SteamiButtons` dans un même croquis, les appuis brefs faits entre deux appels vont à celui qui a été démarré ou appelé en dernier. Un seul objet suffit, partagé par tout le croquis.

Un croquis qui met sa propre interruption (`attachInterrupt()`) sur `A_BUTTON`, `B_BUTTON` ou `MENU_BUTTON`, ou sur une autre broche de la même ligne EXTI (0 pour MENU, 7 pour A, 8 pour B), remplace celle de `SteamiButtons` : ce bouton n'est alors lu qu'à chaque appel. Avec le cœur STM32duino, un `detachInterrupt()` sur une broche des lignes EXTI 5 à 9 (P1, P2, P7, P10, P12, les broches Jacdac) coupe aussi les interruptions de A et de B, jusqu'au `attachInterrupt()` suivant.
