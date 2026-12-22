---
title: Boutons et D-PAD
sidebar_position: 2
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

La carte a sept boutons utilisateur : A, B et MENU, reliés directement au microcontrôleur, et les quatre flèches du D-PAD (UP, DOWN, LEFT, RIGHT), reliées à l'expandeur d'entrées-sorties MCP23009E du bus I²C interne. Tous sont actifs à l'état bas : un appui relie la broche à la masse.

La classe `Buttons` de la couche [`steami`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) lit les sept boutons de la même façon, sans s'occuper de l'expandeur. C'est l'équivalent MicroPython de la classe `SteamiButtons` de la bibliothèque Arduino (voir [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons) en Arduino).

## Lire les sept boutons

Ce programme de la bibliothèque affiche chaque appui et chaque relâchement :

```python file=.external/micropython-steami-lib/lib/steami/examples/buttons.py

```

Au lancement, il affiche `Buttons ready.`, puis une ligne par appui et par relâchement. Un appui bref sur A, puis deux appuis sur UP, donnent :

```text
Buttons ready.
A pressed (+1, total 1)
A released
UP pressed (+1, total 1)
UP released
UP pressed (+1, total 2)
UP released
```

Le premier nombre est le nombre d'appuis arrivés depuis le tour de boucle précédent, le second le total pour ce bouton depuis le lancement : chaque bouton a son propre total. Les noms des boutons sont des textes : `"A"`, `"B"`, `"MENU"`, `"UP"`, `"DOWN"`, `"LEFT"` et `"RIGHT"`. Un autre nom lève `ValueError`.

Si l'expandeur ne répond pas, `begin()` renvoie `False` et le programme affiche `D-pad unavailable:` suivi de la raison (`error()`) : A, B et MENU marchent quand même, et les flèches restent lues relâchées. Les appuis comptent à partir du premier appel qui lit les boutons (`is_pressed()`, `was_pressed()`, `get_presses()`…), pas à partir de `begin()` : un appui fait avant cet appel, ou un bouton déjà enfoncé à ce moment, ne compte pas.

L'exemple est détaillé dans [Exemples STEAMI](/docs/software/micropython/reference/exemples/steami-board/entrees-sorties/boutons).

## Les méthodes

