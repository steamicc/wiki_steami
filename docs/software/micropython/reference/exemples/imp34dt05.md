---
title: Exemples IMP34DT05
sidebar_label: IMP34DT05 (microphone)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore dbfs sinc readinto memoryview selftest recognised leq passages  activites mediane -->

# Exemples IMP34DT05 : microphone

L'IMP34DT05 est un microphone **MEMS** : une minuscule membrane de silicium vibre avec la pression de l'air, et un circuit placé dans le même boîtier transforme ce mouvement en signal numérique. Il n'envoie pas des nombres, mais un flot de bits, en **modulation de densité d'impulsions** (_pulse density modulation_, PDM) : le microcontrôleur lui fournit une horloge, et le microphone répond par un bit, 0 ou 1, à chaque période. Plus la pression est forte à un instant, plus les 1 sont nombreux dans le flot. Le driver de la bibliothèque STeaMi transforme ce flot en échantillons sonores ordinaires.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le microphone est omnidirectionnel : il capte le son de toutes les directions. Ses caractéristiques, sa fiche technique et son schéma sont sur la page [Microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05).

L'IMP34DT05 est monté sur les trois releases de la carte, **V1c, V1b et V1a** (voir [Révisions de la carte](/docs/hardware/revisions)) : les trois exemples de cette page marchent sur toutes les cartes.

