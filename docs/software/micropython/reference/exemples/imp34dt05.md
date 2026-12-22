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

L'IMP34DT05 est monté sur les trois releases de la carte, **V1c, V1b et V1a** (voir [Révisions de la carte](/docs/hardware/revisions)) : les six exemples de cette page marchent sur toutes les cartes.

Ces exemples viennent de deux dépôts. `sound_level.py`, `clap_detector.py` et `frequency_meter.py` sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/im34dt05/examples`}><code>lib/im34dt05/examples</code></a>, à la version <code>{micropython.version}</code> que suit ce wiki. `buzzer_selftest.py`, `voice_activity_detector.py` et `sound_logger.py` sont des programmes du dépôt d'exemples [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), chacun dans son dossier, que le lien **Dossier** sous son code ouvre (les dossiers portent les mêmes noms avec des tirets, par exemple `voice-activity-detector`). Le dossier du driver s'appelle `im34dt05`, sans le P, pour des raisons historiques ; sa classe porte le vrai nom du composant, `IMP34DT05`. Les exemples de la bibliothèque écrivent leurs messages en anglais, ceux du sample en français, sauf `buzzer_selftest.py`, dont les messages restent en anglais. Seul `buzzer_selftest.py` utilise l'écran ; les autres le laissent sur l'image du programme précédent, ce n'est pas une panne. La page [Microphone](../../explorer/son/microphone.md) donne la façon la plus simple de lire le son, avec la classe `Microphone` de la couche `steami` ; ici, les exemples utilisent directement le driver du composant.

Le driver fait partie du firmware MicroPython de la carte, avec son module écrit en C, `_im34dt05` : chaque exemple a un bouton **Essayer sur la carte**, qui propose au besoin d'installer la version suivie par le wiki (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Seul `buzzer_selftest.py` s'arrête de lui-même ; les cinq autres tournent jusqu'à un clic sur **Arrêter**, qui les interrompt comme Ctrl-C dans le REPL, puis redémarre MicroPython. Tous, sauf `buzzer_selftest.py`, arrêtent alors le microphone dans leur bloc `finally`. `sound_logger.py` demande en plus une confirmation, car il écrit dans le fichier du disque USB de la carte.

## Le driver en bref

Le microphone n'a ni registre, ni adresse I²C, ni identifiant : il n'est pas sur le [bus I²C interne](../../explorer/broches/i2c.md#bus-interne-i2c1), et le driver se crée sans argument, `IMP34DT05()`. Le constructeur ne touche pas à la carte. Tout passe par deux broches du STM32WB55 :

- `MIC_CLK` (broche PA3) porte l'horloge du microphone, à **1,28 MHz** ;
- `MIC_IN` (broche PA10) reçoit le flot de bits, un bit par période d'horloge : 1,28 million de bits par seconde.

Le STM32WB55 lit ce flot avec l'interface PDM de son périphérique audio **SAI1**, et un transfert DMA, sur le canal 1 du DMA2, le range en mémoire sans occuper le processeur. Toutes les 4 ms, une interruption du DMA convertit les bits reçus en **64 échantillons PCM** de 16 bits signés : un nombre de −32 768 à 32 767 par échantillon, 16 000 échantillons par seconde (16 kHz). La conversion est faite par le module `_im34dt05`, en C : elle reprend pas à pas celle du driver Arduino, elle-même tirée de la bibliothèque audio de STMicroelectronics, et enchaîne trois filtres :

1. un filtre **sinc3** fait la moyenne pondérée des bits et n'en garde qu'une valeur sur 8 ;
2. un filtre **sinc4** affine le résultat et n'en garde qu'une valeur sur 10. Il applique aussi le volume, un gain numérique : 5 par défaut, qui multiplie le signal par 10 (+20 dB) ;
3. un filtre passe-haut retire la composante continue, le décalage constant qui n'est pas du son.

Il faut donc 8 × 10 = 80 bits pour un échantillon : 1,28 MHz / 80 = 16 kHz. Échantillonné à 16 kHz, le son garde ses fréquences jusqu'à 8 kHz, la moitié de la fréquence d'échantillonnage : c'est assez pour la voix, un sifflement ou le buzzer de la carte.

Les exemples n'utilisent que quelques fonctions du driver :

- `begin()` configure SAI1 et le DMA, démarre l'horloge et attend les premiers échantillons, en 46 ms environ. L'interface lit deux microphones par fil de données, un sur chaque front de l'horloge : `begin()` cherche lequel des deux porte celui de la carte. Si aucun flot de bits n'arrive, `begin()` renvoie `False` ; les exemples de la bibliothèque écrivent alors `Microphone not detected` (suivi, sauf dans `sound_level.py`, de `- check that this is a STeaMi board.`) puis s'arrêtent avec `raise SystemExit` ; `voice_activity_detector.py` et `sound_logger.py` écrivent `Microphone absent : vérifier qu'il s'agit d'une carte STeaMi.`.
- `end()` arrête le microphone et libère SAI1, son canal DMA et la mémoire du driver.
- `set_level_window_ms(ms)` règle la durée de la **fenêtre** sur laquelle le driver mesure le niveau sonore, de 1 à 4000 ms, 100 ms par défaut : une fenêtre courte (10 ms) attrape un claquement de mains, une fenêtre longue (200 ms ou plus) donne un niveau plus stable.
- `level_ready()` indique qu'une fenêtre s'est terminée depuis la dernière lecture du niveau par cet objet.
- `level()` renvoie les valeurs de la dernière fenêtre terminée, ensemble : `(rms, peak, dbfs, db_spl)`, et remet `level_ready()` à faux. `level_dbfs()` et `level_db_spl()` n'en renvoient qu'une. Avant la fin de la première fenêtre, `rms`, `dbfs` et `db_spl` valent `nan`, et `peak` vaut 0.
- `dominant_frequency_hz()` enregistre 32 ms de son et renvoie sa fréquence la plus forte, en hertz, ou `nan` sur un silence.
- `readinto(tampon, True)` copie les échantillons dans un tableau `array('h')` et attend qu'il soit plein ; seul `voice_activity_detector.py` s'en sert.