| Méthode                        | Résultat                                                                                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `is_pressed(nom)`              | `True` tant que le bouton est enfoncé                                                                                                                                           |
| `was_pressed(nom)`             | `True` une fois par appui, depuis la question précédente pour ce bouton                                                                                                         |
| `was_released(nom)`            | `True` une fois par relâchement, depuis la question précédente pour ce bouton                                                                                                   |
| `get_presses(nom)`             | Le nombre d'appuis depuis le `get_presses()` précédent pour ce bouton, puis 0. Il s'arrête à 255, comme `get_presses()` sur la carte micro:bit                                  |
| `wait_for_press(timeout_ms)`   | Attend un nouvel appui et renvoie le nom du bouton ; `None` au bout de `timeout_ms` millisecondes. Sans argument, attend sans limite                                            |
| `begin()`, `error()`, `chip()` | Comme pour les capteurs (voir [Avant de commencer](/docs/software/micropython/reference/capteurs#avant-de-commencer)) : `begin()` renvoie `True` si l'expandeur du D-PAD répond |

`was_pressed()` et `was_released()` sont des drapeaux : plusieurs appuis entre deux questions n'en donnent qu'un. `get_presses()` compte chaque appui, indépendamment de `was_pressed()` et de `wait_for_press()` : c'est lui qu'utilise l'exemple ci-dessus. L'anti-rebond est le même qu'en Arduino : un changement est pris tout de suite, puis les rebonds des 20 ms qui suivent sont ignorés.

## Attendre un appui

`wait_for_press()` attend un nouvel appui sur l'un des sept boutons et renvoie son nom. Les appuis faits avant l'appel sont oubliés, et un bouton déjà enfoncé doit d'abord être relâché. Ce programme s'arrête après 10 secondes sans appui, ou sur MENU :

```python file=.external/micropython-steami-sample/examples/io/attendre-un-appui/main.py

```

**Dossier** : <LienSample id="io/attendre-un-appui" />.

## Les appuis brefs entre deux appels

Un programme ne lit pas toujours les boutons à temps : il dessine sur l'écran, attend une mesure, ou dort. `Buttons` retrouve quand même, à l'appel suivant, un appui bref fait entre deux appels, quel que soit le temps écoulé :

- **A, B et MENU** : `begin()` met une interruption sur les deux fronts de chaque broche, qui fait l'anti-rebond au moment du front. Un appui bref donne, à l'appel suivant, `was_pressed()` et `was_released()` à `True`, et `is_pressed()` à `False`. `get_presses()` compte chacun des appuis faits entre deux appels.
- **D-PAD** : l'expandeur n'a pas d'interruption vers le microcontrôleur (sa broche `INT_EXPANDER`, PB0, partage la ligne d'interruption EXTI 0 avec MENU, PA0). Chaque appel lit le registre de capture de l'expandeur, qui garde le premier changement arrivé depuis la lecture précédente. Quand une lecture trouve un changement, l'appel relit l'expandeur 20 ms plus tard et ne garde que le niveau d'alors, pour ignorer les rebonds : cet appel dure 20 ms de plus, 40 ms au plus. Un appui bref sur une flèche donne alors la même chose que sur A. En revanche, **deux appuis sur les flèches entre deux lectures n'en donnent qu'un** : l'expandeur ne garde que le premier changement.

Ce programme lit les boutons une seule fois par seconde. Pendant chaque seconde, taper plusieurs fois sur A, puis sur UP :

```python file=.external/micropython-steami-sample/examples/io/appuis-boucle-lente/main.py

```

**Dossier** : <LienSample id="io/appuis-boucle-lente" />.

Chaque ligne donne tous les appuis sur A de la seconde écoulée, mais au plus un appui sur UP : une boucle qui doit compter les appuis rapides sur une flèche lit les boutons souvent, toutes les 5 ms par exemple, comme l'exemple [`buttons.py`](/docs/software/micropython/reference/exemples/steami-board/entrees-sorties/boutons).

Avec plusieurs objets `Buttons` dans un même programme, les appuis brefs faits entre deux appels vont à celui qui a été démarré ou appelé en dernier. Un seul objet suffit, partagé par tout le programme.

## Compter les tapes

Ce programme compte les tapes brèves sur les sept boutons pendant 20 secondes, en direct à l'écran, avec `Buttons` et `Screen`. Après un compte à rebours 3-2-1, l'écran donne une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE et DROITE), en gris tant que le bouton n'a aucune tape, et les secondes restantes dans le titre (« reste 12 s »). Les tapes faites pendant le compte à rebours ne sont pas comptées. À la fin, le titre devient `TOTAL` suivi du nombre de tapes, et les lignes gardent les totaux. Un appui sur MENU recommence au compte à rebours ; les autres boutons ne font rien. La console reçoit une ligne à chaque nouvelle tape (`A +2 (total 5)`, le nombre de tapes lues d'un coup, puis le total du bouton), puis les totaux. Le programme n'utilise ni LED ni buzzer.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : reste 15 s en haut, puis les compteurs des boutons A, B, MENU, HAUT, BAS, GAUCHE et DROITE, tous à 0, et Tapez ! en bas](/img/software/micropython/activites/compteur-de-tapes-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : reste 17 s en haut, puis les compteurs des boutons A, B, MENU, HAUT, BAS, GAUCHE et DROITE, tous à 0, et Tapez ! en bas](/img/software/micropython/activites/compteur-de-tapes-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/io/compteur-de-tapes/main.py

```

**Dossier** : <LienSample id="io/compteur-de-tapes" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : reste 14 s en haut, une ligne par bouton (A, B, MENU, HAUT, BAS, GAUCHE, DROITE) à 0, et Tapez ! en bas](/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp)

</Release>
</ReleaseTabs>

Les comptes viennent de `get_presses()` : chaque appel rend les appuis faits sur ce bouton depuis l'appel précédent, si bien que plusieurs tapes entre deux lectures comptent toutes, là où `was_pressed()` n'en rendrait qu'une. Juste avant les 20 secondes, un `get_presses()` par bouton oublie les tapes faites pendant le compte à rebours. Dessiner l'écran prend du temps : le programme ne le redessine que quand un compte change ou que la seconde affichée change, lit les boutons toutes les 5 ms environ entre deux dessins, et une dernière fois après la fin des 20 secondes, pour garder les tapes faites pendant le dernier dessin. Pendant un dessin, A, B et MENU ne perdent aucune tape ; en revanche, deux tapes sur les flèches pendant un même dessin n'en donnent qu'une (voir [Les appuis brefs entre deux appels](#les-appuis-brefs-entre-deux-appels)).

## Le D-PAD et les callbacks de l'expandeur

`Buttons` suit les quatre flèches avec `watch_changes()`, une méthode du driver [`mcp23009e`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e) : un suivi que les callbacks du programme ne remplacent pas. Le programme peut donc enregistrer ses propres callbacks sur une flèche, avec `interrupt_on_falling()` (appui), `interrupt_on_rising()` (relâchement) ou `interrupt_on_change()` (les deux) de l'expandeur partagé `Steami.mcp23009e()`, sans gêner `Buttons`. Les numéros des flèches sont dans `mcp23009e.const` : `MCP23009_BTN_UP` (GP7), `MCP23009_BTN_DOWN` (GP5), `MCP23009_BTN_LEFT` (GP6) et `MCP23009_BTN_RIGHT` (GP4).

Sans interruption vers le microcontrôleur, ces callbacks sont appelés pendant les appels de `Buttons` : la boucle du programme doit continuer à lire les boutons. Une exception levée par un callback est affichée et n'arrête pas l'appel.

```python file=.external/micropython-steami-sample/examples/io/callbacks-dpad/main.py

