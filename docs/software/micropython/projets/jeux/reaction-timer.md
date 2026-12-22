---
title: Le chronomètre de réaction
sidebar_position: 9
description: "Appuyer dès que GO ! s'écrit dans la console : combien de millisecondes ?"
---

<!-- cspell:ignore activites projets appuye getrandbits -->

# Le chronomètre de réaction

Un jeu de réflexes en cinq manches : attendre que `GO !` s'écrive dans la console, puis appuyer le plus vite possible sur n'importe quel bouton du D-PAD. Le programme donne le temps de réaction de chaque manche, puis le meilleur et la moyenne.

**Ce qu'on observe** : la console écrit `Chronomètre de réaction`, `Appuyer sur un bouton du D-PAD quand GO ! s'écrit.` et `Ne pas appuyer trop tôt.` Chaque manche écrit `Manche 1`, puis, après une attente au hasard d'une à cinq secondes environ, `GO !`. Après l'appui, la console écrit le bouton, `Bouton : UP`, et le temps de réaction, par exemple `Temps de réaction : 254 ms`. Un appui pendant l'attente fait écrire `Trop tôt ! Faux départ sur UP` : la manche est perdue et ne compte pas dans les résultats, mais compte parmi les cinq. Après la cinquième manche, la console écrit `Terminé !`, le nombre de manches valables (`Manches valides : 4 / 5`), le meilleur temps (`Meilleur :`) et la moyenne (`Moyenne :`), en millisecondes, ou `Aucune manche valide.` si aucune manche n'est valable. **Le programme s'arrête alors.** Le signal de départ n'apparaît que dans la console : ni la LED ni le buzzer ne servent, et le temps mesuré comprend le délai d'affichage de `GO !`.

```python file=.external/micropython-steami-sample/examples/mcp23009e/reaction-timer/main.py

```

**Dossier** : <LienSample id="mcp23009e/reaction-timer" />.

**Comment ça marche** : le programme détecte les appuis par **interruption**. Il pilote donc directement le composant du D-PAD, le MCP23009E : la classe `Buttons` ne donne pas l'heure de l'appui et ne laisse pas la ligne d'interruption au programme. Le pilote `MCP23009E` se crée sur le bus interne, `Steami.i2c()`, avec la ligne `INT_EXPANDER`, et `interrupt_on_falling()` enregistre une fonction pour chacun des quatre boutons. `fabriquer_callback()` fabrique ces fonctions : chacune garde le nom de son bouton, et au premier appui après `GO !` (variable `attente_appui`), note ce nom dans `bouton_appuye` et l'heure dans `heure_appui`, avec `ticks_ms()`. Le programme principal, lui, attend en boucle, par pauses d'une milliseconde, que `bouton_appuye` soit rempli, puis calcule le temps de réaction avec `ticks_diff()`. La fonction s'exécute un peu après l'appui, une fois que le pilote a lu le composant sur le bus : le temps est juste à quelques millisecondes près.

L'attente est tirée avec `1000 + (getrandbits(12) % 4001)` : de 1 000 à 5 000 ms. Avant de la tirer, le programme attend que tous les boutons soient relâchés. Pendant l'attente, il lit les quatre boutons par scrutation avec `get_level()` toutes les 10 ms et compte 10 ms par tour : l'attente réelle est un peu plus longue que le nombre tiré, car chaque tour lit aussi les quatre boutons sur le bus. Un bouton trouvé enfoncé est un faux départ. Les interruptions des appuis faits pendant cette attente arrivent aussi, mais les fonctions les ignorent, car `attente_appui` vaut alors `False`.

**En Arduino** : [Le chronomètre de réaction](/docs/software/arduino/projets/jeux/reaction-timer) donne le départ avec la LED RGB, se joue avec le seul bouton haut, sans faux départ, et enchaîne les manches sans fin.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