Le paquet `im34dt05` offre aussi `compute_rms()` et `rms_to_dbfs()`, qui font les mêmes calculs sur des échantillons lus par le programme.

Le niveau sonore se donne de trois façons :

- **RMS** (_root mean square_, valeur efficace) : la racine de la moyenne des carrés des échantillons de la fenêtre, de 0 à 32 768. Elle mesure l'énergie du son, quel que soit le signe des échantillons. `peak` est la plus grande valeur absolue d'un échantillon de la fenêtre.
- **dBFS** (décibels par rapport à la pleine échelle) : `20 × log10(rms × √2 / 32768)`. 0 dBFS correspond à la sinusoïde la plus forte que les échantillons peuvent coder ; chaque baisse de 20 dB divise l'amplitude par 10. La valeur ne descend jamais sous −120 dBFS.
- **dB SPL** (niveau de pression acoustique, l'unité d'un sonomètre) : une **estimation**, calculée à partir de la sensibilité donnée par la fiche technique, −26 dBFS pour 94 dB SPL, et du volume. Au volume par défaut, elle vaut simplement le niveau en dBFS plus 100. Le microphone n'est pas étalonné : la sensibilité varie d'un exemplaire à l'autre, et un sonomètre pondère souvent les fréquences comme l'oreille, ce que le driver ne fait pas (voir [Ce que vaut l'estimation](../../explorer/son/microphone.md#ce-que-vaut-lestimation)).

Au volume par défaut, la lecture va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL environ, où le signal converti sature : un son très fort tout près du microphone, comme le buzzer de la carte ou un claquement de mains à quelques centimètres, atteint le maximum des échantillons.

Trois points comptent pour les exemples :

- **Une carte, un microphone.** Le module `_im34dt05` n'a qu'un flot : un programme utilise soit le driver, soit la classe `Microphone`, pas les deux.
- **Pas de calibration.** Un driver créé dans le programme, comme dans ces exemples, ne reçoit pas la calibration `mi` enregistrée dans la zone de configuration : ses dB SPL sont l'estimation brute. `set_level_offset(dB)` ajoute une correction fixe ; les exemples ne s'en servent pas (voir [Le décalage et la calibration](../../explorer/son/microphone.md#le-décalage-et-la-calibration)).
- **La mémoire.** `begin()` prend plusieurs kilo-octets de mémoire vive pour les tampons du DMA, l'anneau des échantillons et le filtre (voir [La mémoire et l'arrêt](../../explorer/son/microphone.md#la-mémoire-et-larrêt)). L'anneau garde 1024 échantillons, soit 64 ms de son : un programme qui lit les échantillons doit le faire plus souvent, sinon des échantillons se perdent.

## `sound_level.py` {#soundlevel}

**Ce qu'on observe** : la console écrit une ligne cinq fois par seconde, le niveau sonore estimé, en dB SPL, par exemple `51.3 dB SPL`. Sur une V1c, une pièce calme, ordinateur allumé, lit entre 50 et 53 dB SPL environ (voir [Ce que vaut l'estimation](../../explorer/son/microphone.md#ce-que-vaut-lestimation)). Parler, siffler ou claquer des mains près de la carte : la valeur monte, puis redescend dès que le silence revient.

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/sound_level.py

```

**Comment ça marche** : c'est la version courte du croquis Arduino [SoundLevel](../../../arduino/reference/exemples/imp34dt05.md#soundlevel), qui écrit en plus la valeur efficace, le niveau en dBFS et une barre. `set_level_window_ms(200)` règle la fenêtre de mesure à 200 ms : le driver termine une fenêtre cinq fois par seconde. La boucle regarde toutes les 10 ms si une fenêtre est terminée ; dès que `level_ready()` est vrai, `level_db_spl()` donne le niveau de cette fenêtre et remet l'indicateur à faux jusqu'à la fenêtre suivante. Chaque fenêtre est ainsi écrite une seule fois. Le programme n'a jamais à lire les échantillons lui-même : l'interruption fait le calcul au fil de la conversion.

Le niveau en dB SPL se déduit de la valeur efficace. Avec une valeur efficace de 265, par exemple, le niveau vaut `20 × log10(265 × 1,414 / 32768)`, soit −38,8 dBFS, et l'estimation en dB SPL vaut −38,8 + 100, soit 61 dB SPL environ, le niveau d'une conversation. Le bloc `try` … `finally` arrête le microphone avec `end()`, même quand **Arrêter** interrompt la boucle.

## `clap_detector.py` {#clapdetector}

**Ce qu'on observe** : la console écrit `Clap your hands near the board.` Chaque claquement de mains près de la carte allume ou éteint la LED bleue, et la console écrit le numéro du claquement, la valeur du plus fort échantillon (`peak`) et le bruit de fond mesuré juste avant (`background RMS`), sous la forme `Clap #1  peak …  background RMS …`. Sans claquement, rien d'autre ne s'affiche après le premier message. Une voix ou un bruit continu ne déclenche en général rien, une fois le bruit de fond installé ; le début brusque d'un son fort tout près peut compter, comme un claquement de doigts ou un coup sur la table. **Arrêter** éteint la LED.

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/clap_detector.py

```

**Comment ça marche** : c'est le portage du croquis Arduino [ClapDetector](../../../arduino/reference/exemples/imp34dt05.md#clapdetector), avec les mêmes seuils. Un claquement de mains est un son très bref et très fort : il dure quelques millisecondes. Pour ne pas le diluer dans une moyenne, le programme règle la fenêtre de mesure à 10 ms (`WINDOW_MS`), et regarde le plus fort échantillon de chaque fenêtre, `peak`, plutôt que sa valeur efficace. Il interroge le driver toutes les millisecondes, bien plus souvent que la durée d'une fenêtre, pour n'en manquer aucune. Une fenêtre compte comme un claquement à deux conditions :

- **fort** : `peak` atteint au moins 8000 (`PEAK_MIN`), un quart environ de la valeur maximale d'un échantillon ;
- **soudain** : `peak` atteint au moins 8 fois le bruit de fond (`PEAK_RATIO`). Un son qui dure, comme une voix, fait monter le bruit de fond avec lui, et ne passe pas ce test.

Le bruit de fond, `background`, est une moyenne lente de la valeur efficace des fenêtres : la première fenêtre le donne tel quel, puis, à chaque fenêtre sans claquement, il ne fait que 2 % (`BACKGROUND_SMOOTHING`) du chemin vers la nouvelle valeur. Il suit ainsi les changements du bruit de la pièce en une demi-seconde environ (50 fenêtres de 10 ms), sans être emporté par un claquement isolé.

Après un claquement, le programme ignore le son pendant 300 ms (`HOLD_OFF_MS`) : l'écho du claquement sur les murs, et sa fin, ne comptent pas une deuxième fois. Si la pièce est bruyante ou si les claquements sont trop loin, ajuster `PEAK_MIN` et `PEAK_RATIO`. `Pin("LED_BLUE", Pin.OUT)` commande la LED bleue (voir [LEDs](../../explorer/led-boutons/leds.md)). Le bloc `try` … `finally` l'éteint et arrête le microphone quand le programme est interrompu.

## `frequency_meter.py` {#frequencymeter}

**Ce qu'on observe** : la console écrit `Make a sound: whistle, sing or play a note.`, puis trois ou quatre lignes par seconde. Quand un son assez fort arrive, une ligne donne sa fréquence dominante, la note la plus proche, l'écart avec cette note et le niveau, comme un accordeur. Pour un son de 440 Hz, le la du diapason, la ligne commence par `440.0 Hz  A4 +0 cents` ; pour un son de 3000 Hz, par `3000.0 Hz  F#7 +23 cents`. Le niveau suit entre parenthèses, par exemple `(-20 dBFS)`. Sous −50 dBFS, ou sans fréquence mesurable, la ligne est `(too quiet)`. Dans une pièce un peu bruyante, le bruit de fond peut dépasser ce seuil : sans son net, la console donne alors des fréquences qui changent d'une ligne à l'autre, sans signification. Siffler, chanter une note, ou en jouer une avec un instrument ou une application de téléphone, près de la carte.

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/frequency_meter.py

```

**Comment ça marche** : c'est le portage du croquis Arduino [FrequencyMeter](../../../arduino/reference/exemples/imp34dt05.md#frequencymeter). `dominant_frequency_hz()` enregistre 512 nouveaux échantillons, soit 32 ms de son, puis cherche la fréquence la plus forte avec une **transformée de Fourier rapide** (FFT), calculée en C par le module `_im34dt05`. La FFT décompose le son en une somme de sinusoïdes et donne l'intensité de chacune, par pas de 16 000 / 512 = 31,25 Hz. Avant le calcul, une fenêtre de Hann adoucit le début et la fin de l'enregistrement, pour que la coupure ne crée pas de fausses fréquences ; après, le driver interpole autour du pic le plus fort, ce qui donne la fréquence bien plus finement que le pas de 31,25 Hz. La fonction bloque le programme pendant 35 ms environ ; avec la pause de 250 ms (`PERIOD_MS`), la boucle fait un peu moins de quatre tours par seconde.

`level_dbfs()` donne ensuite le niveau de la dernière fenêtre de 50 ms (`set_level_window_ms(50)`), presque le même moment que l'enregistrement. En dessous de −50 dBFS (`SILENCE_DBFS`), la fréquence « la plus forte » n'est que celle du bruit, et le programme écrit `(too quiet)` ; de même quand la fréquence ou le niveau vaut `nan`. Pour n'afficher que les sons nets, relever `SILENCE_DBFS`, par exemple à −30.

`note_text()` convertit la fréquence en note de la gamme tempérée : le numéro MIDI `69 + 12 × log2(f / 440)` compte les demi-tons depuis le la à 440 Hz (numéro 69) ; le programme calcule le logarithme de base 2 en divisant `math.log()` par `math.log(2)`. Le numéro entier le plus proche donne le nom de la note et son octave (`A4` pour le la du diapason, `C4` pour le do du milieu du piano) ; l'écart restant, multiplié par 100, donne l'écart en **cents**, le centième de demi-ton. Un écart de quelques cents ne s'entend presque pas. `round_half_away()` arrondit comme le croquis Arduino : `round()` de Python arrondit les demis au nombre pair le plus proche, ce qui changerait parfois la note ou les cents affichés.

Pour essayer avec le buzzer de la carte, ajouter `from steami import tone` en tête du programme et `tone(3000)` avant la boucle (voir [Buzzer](../../explorer/son/buzzer.md)), en restant entre 2000 et 4000 Hz : en dessous, le programme affiche une harmonique du son plutôt que le son lui-même (voir [`buzzer_selftest.py`](#buzzerselftest)). Un instrument, une voix ou une application de téléphone n'ont pas ce défaut.

## `buzzer_selftest.py` {#buzzerselftest}

Cet exemple est l'activité [Auto-test du buzzer](../../explorer/son/microphone.md#buzzer-self-test) : le programme `activites/buzzer-self-test` du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample).

**Ce qu'on observe** : la carte s'écoute elle-même. La console écrit le niveau du bruit de fond (`Background level: … dB SPL`), puis le buzzer joue trois sons, 2000, 3000 et 4000 Hz, et pour chacun la console écrit la fréquence jouée, la fréquence entendue par le microphone, le niveau et le verdict, sous la forme `Played 3000 Hz, heard … Hz (… dB SPL): PASS`. La dernière ligne donne le bilan, par exemple `Result: 3/3 tones recognised - SELF-TEST PASSED`, ou `SELF-TEST FAILED` si un son n'a pas été reconnu. L'écran montre le son joué, puis `PASS` ou `FAIL` avec le nombre de sons reconnus. Un son raté dit pourquoi : `FAIL (too quiet)` quand toutes les mesures sont sous 50 dB SPL, `FAIL (harmonic xN)` quand le microphone entend un multiple de la fréquence jouée, `FAIL` pour une autre fréquence.

Le test se joue une seule fois, en quelques secondes, puis le programme s'arrête de lui-même : appuyer sur RESET, ou cliquer de nouveau sur **Essayer sur la carte**, pour le relancer.

```python file=.external/micropython-steami-sample/examples/activites/buzzer-self-test/main.py

```

**Dossier** : <LienSample id="activites/buzzer-self-test" />.

**Comment ça marche** : le programme crée l'écran en premier, puis le microphone avec la classe `Microphone` de la couche `steami` (voir [Microphone](../../explorer/son/microphone.md)), et non avec le driver `IMP34DT05` des autres exemples de cette page. Il attend 200 ms que la première fenêtre de 50 ms soit terminée, puis écrit le niveau du bruit de fond. Pour chaque fréquence, `tone()` de la couche `steami` fait sonner le buzzer (voir [Buzzer](../../explorer/son/buzzer.md)), le programme attend 100 ms que le son et les filtres se stabilisent, puis mesure trois fois la fréquence dominante avec `frequency()` et lit le niveau, avant de couper le buzzer avec `no_tone()`. `mediane()` garde la valeur du milieu des mesures : une mesure aberrante est écartée, et une mesure `nan`, trop faible, ne compte pas. Le son passe le test si la fréquence entendue est à moins de 1 % de la fréquence jouée (`TOLERANCE`). Ce test vérifie d'un coup que le buzzer et le microphone fonctionnent, et que la conversion du flot de bits donne la bonne fréquence.

Collé au microphone, le buzzer peut saturer le signal au volume par défaut. La fréquence reste juste : l'écrêtage déforme l'onde sans changer sa période.

Pourquoi pas de son sous 2000 Hz ? Le buzzer est un petit transducteur électromagnétique, qui **résonne** vers 3 kHz : il y vibre beaucoup plus fort qu'aux autres fréquences. `tone()` le commande avec un signal carré, qui contient, en plus de la fréquence jouée, ses multiples impairs (les **harmoniques** 3, 5…), et le buzzer ajoute lui-même les multiples pairs. Pour un son grave, l'harmonique qui tombe près de 3 kHz sort plus fort que le son lui-même, et c'est elle que le microphone entend le plus. D'après le commentaire du programme, 1000 Hz est entendu à 3000 Hz. Si une fréquence entendue est un multiple de la fréquence jouée, le programme l'indique, par exemple `FAIL (harmonic x2)`.

## `voice_activity_detector.py` {#voiceactivitydetector}

**Ce qu'on observe** : la console écrit `Parler près de la carte.`, puis, deux fois par seconde, une ligne d'état, sous la forme `niveau … dBFS  fond … dBFS  passages par zéro …` : le niveau des 20 dernières millisecondes, le bruit de fond suivi par le programme et le taux de passages par zéro. Parler près de la carte : après un court délai, la LED verte s'allume et la console écrit `Voix`. Quand la parole s'arrête, la LED reste allumée encore 400 ms, puis s'éteint, et la console écrit `Silence (parole de … ms)` avec la durée de la parole. Un claquement de mains ou un coup sur la table, trop bref, n'allume pas la LED. **Arrêter** éteint la LED.

```python file=.external/micropython-steami-sample/examples/imp34dt05/voice-activity-detector/main.py

```

**Dossier** : <LienSample id="imp34dt05/voice-activity-detector" />.

**Comment ça marche** : contrairement aux autres exemples, celui-ci lit lui-même les échantillons. Il les range par **trames** de 320 échantillons, soit 20 ms de son, dans un tableau `array('h')`. `readinto(vue[remplis:], True)` remplit la fin de la trame et attend qu'elle soit pleine, 20 ms au plus : le `memoryview` permet d'écrire dans une partie du tableau sans le copier. L'anneau du driver ne garde que 64 ms d'échantillons : le calcul fait sur une trame doit rester nettement plus court, sinon des échantillons se perdent (`overruns()` les compte).

Pour chaque trame, `compute_rms()` puis `rms_to_dbfs()` donnent son niveau, et `taux_passages_par_zero()` la part des échantillons consécutifs qui changent de signe. Une trame compte comme de la voix à deux conditions :

- **assez forte** : son niveau dépasse le bruit de fond d'au moins 10 dB (`MARGE_DB`), et vaut au moins −55 dBFS (`VOIX_MIN_DBFS`) ;
- **voisée** : le taux de passages par zéro ne dépasse pas 0,25 (`TAUX_PASSAGES_MAX`). Une sinusoïde de fréquence f donne un taux de 2 × f / 16 000 : 0,25 correspond à 2000 Hz. Les voyelles portent l'essentiel de leur énergie sous 1 kHz et changent peu de signe ; un souffle ou un froissement change de signe bien plus souvent.

La LED ne s'allume qu'après 4 trames de voix de suite (`TRAMES_ATTAQUE`), soit 80 ms : un claquement ou un coup, trop bref, ne compte pas. Elle reste allumée 400 ms après la dernière trame de voix (`MAINTIEN_MS`), pour passer les courtes pauses entre les mots. La durée écrite par `Silence (parole de … ms)` va du moment où la LED s'allume à la dernière trame de voix, sans ces 400 ms.

Le bruit de fond suit le niveau des trames, à trois vitesses : il descend vite quand la pièce devient plus calme (`FOND_BAISSE`), monte lentement quand elle devient plus bruyante, en 2 secondes environ (`FOND_MONTE`), et encore plus lentement pendant la voix, en 20 secondes environ (`FOND_MONTE_VOIX`). Un long discours n'est ainsi pas pris pour du bruit de fond, alors qu'un nouveau bruit continu, comme un ventilateur, finit par y entrer. Les lignes d'état servent à régler ces constantes pour la pièce : par exemple, relever `MARGE_DB` si la LED s'allume sans parole.

## `sound_logger.py` {#soundlogger}

Cet exemple **modifie la carte** : il écrit dans la flash externe du DAPLink, le [fichier du disque USB](../../explorer/fichiers/disque-usb.md), et en efface le contenu si le bouton A est tenu enfoncé au démarrage. Le bouton **Essayer sur la carte** demande d'abord une confirmation.

**Ce qu'on observe** : la console écrit le nom du fichier, par exemple `Fichier : SOUND.CSV`, puis `Journal du niveau sonore toutes les 10 s.` Ensuite, toutes les 10 secondes, la LED bleue s'allume le temps d'écrire une ligne dans le fichier, et la console écrit la même ligne, sous la forme `secondes,niveau moyen,niveau le plus fort,plus fort échantillon`. Bouton A tenu enfoncé au démarrage, la console écrit, après le nom du fichier, `Bouton A tenu : effacement du fichier...`.

Pour voir les lignes, arrêter le programme, puis débrancher et rebrancher la carte : le fichier apparaît sur le disque USB de la carte. Un tableur l'ouvre comme un fichier CSV et peut tracer la courbe du niveau.

```python file=.external/micropython-steami-sample/examples/imp34dt05/sound-logger/main.py confirm="Écrit dans le fichier du disque USB de la carte (flash externe du DAPLink) : le nomme SOUND.CSV s'il n'a pas encore de nom, puis y ajoute une ligne toutes les 10 secondes. Bouton A tenu enfoncé au démarrage : efface d'abord tout le contenu du fichier."

```

**Dossier** : <LienSample id="imp34dt05/sound-logger" />.

**Comment ça marche** : le programme vérifie d'abord que le pont I²C du DAPLink répond, sur le [bus I²C interne](../../explorer/broches/i2c.md#bus-interne-i2c1) ; sinon, il écrit `Pont DAPLink introuvable.` et s'arrête. La puce DAPLink ne garde qu'un fichier, partagé avec les autres exemples qui enregistrent des mesures :

- un fichier qui n'a jamais été nommé n'a pas de nom lisible, et `get_filename()` lève alors une erreur : le programme le nomme `SOUND.CSV` avec `set_filename()`. Un fichier qui a déjà un nom le garde, même s'il a été donné par un autre exemple : les lignes du niveau sonore s'ajoutent alors à son contenu ;
- bouton A enfoncé au démarrage, `clear_flash()` efface tout le contenu du fichier ; le nom reste ;
- un fichier vide, dont le premier octet vaut `0xFF`, reçoit d'abord la ligne d'en-tête `seconds,leq_db_spl,max_db_spl,peak`. Sinon, les nouvelles lignes s'ajoutent à la suite des anciennes.

Le programme démarre ensuite le microphone avec une fenêtre d'une seconde, et accumule 10 fenêtres (`PERIODE_JOURNAL_S`) avant d'écrire une ligne. Chaque ligne donne :

- `seconds` : le temps écoulé depuis le lancement du programme, en secondes ;
- `leq_db_spl` : le **niveau équivalent** de la période, celui que calcule un sonomètre. Le programme fait la moyenne des carrés des valeurs efficaces des fenêtres, l'énergie du son, puis en prend la racine : la moyenne des valeurs en dB serait plus basse, car un bruit fort et bref compte plus en énergie qu'en dB ;
- `max_db_spl` : le niveau de la fenêtre d'une seconde la plus forte de la période ;
- `peak` : le plus fort échantillon de la période, de 0 à 32 768 ; vers 32 767, le signal sature.

Pour convertir ces valeurs efficaces en dB SPL, `en_db_spl()` passe par `rms_to_dbfs()`, puis ajoute l'écart entre les dB SPL et les dBFS de la dernière fenêtre : cet écart ne dépend que du volume et du décalage du driver. Les niveaux sont des estimations non étalonnées (voir [Le driver en bref](#le-driver-en-bref)).

`write_line()` ajoute la ligne à la fin du fichier ; d'après le commentaire de l'exemple, l'écriture prend environ 6 ms par octet, pendant lesquelles le microphone continue de mesurer. Si l'écriture échoue, par exemple parce que la flash est pleine, la console écrit `Écriture impossible (flash pleine ?).` Le programme ne s'arrête pas de lui-même : après **Arrêter**, les lignes déjà écrites restent dans le fichier, et la période en cours, pas encore écrite, est perdue.
