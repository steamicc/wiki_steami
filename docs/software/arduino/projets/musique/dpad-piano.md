---
title: Le piano au D-PAD
sidebar_position: 8
description: "Une note par direction, jouée tant qu'elle est tenue."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le piano au D-PAD

Un petit piano de quatre notes : haut joue do, droite ré, bas mi et gauche fa, tant que le bouton est tenu. Un deuxième bouton enfoncé en même temps monte d'une octave. MENU arrête le programme.

**Ce qu'on observe** : la console écrit `Piano du D-PAD`, entre deux lignes de `=`, puis la note de chaque bouton (`HAUT    -> do`, et ainsi de suite), `Deux flèches ou plus -> octave supérieure` et `MENU    -> quitter`. Tant qu'un bouton reste enfoncé, le buzzer joue sa note sans s'arrêter : do (C4, 262 Hz), ré (D4, 294 Hz), mi (E4, 330 Hz) ou fa (F4, 349 Hz). La console écrit chaque nouvelle note, par exemple `Note : HAUT - 262 Hz (octave basse)`. Le son s'arrête au relâchement. Avec deux boutons ou plus enfoncés ensemble, le buzzer joue une seule note, une octave plus haut (fréquence doublée, à 1 Hz près) : celle du premier bouton dans l'ordre haut, droite, bas, gauche. Par exemple, haut et gauche ensemble donnent `Note : HAUT - 523 Hz (octave haute)`. Un appui sur le bouton MENU fait écrire `Bouton MENU appuyé, arrêt du piano.` : au relâchement de MENU, le buzzer se tait, et le programme ne fait plus rien jusqu'au prochain démarrage de la carte (bouton Reset ou nouveau téléversement).

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/dpad-piano/dpad-piano.ino

```

**Comment ça marche** : le tableau `kKeys` donne, pour chaque bouton, sa broche, son nom et ses deux fréquences, en hertz : `lowHz` pour l'octave du bas, `highHz` pour celle du haut. Toutes les 20 ms, `loop()` lit d'abord le bouton MENU, relié directement au microcontrôleur : `pinMode(MENU_BUTTON, INPUT_PULLUP)` le règle en entrée avec résistance de rappel, et `digitalRead()` le lit, `LOW` quand il est appuyé. Puis elle lit les quatre boutons du D-PAD dans l'ordre de `kKeys`, retient le premier enfoncé et compte les autres : deux boutons ou plus choisissent `highHz`.

`tone(SPEAKER, fréquence)`, sans durée, lance un son qui dure jusqu'à `noTone(SPEAKER)` (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)). Le programme ne relance le son et n'écrit une ligne que quand le bouton ou l'octave change : `lastKey`, `lastHigh` et `lastFrequency` retiennent la note en cours. Quand plus aucun bouton n'est enfoncé, il appelle `noTone()`. Après MENU, `wait_menu_release()` attend le relâchement, puis `noTone()` coupe le son et la variable `running` passe à `false` : chaque tour de `loop()` s'arrête alors dès sa première ligne.

**En MicroPython** : [Le piano au D-PAD](/docs/software/micropython/projets/musique/dpad-piano), avec les mêmes notes ; la console y donne les noms des boutons en anglais.

<EssayerExemple id="mcp23009e/dpad-piano" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