Ces exemples, `sound_level.py`, `clap_detector.py` et `frequency_meter.py`, sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/im34dt05/examples`}><code>lib/im34dt05/examples</code></a>, à la version <code>{micropython.version}</code> que suit ce wiki. Le dossier du driver s'appelle `im34dt05`, sans le P, pour des raisons historiques ; sa classe porte le vrai nom du composant, `IMP34DT05`. Les exemples écrivent leurs messages en anglais. Ils n'utilisent pas l'écran : il garde l'image du programme précédent, ce n'est pas une panne. La page [Microphone](../../explorer/son/microphone/index.md) donne la façon la plus simple de lire le son, avec la classe `Microphone` de la couche `steami` ; ici, les exemples utilisent directement le driver du composant.

Le driver fait partie du firmware MicroPython de la carte, avec son module écrit en C, `_im34dt05` : chaque exemple a un bouton **Essayer sur la carte**, qui propose au besoin d'installer la version suivie par le wiki (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Ils tournent jusqu'à un clic sur **Arrêter**, qui les interrompt comme Ctrl-C dans le REPL, puis redémarre MicroPython. Ils arrêtent alors le microphone dans leur bloc `finally`. Aucun n'écrit sur la carte.

## Le pilote en bref {#le-driver-en-bref}

Le microphone n'a ni registre, ni adresse I²C, ni identifiant : il n'est pas sur le [bus I²C interne](../../explorer/broches/i2c/index.md#bus-interne-i2c1), et le driver se crée sans argument, `IMP34DT05()`. Le constructeur ne touche pas à la carte. Tout passe par deux broches du STM32WB55 :

- `MIC_CLK` (broche PA3) porte l'horloge du microphone, à **1,28 MHz** ;
- `MIC_IN` (broche PA10) reçoit le flot de bits, un bit par période d'horloge : 1,28 million de bits par seconde.

Le STM32WB55 lit ce flot avec l'interface PDM de son périphérique audio **SAI1**, et un transfert DMA, sur le canal 1 du DMA2, le range en mémoire sans occuper le processeur. Toutes les 4 ms, une interruption du DMA convertit les bits reçus en **64 échantillons PCM** de 16 bits signés : un nombre de −32 768 à 32 767 par échantillon, 16 000 échantillons par seconde (16 kHz). La conversion est faite par le module `_im34dt05`, en C : elle reprend pas à pas celle du driver Arduino, elle-même tirée de la bibliothèque audio de STMicroelectronics, et enchaîne trois filtres :

1. un filtre **sinc3** fait la moyenne pondérée des bits et n'en garde qu'une valeur sur 8 ;
2. un filtre **sinc4** affine le résultat et n'en garde qu'une valeur sur 10. Il applique aussi le volume, un gain numérique : 5 par défaut, qui multiplie le signal par 10 (+20 dB) ;
3. un filtre passe-haut retire la composante continue, le décalage constant qui n'est pas du son.

Il faut donc 8 × 10 = 80 bits pour un échantillon : 1,28 MHz / 80 = 16 kHz. Échantillonné à 16 kHz, le son garde ses fréquences jusqu'à 8 kHz, la moitié de la fréquence d'échantillonnage : c'est assez pour la voix, un sifflement ou le buzzer de la carte.

Les exemples n'utilisent que quelques fonctions du driver :

- `begin()` configure SAI1 et le DMA, démarre l'horloge et attend que la sortie du microphone soit stable, en 150 ms environ : au démarrage, elle part loin de zéro, et les premiers niveaux seraient trop hauts de 10 dB environ. L'interface lit deux microphones par fil de données, un sur chaque front de l'horloge : `begin()` cherche lequel des deux porte celui de la carte. Si aucun flot de bits n'arrive, `begin()` renvoie `False` ; les exemples écrivent alors `Microphone not detected` (suivi, sauf dans `sound_level.py`, de `- check that this is a STeaMi board.`) puis s'arrêtent avec `raise SystemExit`.
- `end()` arrête le microphone et libère SAI1, son canal DMA et la mémoire du driver.
- `set_level_window_ms(ms)` règle la durée de la **fenêtre** sur laquelle le driver mesure le niveau sonore, de 1 à 4000 ms, 100 ms par défaut : une fenêtre courte (10 ms) attrape un claquement de mains, une fenêtre longue (200 ms ou plus) donne un niveau plus stable.
- `level_ready()` indique qu'une fenêtre s'est terminée depuis la dernière lecture du niveau par cet objet.
- `level()` renvoie les valeurs de la dernière fenêtre terminée, ensemble : `(rms, peak, dbfs, db_spl)`, et remet `level_ready()` à faux. `level_dbfs()` et `level_db_spl()` n'en renvoient qu'une. Avant la fin de la première fenêtre, `rms`, `dbfs` et `db_spl` valent `nan`, et `peak` vaut 0.
- `dominant_frequency_hz()` enregistre 32 ms de son et renvoie sa fréquence la plus forte, en hertz, ou `nan` sur un silence.
- `readinto(tampon, True)` copie les échantillons dans un tableau `array('h')` et attend qu'il soit plein ; le programme [Détecter la voix](/docs/software/micropython/explorer/son/microphone/voix) s'en sert.

Le paquet `im34dt05` offre aussi `compute_rms()` et `rms_to_dbfs()`, qui font les mêmes calculs sur des échantillons lus par le programme.

Le niveau sonore se donne de trois façons :

- **RMS** (_root mean square_, valeur efficace) : la racine de la moyenne des carrés des échantillons de la fenêtre, de 0 à 32 768. Elle mesure l'énergie du son, quel que soit le signe des échantillons. `peak` est la plus grande valeur absolue d'un échantillon de la fenêtre.
- **dBFS** (décibels par rapport à la pleine échelle) : `20 × log10(rms × √2 / 32768)`. 0 dBFS correspond à la sinusoïde la plus forte que les échantillons peuvent coder ; chaque baisse de 20 dB divise l'amplitude par 10. La valeur ne descend jamais sous −120 dBFS.
- **dB SPL** (niveau de pression acoustique, l'unité d'un sonomètre) : une **estimation**, calculée à partir de la sensibilité donnée par la fiche technique, −26 dBFS pour 94 dB SPL, et du volume. Au volume par défaut, elle vaut simplement le niveau en dBFS plus 100. Le microphone n'est pas étalonné : la sensibilité varie d'un exemplaire à l'autre, et un sonomètre pondère souvent les fréquences comme l'oreille, ce que le driver ne fait pas (voir [Ce que vaut l'estimation](/docs/software/micropython/explorer/son/microphone/niveau#ce-que-vaut-lestimation)).

Au volume par défaut, la lecture va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL environ, où le signal converti sature : un son très fort tout près du microphone, comme le buzzer de la carte ou un claquement de mains à quelques centimètres, atteint le maximum des échantillons.

Trois points comptent pour les exemples :

- **Une carte, un microphone.** Le module `_im34dt05` n'a qu'un flot : un programme utilise soit le driver, soit la classe `Microphone`, pas les deux.
- **Pas de calibration.** Un driver créé dans le programme, comme dans ces exemples, ne reçoit pas la calibration `mi` enregistrée dans la zone de configuration : ses dB SPL sont l'estimation brute. `set_level_offset(dB)` ajoute une correction fixe ; les exemples ne s'en servent pas (voir [Le décalage et la calibration](/docs/software/micropython/explorer/son/microphone/reglages#le-décalage-et-la-calibration)).
- **La mémoire.** `begin()` prend plusieurs kilo-octets de mémoire vive pour les tampons du DMA, l'anneau des échantillons et le filtre (voir [La mémoire et l'arrêt](../../explorer/son/microphone/index.md#la-mémoire-et-larrêt)). L'anneau garde 1024 échantillons, soit 64 ms de son : un programme qui lit les échantillons doit le faire plus souvent, sinon des échantillons se perdent.

## `sound_level.py` {#soundlevel}

**Ce qu'on observe** : la console écrit une ligne cinq fois par seconde, le niveau sonore estimé, en dB SPL, par exemple `51.3 dB SPL`. Sur une V1c, une pièce calme, ordinateur allumé, lit entre 50 et 53 dB SPL environ (voir [Ce que vaut l'estimation](/docs/software/micropython/explorer/son/microphone/niveau#ce-que-vaut-lestimation)). Parler, siffler ou claquer des mains près de la carte : la valeur monte, puis redescend dès que le silence revient.

[![Dans une pièce calme : 51.3 dB SPL. En parlant près de la carte : 72.6 dB SPL.](/img/diagrams/pilote-imp34dt05-niveau.svg)](pathname:///img/diagrams/pilote-imp34dt05-niveau.svg)

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/sound_level.py

```

