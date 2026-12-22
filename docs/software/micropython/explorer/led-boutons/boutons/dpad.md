---
title: Réagir au D-PAD avec des fonctions
sidebar_position: 4
description: 'Une fonction appelée à chaque appui sur une flèche.'
---

<!-- cspell:ignore activites projets -->

# Réagir au D-PAD avec des fonctions

Au lieu de demander sans cesse si une flèche est appuyée, un programme peut donner une fonction à appeler à chaque appui : un callback. Celui-ci compte les appuis sur UP pendant 15 secondes, par un callback et par `was_pressed()`, et écrit les deux nombres.

`Buttons` suit les quatre flèches avec `watch_changes()`, une méthode du pilote [`mcp23009e`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e) : un suivi que les callbacks du programme ne remplacent pas. Le programme peut donc enregistrer ses propres callbacks sur une flèche, avec `interrupt_on_falling()` (appui), `interrupt_on_rising()` (relâchement) ou `interrupt_on_change()` (les deux) de l'expandeur partagé `Steami.mcp23009e()`, sans gêner `Buttons`. Les numéros des flèches sont dans `mcp23009e.const` : `MCP23009_BTN_UP` (GP7), `MCP23009_BTN_DOWN` (GP5), `MCP23009_BTN_LEFT` (GP6) et `MCP23009_BTN_RIGHT` (GP4).

Sans interruption vers le microcontrôleur, ces callbacks sont appelés pendant les appels de `Buttons` : la boucle du programme doit continuer à lire les boutons. Une exception levée par un callback est affichée et n'arrête pas l'appel.

```python file=.external/micropython-steami-sample/examples/io/callbacks-dpad/main.py

```

**Dossier** : <LienSample id="io/callbacks-dpad" />.

Le callback voit les mêmes appuis que `was_pressed()`, mais sans anti-rebond : il est appelé à chaque passage à 0 que trouve une lecture de l'expandeur, et un rebond de la flèche peut l'appeler une fois de plus. Le nombre du callback peut donc dépasser celui de `Buttons`. Pour compter les appuis, préférer `was_pressed()` ou `get_presses()`. `disable_interrupt()` retire seulement les callbacks du programme : `Buttons` continue à suivre la flèche. Après un `reset()` de l'expandeur, ou un `power_on()` qui suit un `power_off()`, l'appel suivant de `Buttons` remet en place le suivi des flèches (tant que l'expandeur est éteint, elles sont lues relâchées).

:::caution La ligne d'interruption 0

Les exemples du pilote `mcp23009e` qui créent l'expandeur avec `MCP23009E(..., interrupt_pin=Pin("INT_EXPANDER"))` (le programme `reaction_timer` du sample et `sleep_on_button.py` de la bibliothèque) prennent la ligne EXTI 0, celle de MENU. Dans un même programme que `Buttons`, si l'expandeur a pris la ligne en premier, MENU n'est plus lu qu'à chaque appel ; si `Buttons` l'a prise en premier, le `Pin.irq()` suivant lève `OSError`. Pour suivre le D-PAD à côté de `Buttons`, passer par `Steami.mcp23009e()`, comme ci-dessus.

:::
