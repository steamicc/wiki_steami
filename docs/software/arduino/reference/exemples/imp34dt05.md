---
title: Exemples IMP34DT05
sidebar_label: IMP34DT05 (microphone)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Dbfs dbfs sinc leq passages  activites -->

# Exemples IMP34DT05 : microphone

L'IMP34DT05 est un microphone **MEMS** : une minuscule membrane de silicium vibre avec la pression de l'air, et un circuit placé dans le même boîtier transforme ce mouvement en signal numérique. Il n'envoie pas des nombres, mais un flot de bits, en **modulation de densité d'impulsions** (_pulse density modulation_, PDM) : le microcontrôleur lui fournit une horloge, et le microphone répond par un bit, 0 ou 1, à chaque période. Plus la pression est forte à un instant, plus les 1 sont nombreux dans le flot. Le driver de la bibliothèque STeaMi transforme ce flot en échantillons sonores ordinaires.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le microphone est omnidirectionnel : il capte le son de toutes les directions. Ses caractéristiques, sa fiche technique et son schéma sont sur la page [Microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05).

L'IMP34DT05 est monté sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)) : les cinq premiers exemples de cette page marchent sur toutes les cartes. Le dernier, [SoundLogger](#soundlogger), écrit en plus dans le fichier du disque USB, que garde le DAPLink : la page [Exemples DAPLINK_FLASH](./daplink-flash.md) indique sur quelles releases ce fichier est accessible au programme.

Cette page présente deux familles d'exemples. [SoundLevel](#soundlevel), [ClapDetector](#clapdetector) et [FrequencyMeter](#frequencymeter) sont ceux de la bibliothèque STeaMi. Dans l'Arduino IDE, ils sont rangés dans **Fichier → Exemples → STeaMi → IM34DT05**, sans le P : le dossier du driver a gardé ce nom pour des raisons historiques, mais l'en-tête, la classe et les constantes portent le vrai nom du composant (`SteamiIMP34DT05.h`, `SteamiIMP34DT05`, `IMP34DT05_…`). Ils écrivent leurs messages en anglais. [BuzzerSelfTest](#buzzerselftest), [VoiceActivityDetector](#voiceactivitydetector) et [SoundLogger](#soundlogger) viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) et écrivent leurs messages en français, sauf BuzzerSelfTest, qui les garde en anglais. Seul BuzzerSelfTest utilise l'écran ; les autres le laissent sur l'image du programme précédent, ce n'est pas une panne. La page [Capteurs](../../explorer/son/microphone.md) donne un programme minimal avec le même driver. SoundLogger modifie la carte, puisqu'il écrit dans le fichier du disque USB : son bouton **Essayer sur la carte** demande d'abord une confirmation.

## Le driver en bref

