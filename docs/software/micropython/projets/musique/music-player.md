---
title: Le lecteur de musique
sidebar_position: 9
description: 'Choisir une des quatre mélodies avec le D-PAD.'
---

<!-- cspell:ignore activites projets duree Tetris -->

# Le lecteur de musique

Chaque bouton du D-PAD joue une courte mélodie, inspirée d'un jeu vidéo : haut pour Tetris, bas pour Mario, gauche pour Zelda, droite pour Pokémon.

**Ce qu'on observe** : la console écrit `Lecteur de mélodies — UP : Tetris, DOWN : Mario, LEFT : Zelda, RIGHT : Pokémon.` Chaque mélodie dure de 3 à 4,5 s environ. Pendant qu'elle joue, les boutons ne font rien ; un bouton gardé enfoncé relance la mélodie un dixième de seconde après sa fin. Si le composant ne répond pas, la console écrit `L'expandeur MCP23009E (I2C 0x20) n'a pas répondu.` et le programme s'arrête. **Arrêter** fait écrire `Lecteur arrêté.` et coupe le buzzer.

```python file=.external/micropython-steami-sample/examples/mcp23009e/music-player/main.py

```

**Dossier** : <LienSample id="mcp23009e/music-player" />.

**Comment ça marche** : la table `MELODIES` associe chaque bouton du D-PAD, par son nom, à sa mélodie. La boucle de `lecteur_de_musique()` la parcourt toutes les 100 ms avec `boutons.is_pressed()` et joue la mélodie du premier bouton trouvé enfoncé. La table est rangée dans l'ordre droite, bas, gauche, haut : si deux boutons sont enfoncés ensemble, droite l'emporte, puis bas, gauche et haut.

Chaque mélodie est une suite de paires (fréquence en hertz, durée en millisecondes) : `NOTE_LA4` vaut 440 Hz, le la du diapason. Pour chaque note, `jouer()` appelle `tone(fréquence, durée)` de la couche `steami`, qui lance le son et l'arrête seul après la durée, puis `sleep_ms(duree_ms * 13 // 10)` attend 30 % de plus : ce court silence sépare les notes, et `no_tone()` coupe le buzzer (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)). Une fréquence `0` est un silence. Tant que `sleep_ms()` attend, le programme ne lit pas les boutons : c'est pourquoi une mélodie va toujours jusqu'au bout. Le réglage des boutons, `boutons.begin()`, est le premier échange avec le composant : s'il échoue, la fonction écrit le message d'absence et s'arrête. Le bloc `try` attrape Ctrl-C (`KeyboardInterrupt`), et le bloc `finally` coupe le buzzer à la sortie.

**En Arduino** : [Le lecteur de musique](/docs/software/arduino/projets/musique/music-player), avec les mêmes mélodies.

**Pour comprendre** : [Buzzer](/docs/software/micropython/explorer/son/buzzer).