**Comment ça marche** : c'est la version courte du croquis Arduino [SoundLevel](../../../arduino/reference/exemples/imp34dt05.md#soundlevel), qui écrit en plus la valeur efficace, le niveau en dBFS et une barre. `set_level_window_ms(200)` règle la fenêtre de mesure à 200 ms : le driver termine une fenêtre cinq fois par seconde. La boucle regarde toutes les 10 ms si une fenêtre est terminée ; dès que `level_ready()` est vrai, `level_db_spl()` donne le niveau de cette fenêtre et remet l'indicateur à faux jusqu'à la fenêtre suivante. Chaque fenêtre est ainsi écrite une seule fois. Le programme n'a jamais à lire les échantillons lui-même : l'interruption fait le calcul au fil de la conversion.

Le niveau en dB SPL se déduit de la valeur efficace. Avec une valeur efficace de 265, par exemple, le niveau vaut `20 × log10(265 × 1,414 / 32768)`, soit −38,8 dBFS, et l'estimation en dB SPL vaut −38,8 + 100, soit 61 dB SPL environ, le niveau d'une conversation. Le bloc `try` … `finally` arrête le microphone avec `end()`, même quand **Arrêter** interrompt la boucle.

## `clap_detector.py` {#clapdetector}

**Ce qu'on observe** : la console écrit `Clap your hands near the board.` Chaque claquement de mains près de la carte allume ou éteint la LED bleue, et la console écrit le numéro du claquement, la valeur du plus fort échantillon (`peak`) et le bruit de fond mesuré juste avant (`background RMS`), sous la forme `Clap #1  peak …  background RMS …`. Sans claquement, rien d'autre ne s'affiche après le premier message. Une voix ou un bruit continu ne déclenche en général rien, une fois le bruit de fond installé ; le début brusque d'un son fort tout près peut compter, comme un claquement de doigts ou un coup sur la table. **Arrêter** éteint la LED.

