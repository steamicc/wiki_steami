---
title: Le piano au D-PAD
sidebar_position: 8
description: "Une note par direction, jouée tant qu'elle est tenue."
---

<!-- cspell:ignore activites projets appuyes frequence relachement -->

# Le piano au D-PAD

Un petit piano de quatre notes : haut joue do, droite ré, bas mi et gauche fa, tant que le bouton est tenu. Un deuxième bouton enfoncé en même temps monte d'une octave. MENU arrête le programme.

**Ce qu'on observe** : la console écrit `Piano du D-PAD`, puis la note de chaque bouton et le mode d'emploi. Tant qu'un bouton reste enfoncé, le buzzer joue sa note sans s'arrêter : do (C4, 262 Hz), ré (D4, 294 Hz), mi (E4, 330 Hz) ou fa (F4, 349 Hz). La console écrit chaque nouvelle note, par exemple `Note : UP - 262 Hz (octave basse)`. Le son s'arrête au relâchement. Avec deux boutons ou plus enfoncés ensemble, le buzzer joue la note d'un seul d'entre eux, une octave plus haut (fréquence doublée, à 1 Hz près) : celle de haut si haut est enfoncé, sinon de droite, puis de bas et de gauche. Par exemple, haut et gauche ensemble donnent `Note : UP - 523 Hz (octave haute)`, et droite et bas `Note : RIGHT - 587 Hz (octave haute)`. Un appui sur MENU fait écrire `Bouton MENU appuyé, arrêt du piano.` et arrête le programme. **Arrêter** fait écrire `Piano arrêté.` Dans les deux cas, le buzzer se tait. Si le D-PAD ne répond pas, la console écrit `D-PAD absent :` suivi de la raison, et le programme s'arrête.

```python file=.external/micropython-steami-sample/examples/mcp23009e/dpad-piano/main.py

```

**Dossier** : <LienSample id="mcp23009e/dpad-piano" />.

**Comment ça marche** : `Buttons` lit à la fois le D-PAD et le bouton MENU : `boutons.is_pressed("MENU")` dit si MENU est appuyé. Toutes les 20 ms, le programme lit d'abord MENU, puis la liste des flèches enfoncées, `boutons_appuyes()`, dans l'ordre du tuple `NOMS` : haut, droite, bas, gauche. `choisir_frequence()` prend le premier bouton de la liste, dans `NOTES_GRAVES` s'il est seul, dans `NOTES_AIGUES` sinon. `tone(fréquence)` sans durée lance un son qui dure jusqu'à `no_tone()`. Le programme ne relance le son et n'écrit une ligne que quand la note ou l'octave change, et appelle `no_tone()` quand plus aucun bouton n'est enfoncé. Après un appui sur MENU, il attend le relâchement du bouton (`attendre_relachement_menu()`) avant de sortir. Le bloc `finally` coupe le buzzer à la sortie, quelle qu'en soit la raison.

**En Arduino** : [Le piano au D-PAD](/docs/software/arduino/projets/musique/dpad-piano).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