```

**Dossier** : <LienSample id="io/callbacks-dpad" />.

Le callback voit les mêmes appuis que `was_pressed()`, mais sans anti-rebond : il est appelé à chaque passage à 0 que trouve une lecture de l'expandeur, et un rebond de la flèche peut l'appeler une fois de plus. Le nombre du callback peut donc dépasser celui de `Buttons`. Pour compter les appuis, préférer `was_pressed()` ou `get_presses()`. `disable_interrupt()` retire seulement les callbacks du programme : `Buttons` continue à suivre la flèche. Après un `reset()` de l'expandeur, ou un `power_on()` qui suit un `power_off()`, l'appel suivant de `Buttons` remet en place le suivi des flèches (tant que l'expandeur est éteint, elles sont lues relâchées).

:::caution La ligne d'interruption 0

Les exemples du driver `mcp23009e` qui créent l'expandeur avec `MCP23009E(..., interrupt_pin=Pin("INT_EXPANDER"))` (le programme `reaction_timer` du sample et `sleep_on_button.py` de la bibliothèque) prennent la ligne EXTI 0, celle de MENU. Dans un même programme que `Buttons`, si l'expandeur a pris la ligne en premier, MENU n'est plus lu qu'à chaque appel ; si `Buttons` l'a prise en premier, le `Pin.irq()` suivant lève `OSError`. Pour suivre le D-PAD à côté de `Buttons`, passer par `Steami.mcp23009e()`, comme ci-dessus.

:::

## Autres exemples du D-PAD

Deux autres programmes du dépôt d'exemples, qui se lancent depuis la page [Exemples MCP23009E](/docs/software/micropython/reference/exemples/mcp23009e) :

- [`music_player`](/docs/software/micropython/reference/exemples/mcp23009e#musicplayer) lit le D-PAD avec `Buttons`, puis fait jouer au buzzer, par `steami.tone()`, une courte mélodie de jeu vidéo à chaque appui sur une flèche du D-PAD : UP pour Tetris, DOWN pour Mario, LEFT pour Zelda, RIGHT pour Pokémon ([MusicPlayer](/docs/software/arduino/reference/exemples/mcp23009e#musicplayer) en Arduino) ;
- [`i2c_scan`](/docs/software/micropython/reference/exemples/mcp23009e#i2c_scan) remet l'expandeur à zéro par sa broche `RST_EXPANDER`, sans créer de pilote, puis cherche les composants qui répondent sur le bus I²C interne, `Steami.i2c()`, et sur le bus externe `I2C("I2CEXT")` (connecteurs STEMMA/Qwiic et broches P19/P20) : la console donne l'adresse de chacun, en hexadécimal et en décimal, et signale 0x20, l'adresse de l'expandeur MCP23009E.

Exemples à essayer sur la carte : [Exemples MCP23009E](/docs/software/micropython/reference/exemples/mcp23009e).

## Sans la couche `steami`

A, B et MENU se lisent aussi avec `machine.Pin`, en entrée avec la résistance de tirage (`Pin.PULL_UP`) : `value()` vaut 0 quand le bouton est enfoncé.

```python run
from machine import Pin

bouton_a = Pin("A_BUTTON", Pin.IN, Pin.PULL_UP)
print("A enfoncé" if bouton_a.value() == 0 else "A relâché")
```

Ce code lit le niveau à l'instant de l'appel, sans anti-rebond ni mémoire des appuis brefs. Les interruptions de broche (`Pin.irq()`) et leurs règles sont décrites dans [Timers et interruptions](/docs/software/micropython/explorer/avance/timers). Ne pas mélanger `Buttons` et un `Pin.irq()` sur ces trois boutons : `Buttons` prend déjà leurs lignes d'interruption (EXTI 7, 8 et 0).