Le microphone n'a ni registre, ni adresse I²C, ni identifiant : il n'est pas sur le [bus I²C interne](../../demarrer/installation.md#le-bus-ic-interne), et le driver se crée sans argument, `SteamiIMP34DT05 mic;`. Tout passe par deux broches du STM32WB55 :

- `MIC_CLK` (broche PA3) porte l'horloge du microphone, à **1,28 MHz** ;
- `MIC_IN` (broche PA10) reçoit le flot de bits, un bit par période d'horloge : 1,28 million de bits par seconde.

Le STM32WB55 lit ce flot avec l'interface PDM de son périphérique audio **SAI1**, et un transfert DMA le range en mémoire sans occuper le processeur. Chaque milliseconde, une interruption convertit le dernier bloc de bits en **16 échantillons PCM** de 16 bits signés : un nombre de −32 768 à 32 767 par échantillon, 16 000 échantillons par seconde (16 kHz). La conversion enchaîne trois filtres, repris de la bibliothèque audio de STMicroelectronics :

1. un filtre **sinc3** fait la moyenne pondérée des bits et n'en garde qu'une valeur sur 8 ;
2. un filtre **sinc4** affine le résultat et n'en garde qu'une valeur sur 10. Il applique aussi le volume, un gain numérique : 5 par défaut, qui multiplie le signal par 10 (+20 dB) ;
3. un filtre passe-haut retire la composante continue, le décalage constant qui n'est pas du son.

Il faut donc 8 × 10 = 80 bits pour un échantillon : 1,28 MHz / 80 = 16 kHz. Échantillonné à 16 kHz, le son garde ses fréquences jusqu'à 8 kHz, la moitié de la fréquence d'échantillonnage : c'est assez pour la voix, un sifflement ou le buzzer de la carte.

Les exemples n'utilisent que quelques fonctions du driver :

- `begin()` configure SAI1 et le DMA, démarre l'horloge et attend les premiers échantillons, en 50 ms environ. L'interface lit deux microphones par fil de données, un sur chaque front de l'horloge : `begin()` cherche lequel des deux porte celui de la carte. Si aucun flot de bits n'arrive, ou si la carte n'est pas une STeaMi, `begin()` renvoie `false` et les exemples de la bibliothèque écrivent `Microphone not detected - check that this is a STeaMi board.` puis s'arrêtent ; VoiceActivityDetector et SoundLogger écrivent `Microphone absent : vérifier qu'il s'agit d'une carte STeaMi.`.
- `setLevelWindowMs(ms)` règle la durée de la **fenêtre** sur laquelle le driver mesure le niveau sonore, 100 ms par défaut : une fenêtre courte (10 ms) attrape un claquement de mains, une fenêtre longue (200 ms ou plus) donne un niveau plus stable.
- `levelReady()` indique qu'une fenêtre s'est terminée depuis la dernière lecture du niveau.
- `level()` renvoie les valeurs de la dernière fenêtre terminée, ensemble : `rms`, `peak`, `dbfs` et `dbSpl`. `levelDbfs()` n'en renvoie qu'une. Avant la fin de la première fenêtre, `rms`, `dbfs` et `dbSpl` valent `NAN`, et `peak` vaut 0.
- `dominantFrequencyHz()` enregistre 32 ms de son et renvoie sa fréquence la plus forte, en hertz.
- `read(tampon, nombre)` copie au plus `nombre` échantillons en attente, les plus anciens d'abord, et renvoie combien il en a copié. Elle n'attend jamais. Le driver garde 1024 échantillons, soit 64 ms de son : quand cette réserve est pleine, les nouveaux échantillons sont perdus, et `overruns()` les compte. Seul [VoiceActivityDetector](#voiceactivitydetector) s'en sert.

La classe offre aussi deux fonctions de calcul, qui ne touchent pas au microphone : `SteamiIMP34DT05::computeRms(échantillons, nombre)` donne la valeur efficace d'échantillons lus par le programme, et `SteamiIMP34DT05::rmsToDbfs(rms)` convertit une valeur efficace en dBFS, comme le driver pour sa fenêtre.

Le niveau sonore se donne de trois façons :

- **RMS** (_root mean square_, valeur efficace) : la racine de la moyenne des carrés des échantillons de la fenêtre, de 0 à 32 768. Elle mesure l'énergie du son, quel que soit le signe des échantillons. `peak` est la plus grande valeur absolue d'un échantillon de la fenêtre.
- **dBFS** (décibels par rapport à la pleine échelle) : `20 × log10(rms × √2 / 32768)`. 0 dBFS correspond à la sinusoïde la plus forte que les échantillons peuvent coder ; chaque baisse de 20 dB divise l'amplitude par 10. Une pièce calme donne autour de −60 dBFS, et la valeur ne descend jamais sous −120 dBFS.
- **dB SPL** (niveau de pression acoustique, l'unité d'un sonomètre) : une **estimation**, calculée à partir de la sensibilité donnée par la fiche technique, −26 dBFS pour 94 dB SPL, et du volume. Au volume par défaut, elle vaut simplement le niveau en dBFS plus 100. Le microphone n'est pas étalonné : la sensibilité varie d'un exemplaire à l'autre, et un sonomètre pondère les fréquences comme l'oreille, ce que le driver ne fait pas. Pour corriger l'écart avec un vrai sonomètre, `setLevelOffset(dB)` ajoute une correction fixe.

Au volume par défaut, un son de 94 dB SPL donne environ −6 dBFS, et le signal converti sature au-delà de 100 dB SPL environ : un son très fort tout près du microphone, comme le buzzer de la carte ou un claquement de mains à quelques centimètres, atteint le maximum des échantillons.

La conversion a un coût : elle tourne dans l'interruption, chaque milliseconde, tant que le microphone est en marche. Mesurée sur une V1c, elle prend **16,8 % du processeur** à 32 MHz, la fréquence à laquelle le paquet STM32duino fait tourner le processeur de la STeaMi, et un peu plus en comptant l'entrée dans l'interruption (environ 18,6 %). L'interruption a la priorité la plus basse : `tone()`, `Serial` et `Wire` passent avant elle. Un programme qui fait un gros travail en même temps, comme dessiner sur l'écran, est donc un peu ralenti, et un programme qui bloque les interruptions plus d'une milliseconde perd du son. Le driver occupe aussi SAI1 et le canal 1 du DMA1 : une autre bibliothèque qui s'en sert ne peut pas fonctionner en même temps que le microphone.

## SoundLevel {#soundlevel}

**Ce qu'on observe** : la console écrit `Microphone ready. RMS, dBFS, estimated dB SPL:`, puis une ligne cinq fois par seconde : la valeur efficace, le niveau en dBFS, le niveau estimé en dB SPL et une barre de 40 caractères qui suit le niveau. Dans une pièce ordinaire, le niveau reste par exemple entre −38 et −46 dBFS, et une ligne ressemble à ceci (les tabulations sont rendues par des espaces) :

```text
RMS 265 -38.8 dBFS      ~61 dB SPL      |#####################                   |
```

Parler, siffler ou claquer des mains près de la carte : la barre s'allonge, puis se raccourcit dès que le silence revient.

```cpp file=.external/arduino-steami/examples/IM34DT05/SoundLevel/SoundLevel.ino

```

**Comment ça marche** : `setLevelWindowMs(200)` règle la fenêtre de mesure à 200 ms : le driver termine une fenêtre cinq fois par seconde. `loop()` ne fait rien tant que `levelReady()` est faux ; dès qu'une fenêtre est terminée, `level()` donne ses quatre valeurs d'un coup, toutes calculées sur les mêmes échantillons, et remet `levelReady()` à faux jusqu'à la fenêtre suivante. Chaque fenêtre est ainsi écrite une seule fois. Le programme n'a jamais à lire les échantillons lui-même : l'interruption fait le calcul au fil de la conversion.

Les trois valeurs de la ligne se déduisent l'une de l'autre. Avec une valeur efficace de 265, le niveau vaut `20 × log10(265 × 1,414 / 32768)`, soit −38,8 dBFS, et l'estimation en dB SPL vaut −38,8 + 100, soit 61 dB SPL environ, le niveau d'une conversation.

`printBar()` place le niveau sur une échelle de −80 dBFS (barre vide) à 0 dBFS (barre pleine) : à −38,8 dBFS, la barre est remplie à un peu plus de la moitié, 21 caractères sur 40. Comme l'échelle est en décibels, la barre gagne 3 caractères chaque fois que l'amplitude du son double (+6 dB).

<EssayerExemple id="IM34DT05/SoundLevel" />

## ClapDetector {#clapdetector}

**Ce qu'on observe** : la console écrit `Clap your hands near the board.` Chaque claquement de mains près de la carte allume ou éteint la LED RGB en bleu, et la console écrit le numéro du claquement, la valeur du plus fort échantillon (`peak`) et le bruit de fond mesuré juste avant (`background RMS`), sous la forme `Clap #1  peak …  background RMS …`. Sans claquement, rien d'autre ne s'affiche après le premier message. Une voix ou un bruit continu ne déclenche en général rien, une fois le bruit de fond installé ; le début brusque d'un son fort tout près peut compter, comme un claquement de doigts ou un coup sur la table.

```cpp file=.external/arduino-steami/examples/IM34DT05/ClapDetector/ClapDetector.ino

```

**Comment ça marche** : un claquement de mains est un son très bref et très fort : il dure quelques millisecondes. Pour ne pas le diluer dans une moyenne, le programme règle la fenêtre de mesure à 10 ms, et regarde le plus fort échantillon de chaque fenêtre, `peak`, plutôt que sa valeur efficace. Une fenêtre compte comme un claquement à deux conditions :

- **fort** : `peak` atteint au moins 8000 (`PEAK_MIN`), un quart environ de la valeur maximale d'un échantillon ;
- **soudain** : `peak` atteint au moins 8 fois le bruit de fond (`PEAK_RATIO`). Un son qui dure, comme une voix, fait monter le bruit de fond avec lui, et ne passe pas ce test.

Le bruit de fond, `background`, est une moyenne lente de la valeur efficace des fenêtres : à chaque fenêtre sans claquement, il ne fait que 2 % (`BACKGROUND_SMOOTHING`) du chemin vers la nouvelle valeur. Il suit ainsi les changements du bruit de la pièce en une demi-seconde environ (50 fenêtres de 10 ms), sans être emporté par un claquement isolé.

Après un claquement, le programme ignore le son pendant 300 ms (`HOLD_OFF_MS`) : l'écho du claquement sur les murs, et sa fin, ne comptent pas une deuxième fois. Si la pièce est bruyante ou si les claquements sont trop loin, ajuster `PEAK_MIN` et `PEAK_RATIO`. `LED_BLUE` est le canal bleu de la LED RGB (voir [Noms des broches](../../apprendre/premiers-programmes.md#noms-des-broches)).

<EssayerExemple id="IM34DT05/ClapDetector" />

## FrequencyMeter {#frequencymeter}

**Ce qu'on observe** : la console écrit `Make a sound: whistle, sing or play a note.`, puis trois ou quatre lignes par seconde. Quand un son assez fort arrive, une ligne donne sa fréquence dominante, la note la plus proche, l'écart avec cette note et le niveau, comme un accordeur. Pour un son de 440 Hz, le la du diapason, la ligne commence par `440.0 Hz  A4 +0 cents` ; pour un son de 3000 Hz, par `3000.0 Hz  F#7 +23 cents`. Sous −50 dBFS, la ligne est `(too quiet)`. Dans une pièce ordinaire, le bruit de fond dépasse souvent ce seuil : sans son net, la console donne alors des fréquences qui changent d'une ligne à l'autre. Sur une V1c posée sur un bureau, sans son, la console alternait par exemple `(too quiet)` et des lignes comme `29.8 Hz  A#0 +40 cents  (-50 dBFS)` : des fréquences basses du bruit de fond, entre 15 et 50 Hz, sans signification. Siffler, chanter une note, ou en jouer une avec un instrument ou une application de téléphone, près de la carte.

```cpp file=.external/arduino-steami/examples/IM34DT05/FrequencyMeter/FrequencyMeter.ino

```

**Comment ça marche** : `dominantFrequencyHz()` enregistre 512 échantillons, soit 32 ms de son, puis cherche la fréquence la plus forte avec une **transformée de Fourier rapide** (FFT). La FFT décompose le son en une somme de sinusoïdes et donne l'intensité de chacune, par pas de 16 000 / 512 = 31,25 Hz. Avant le calcul, une fenêtre de Hann adoucit le début et la fin de l'enregistrement, pour que la coupure ne crée pas de fausses fréquences ; après, le driver interpole autour du pic le plus fort, ce qui donne la fréquence à 1 Hz près environ. La fonction bloque le programme pendant 35 ms environ.

`levelDbfs()` donne ensuite le niveau de la dernière fenêtre de 50 ms (`setLevelWindowMs(50)`), presque le même moment que l'enregistrement. En dessous de −50 dBFS (`SILENCE_DBFS`), la fréquence « la plus forte » n'est que celle du bruit, et le programme écrit `(too quiet)`. Dans une pièce ordinaire, le bruit de fond est vers −40 dBFS (voir [SoundLevel](#soundlevel)) et dépasse souvent ce seuil : la fréquence affichée saute alors d'une ligne à l'autre sans signification. Pour n'afficher que les sons nets, relever `SILENCE_DBFS`, par exemple à −30.

`printNote()` convertit la fréquence en note de la gamme tempérée : le numéro MIDI `69 + 12 × log2(f / 440)` compte les demi-tons depuis le la à 440 Hz (numéro 69). Le numéro entier le plus proche donne le nom de la note et son octave (`A4` pour le la du diapason, `C4` pour le do du milieu du piano) ; l'écart restant, multiplié par 100, donne l'écart en **cents**, le centième de demi-ton. Un écart de quelques cents ne s'entend presque pas.

Pour essayer avec le buzzer de la carte, ajouter `tone(SPEAKER, 3000);` à la fin de `setup()` (voir [Jouer un son](../../apprendre/premiers-programmes.md#jouer-un-son)), en restant entre 2000 et 4000 Hz : en dessous, le programme affiche une harmonique du son plutôt que le son lui-même (voir [BuzzerSelfTest](#buzzerselftest)). Un instrument, une voix ou une application de téléphone n'ont pas ce défaut.

<EssayerExemple id="IM34DT05/FrequencyMeter" />

## BuzzerSelfTest {#buzzerselftest}

Cet exemple est l'activité [Auto-test du buzzer](../../explorer/son/microphone.md#buzzer-self-test) : le croquis `activites/buzzer-self-test` du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample).

**Ce qu'on observe** : la carte s'écoute elle-même. La console écrit le niveau du bruit de fond (`Background level:`), puis le buzzer joue trois sons, 2000, 3000 et 4000 Hz, et pour chacun la console écrit la fréquence jouée, la fréquence entendue par le microphone, le niveau en dB SPL et le verdict. L'écran montre le son joué, puis `PASS` ou `FAIL` avec le nombre de sons reconnus. Sur une V1c, par exemple :

```text
…
Played 3000 Hz, heard 2999.0 Hz (62 dB SPL): PASS
…
Result: 3/3 tones recognised - SELF-TEST PASSED
```

Le test se joue une seule fois, au démarrage : appuyer sur le bouton Reset de la carte pour le relancer.

```cpp file=.external/arduino-steami-sample/examples/activites/buzzer-self-test/buzzer-self-test.ino

```

**Comment ça marche** : pour chaque fréquence, `tone(SPEAKER, played)` fait sonner le buzzer (voir [Jouer un son](../../apprendre/premiers-programmes.md#jouer-un-son)), le programme attend 100 ms que le son et les filtres se stabilisent, puis mesure trois fois la fréquence dominante avec `frequency()` de `SteamiMicrophone`. `median()` garde la valeur du milieu des mesures : une mesure aberrante est écartée, et une mesure `NAN`, trop faible, ne compte pas. Le son passe le test si la fréquence entendue est à moins de 2 % de la fréquence jouée (`TOLERANCE`). Ce test vérifie d'un coup que le buzzer et le microphone fonctionnent, et que la conversion du flot de bits donne la bonne fréquence.

La marge de 2 % vient de l'horloge : celle du microphone est tirée d'un oscillateur interne du STM32WB55, précis à 1 % environ. Dans les faits, la mesure est bien meilleure : sur une V1c, de 2 à 4 kHz, l'écart reste sous 0,1 %.

Pourquoi pas de son sous 2000 Hz ? Le buzzer est un petit transducteur électromagnétique, qui **résonne** vers 3 kHz : il y vibre beaucoup plus fort qu'aux autres fréquences. `tone()` le commande avec un signal carré, qui contient, en plus de la fréquence jouée, ses multiples impairs (les **harmoniques** 3, 5…), et le buzzer ajoute lui-même les multiples pairs. Pour un son grave, l'harmonique qui tombe près de 3 kHz sort plus fort que le son lui-même, et c'est elle que le microphone entend le plus. Sur une V1c, 1000 Hz est entendu à 3000 Hz (harmonique 3) et 1500 Hz à 3000 Hz (harmonique 2). Si une fréquence entendue est un multiple de la fréquence jouée, le programme l'indique, par exemple `FAIL (harmonic x2)`.

<EssayerExemple id="activites/buzzer-self-test" source="sample" />

## VoiceActivityDetector {#voiceactivitydetector}

**Ce qu'on observe** : la console écrit `Parler près de la carte.`, puis, deux fois par seconde, une ligne d'état sous la forme `niveau … dBFS  fond … dBFS  passages par zéro …` : le niveau des 20 dernières millisecondes, le bruit de fond suivi par le programme et le taux de passages par zéro. Parler près de la carte : après un court délai, la LED RGB s'allume en vert et la console écrit `Voix`. Quand la parole s'arrête, la LED reste allumée encore 400 ms, puis s'éteint, et la console écrit `Silence (parole de … ms)` avec la durée de la parole. Un claquement de mains ou un coup sur la table, trop bref, ne suffit pas à allumer la LED.

```cpp file=.external/arduino-steami-sample/examples/imp34dt05/voice-activity-detector/voice-activity-detector.ino

```

**Comment ça marche** : contrairement aux autres exemples de la page, celui-ci lit lui-même les échantillons, avec `read()`. Il les range par **trames** de 320 échantillons (`FRAME_SAMPLES`), soit 20 ms de son, dans le tableau `frame`. Comme `read()` n'attend pas, chaque tour de `loop()` ajoute à la trame les échantillons arrivés depuis le tour précédent, à la suite de ceux déjà rangés (`filled` les compte) ; le programme ne traite la trame qu'une fois pleine. Le driver ne garde que 64 ms d'échantillons : le traitement d'une trame doit rester nettement plus court, sinon des échantillons se perdent.

Pour chaque trame, `computeRms()` puis `rmsToDbfs()` donnent son niveau en dBFS, et `zeroCrossingRate()` la part des paires d'échantillons consécutifs qui changent de signe. Une trame compte comme de la voix à deux conditions :

- **assez forte** : son niveau dépasse le bruit de fond d'au moins 10 dB (`MARGIN_DB`), et vaut au moins −55 dBFS (`MIN_VOICE_DBFS`) ;
- **voisée** : le taux de passages par zéro ne dépasse pas 0,25 (`MAX_CROSSING_RATE`). Une sinusoïde de fréquence f donne un taux de 2 × f / 16 000 : 0,25 correspond à 2000 Hz. Les voyelles portent l'essentiel de leur énergie sous 1 kHz et changent peu de signe ; un souffle ou un froissement change de signe bien plus souvent.

La LED ne s'allume qu'après 4 trames de voix de suite (`ATTACK_FRAMES`), soit 80 ms : un claquement ou un coup, trop bref, ne compte pas. Elle reste allumée 400 ms après la dernière trame de voix (`HANGOVER_MS`), pour passer les courtes pauses entre les mots. La durée écrite par `Silence (parole de … ms)` va du moment où la LED s'allume à la dernière trame de voix, sans ces 400 ms. `LED_GREEN` est le canal vert de la LED RGB (voir [Noms des broches](../../apprendre/premiers-programmes.md#noms-des-broches)).

Le bruit de fond, `background`, part du niveau de la première trame, puis suit le niveau des trames à trois vitesses. Après une trame plus calme, il fait 20 % du chemin vers son niveau (`FLOOR_DOWN`) : il descend vite quand la pièce devient plus calme. Après une trame plus forte, il n'en fait que 1 % (`FLOOR_UP`), et monte en 2 secondes environ (100 trames) ; après une trame de voix, 0,1 % seulement (`FLOOR_UP_VOICE`), soit 20 secondes environ. Un long discours n'est ainsi pas pris pour du bruit de fond, alors qu'un nouveau bruit continu, comme un ventilateur, finit par y entrer. Les lignes d'état, écrites toutes les 25 trames (`REPORT_FRAMES`), servent à régler ces constantes pour la pièce : par exemple, relever `MARGIN_DB` si la LED s'allume sans parole.

<EssayerExemple id="imp34dt05/voice-activity-detector" source="sample" />

## SoundLogger {#soundlogger}

**Ce qu'on observe** : la console écrit le nom du fichier, par exemple `Fichier : SOUND.CSV`, puis `Journal du niveau sonore toutes les 10 s.` Ensuite, toutes les 10 secondes, la LED RGB s'allume en bleu le temps d'écrire une ligne dans le fichier, et la console écrit la même ligne : quatre nombres séparés par des virgules, le temps écoulé en secondes, le niveau moyen et le niveau le plus fort de la période en dB SPL, et le plus fort échantillon. Bouton A tenu enfoncé au démarrage, la console écrit, après le nom du fichier, `Bouton A tenu : effacement du fichier...`.

```cpp file=.external/arduino-steami-sample/examples/imp34dt05/sound-logger/sound-logger.ino

```

**Comment ça marche** : le programme crée trois drivers : celui du microphone, le pont vers le DAPLink, `SteamiDaplinkBridge`, sur le [bus I²C interne](../../demarrer/installation.md#le-bus-ic-interne), et le driver du fichier, `SteamiDaplinkFlash`, qui passe par ce pont (voir [Exemples DAPLINK_FLASH](./daplink-flash.md)). Si le DAPLink ne répond pas, il écrit `Pont DAPLink introuvable.` et s'arrête, avant de démarrer le microphone.

`setup()` prépare ensuite le fichier en trois temps :

1. **Le nom.** `getFilename()` demande le nom actuel. Un fichier qui a déjà un nom le garde, même s'il a été donné par un autre programme : les lignes du niveau sonore s'ajoutent alors à son contenu, sous ce nom. Sinon, `setFilename("SOUND", "CSV")` le nomme **SOUND.CSV**. Si le nommage échoue, le programme écrit `Nommage du fichier impossible.` et s'arrête.
2. **L'effacement.** Le programme lit ensuite le bouton A, une seule fois : s'il est enfoncé, `clearFlash()` efface tout le contenu du fichier, et le nom reste. Il faut donc tenir le bouton dès le démarrage, jusqu'au message `Bouton A tenu : effacement du fichier...`. L'effacement prend de moins d'une seconde à une vingtaine de secondes selon la taille du fichier. S'il échoue, le programme écrit `Effacement du fichier impossible.` et s'arrête.
3. **L'en-tête.** `read()` lit le premier octet du fichier. S'il n'y en a aucun, le fichier est vide et reçoit d'abord la ligne de titres `seconds,leq_db_spl,max_db_spl,peak`. Sinon, les nouvelles lignes s'ajoutent à la suite des anciennes, sans nouvel en-tête.

Le programme démarre enfin le microphone avec une fenêtre d'une seconde (`WINDOW_MS`). Dans `loop()`, chaque fenêtre terminée ajoute le carré de sa valeur efficace à une somme, et met à jour la plus forte valeur efficace et le plus fort échantillon de la période. Après 10 fenêtres (`LOG_PERIOD_S`), le programme écrit une ligne, puis repart de zéro pour la période suivante. Chaque ligne donne :

- `seconds` : le temps écoulé depuis le démarrage du programme, en secondes entières, d'après `millis()` ;
- `leq_db_spl` : le **niveau équivalent** de la période, celui que calcule un sonomètre. Le programme fait la moyenne des carrés des valeurs efficaces des fenêtres, l'énergie du son, puis en prend la racine : la moyenne des valeurs en dB serait plus basse, car un bruit fort et bref compte plus en énergie qu'en dB ;
- `max_db_spl` : le niveau de la fenêtre d'une seconde la plus forte de la période ;
- `peak` : le plus fort échantillon de la période, de 0 à 32 768 ; vers 32 767, le signal sature.

Pour convertir ces valeurs efficaces en dB SPL, `toDbSpl()` passe par `rmsToDbfs()`, puis ajoute l'écart entre les dB SPL et les dBFS de la dernière fenêtre : cet écart ne dépend que du volume et du décalage réglé par `setLevelOffset()`. Les niveaux sont des estimations non étalonnées (voir [Le driver en bref](#le-driver-en-bref)) : un driver créé dans le programme ne reçoit pas la calibration `mi` enregistrée dans la carte (voir [Avec le driver IMP34DT05](../../explorer/son/microphone.md#avec-le-driver-imp34dt05)).

Les nombres décimaux sont écrits par `dtostrf()`, puis la ligne est assemblée par `snprintf()` : avec la bibliothèque C utilisée par défaut (Newlib Nano), `snprintf()` n'écrit pas les nombres décimaux. La LED bleue reste allumée pendant `writeLine()`, qui ajoute la ligne à la fin du fichier. D'après le commentaire de l'exemple, l'écriture prend environ 6 ms par octet ; le microphone continue de mesurer pendant ce temps, dans son interruption. Si le nombre d'octets écrits ne vaut pas la longueur de la ligne plus un (le retour à la ligne), le programme écrit `Écriture impossible (flash pleine ?).` au lieu de la ligne.

Le fichier se lit comme celui de [data_logger](./daplink-flash.md#data_logger) : le disque USB le montre tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton Reset ne suffit pas. Le rebranchement redémarre aussi l'exemple, qui reprend l'enregistrement : le compteur de secondes repart de 0, sans nouvel en-tête. Le fichier s'ouvre ensuite avec un tableur, qui peut tracer la courbe du niveau. Avec un ancien firmware DAPLink, qui ne sait pas relire le fichier, `read()` ne lit rien et la ligne de titres est réécrite à chaque démarrage (voir [data_logger](./daplink-flash.md#data_logger)). La section [Fichier sur le disque USB](../../explorer/fichiers/disque-usb.md) de la page Stockage donne les règles de ce fichier.

<EssayerExemple
  id="imp34dt05/sound-logger"
  source="sample"
  confirmation="Nomme le fichier du disque USB de la carte SOUND.CSV s'il n'a pas encore de nom, y écrit une ligne de titres s'il est vide, puis y ajoute une ligne toutes les 10 secondes dans la mémoire flash externe, à chaque démarrage du programme. Bouton A tenu enfoncé au démarrage : efface d'abord tout le contenu du fichier. Sinon, les lignes déjà écrites restent."
/>