[![Un claquement de mains près de la carte allume la LED bleue et la console écrit Clap #1. Le claquement suivant éteint la LED et écrit Clap #2.](/img/diagrams/pilote-imp34dt05-claps.svg)](pathname:///img/diagrams/pilote-imp34dt05-claps.svg)

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/clap_detector.py

```

**Comment ça marche** : c'est le portage du croquis Arduino [ClapDetector](../../../arduino/reference/exemples/imp34dt05.md#clapdetector), avec les mêmes seuils. Un claquement de mains est un son très bref et très fort : il dure quelques millisecondes. Pour ne pas le diluer dans une moyenne, le programme règle la fenêtre de mesure à 10 ms (`WINDOW_MS`), et regarde le plus fort échantillon de chaque fenêtre, `peak`, plutôt que sa valeur efficace. Il interroge le driver toutes les millisecondes, bien plus souvent que la durée d'une fenêtre, pour n'en manquer aucune. Une fenêtre compte comme un claquement à deux conditions :

- **fort** : `peak` atteint au moins 8000 (`PEAK_MIN`), un quart environ de la valeur maximale d'un échantillon ;
- **soudain** : `peak` atteint au moins 8 fois le bruit de fond (`PEAK_RATIO`). Un son qui dure, comme une voix, fait monter le bruit de fond avec lui, et ne passe pas ce test.

Le bruit de fond, `background`, est une moyenne lente de la valeur efficace des fenêtres : la première fenêtre le donne tel quel, puis, à chaque fenêtre sans claquement, il ne fait que 2 % (`BACKGROUND_SMOOTHING`) du chemin vers la nouvelle valeur. Il suit ainsi les changements du bruit de la pièce en une demi-seconde environ (50 fenêtres de 10 ms), sans être emporté par un claquement isolé.

Après un claquement, le programme ignore le son pendant 300 ms (`HOLD_OFF_MS`) : l'écho du claquement sur les murs, et sa fin, ne comptent pas une deuxième fois. Si la pièce est bruyante ou si les claquements sont trop loin, ajuster `PEAK_MIN` et `PEAK_RATIO`. `Pin("LED_BLUE", Pin.OUT)` commande la LED bleue (voir [LEDs](../../explorer/led-boutons/leds.md)). Le bloc `try` … `finally` l'éteint et arrête le microphone quand le programme est interrompu.

## `frequency_meter.py` {#frequencymeter}

**Ce qu'on observe** : la console écrit `Make a sound: whistle, sing or play a note.`, puis trois ou quatre lignes par seconde. Quand un son assez fort arrive, une ligne donne sa fréquence dominante, la note la plus proche, l'écart avec cette note et le niveau, comme un accordeur. Pour un son de 440 Hz, le la du diapason, la ligne commence par `440.0 Hz  A4 +0 cents` ; pour un son de 3000 Hz, par `3000.0 Hz  F#7 +23 cents`. Le niveau suit entre parenthèses, par exemple `(-20 dBFS)`. Sous −50 dBFS, ou sans fréquence mesurable, la ligne est `(too quiet)`. Dans une pièce un peu bruyante, le bruit de fond peut dépasser ce seuil : sans son net, la console donne alors des fréquences qui changent d'une ligne à l'autre, sans signification. Siffler, chanter une note, ou en jouer une avec un instrument ou une application de téléphone, près de la carte.

[![Un la à 440 Hz près du microphone : 440.0 Hz, A4 +0 cents. Un son plus aigu, sifflé : 1240.0 Hz, D#6 -6 cents. Dans le silence : too quiet.](/img/diagrams/pilote-imp34dt05-frequence.svg)](pathname:///img/diagrams/pilote-imp34dt05-frequence.svg)

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/frequency_meter.py

```

**Comment ça marche** : c'est le portage du croquis Arduino [FrequencyMeter](../../../arduino/reference/exemples/imp34dt05.md#frequencymeter). `dominant_frequency_hz()` enregistre 512 nouveaux échantillons, soit 32 ms de son, puis cherche la fréquence la plus forte avec une **transformée de Fourier rapide** (FFT), calculée en C par le module `_im34dt05`. La FFT décompose le son en une somme de sinusoïdes et donne l'intensité de chacune, par pas de 16 000 / 512 = 31,25 Hz. Avant le calcul, une fenêtre de Hann adoucit le début et la fin de l'enregistrement, pour que la coupure ne crée pas de fausses fréquences ; après, le driver interpole autour du pic le plus fort, ce qui donne la fréquence bien plus finement que le pas de 31,25 Hz. La fonction bloque le programme pendant 35 ms environ ; avec la pause de 250 ms (`PERIOD_MS`), la boucle fait un peu moins de quatre tours par seconde.

`level_dbfs()` donne ensuite le niveau de la dernière fenêtre de 50 ms (`set_level_window_ms(50)`), presque le même moment que l'enregistrement. En dessous de −50 dBFS (`SILENCE_DBFS`), la fréquence « la plus forte » n'est que celle du bruit, et le programme écrit `(too quiet)` ; de même quand la fréquence ou le niveau vaut `nan`. Pour n'afficher que les sons nets, relever `SILENCE_DBFS`, par exemple à −30.

`note_text()` convertit la fréquence en note de la gamme tempérée : le numéro MIDI `69 + 12 × log2(f / 440)` compte les demi-tons depuis le la à 440 Hz (numéro 69) ; le programme calcule le logarithme de base 2 en divisant `math.log()` par `math.log(2)`. Le numéro entier le plus proche donne le nom de la note et son octave (`A4` pour le la du diapason, `C4` pour le do du milieu du piano) ; l'écart restant, multiplié par 100, donne l'écart en **cents**, le centième de demi-ton. Un écart de quelques cents ne s'entend presque pas. `round_half_away()` arrondit comme le croquis Arduino : `round()` de Python arrondit les demis au nombre pair le plus proche, ce qui changerait parfois la note ou les cents affichés.

Pour essayer avec le buzzer de la carte, ajouter `from steami import tone` en tête du programme et `tone(3000)` avant la boucle (voir [Buzzer](../../explorer/son/buzzer.md)), en restant entre 2000 et 4000 Hz : en dessous, le programme affiche une harmonique du son plutôt que le son lui-même (voir [l'auto-test du buzzer](#buzzerselftest)). Un instrument, une voix ou une application de téléphone n'ont pas ce défaut.

## Pour aller plus loin

D'autres programmes, plus complets, se servent de ce composant :

- [Détecter la voix](/docs/software/micropython/explorer/son/microphone/voix) : la LED verte s'allume quand quelqu'un parle près de la carte ;
- [Enregistrer le niveau sonore](/docs/software/micropython/explorer/son/microphone/journal) : une ligne toutes les 10 secondes dans le fichier du disque USB ;
- [Auto-test du buzzer](/docs/software/micropython/explorer/son/microphone/auto-test) : la carte écoute les sons de son propre buzzer.

### Comprendre l'auto-test du buzzer {#buzzerselftest}

Le programme [Auto-test du buzzer](/docs/software/micropython/explorer/son/microphone/auto-test) passe par la classe `Microphone` de la couche `steami`, et non par le driver `IMP34DT05`. Pour chaque son, il attend 100 ms que le son et les filtres se stabilisent, puis mesure trois fois la fréquence dominante avec `frequency()`. `mediane()` garde la valeur du milieu : une mesure aberrante est écartée, et une mesure `nan`, trop faible, ne compte pas.

Collé au microphone, le buzzer peut saturer le signal au volume par défaut. La fréquence reste juste : l'écrêtage déforme l'onde sans changer sa période.

Pourquoi pas de son sous 2000 Hz ? Le buzzer est un petit transducteur électromagnétique, qui **résonne** vers 3 kHz : il y vibre beaucoup plus fort qu'aux autres fréquences. `tone()` le commande avec un signal carré, qui contient, en plus de la fréquence jouée, ses multiples impairs (les **harmoniques** 3, 5…), et le buzzer ajoute lui-même les multiples pairs. Pour un son grave, l'harmonique qui tombe près de 3 kHz sort plus fort que le son lui-même, et c'est elle que le microphone entend le plus. D'après le commentaire du programme, 1000 Hz est entendu à 3000 Hz. Si une fréquence entendue est un multiple de la fréquence jouée, le programme l'indique, par exemple `ÉCHEC (harmonique x2)`.
