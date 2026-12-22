---
title: Microphone
sidebar_position: 2
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import exemplesArduino from '@site/exemples-arduino.json';

<!-- cspell:ignore activites Dbfs dbfs -->

# Microphone

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

Le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases (V1a, V1b et V1c), mesure le son en continu. La classe `SteamiMicrophone` en donne le niveau sonore, la fréquence la plus forte et les échantillons. Le microphone n'est pas sur le bus I²C : il est relié à deux broches du STM32WB55, `MIC_CLK` (PA3) et `MIC_IN` (PA10), et lu par le périphérique SAI1 avec un canal DMA. Le driver de la bibliothèque convertit ce flot en échantillons de 16 bits, 16 000 par seconde, à chaque interruption du DMA (voir [Le driver en bref](../../reference/exemples/imp34dt05.md#le-driver-en-bref) de la page IMP34DT05). La classe se crée donc sans `Steami.wire()`.

Si la compilation s'arrête sur `SteamiMicrophone.h: No such file or directory`, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Bibliothèques STeaMi](../../demarrer/installation.md)).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Le niveau sonore

```cpp file=.external/arduino-steami-sample/examples/microphone/sonometre/sonometre.ino

```

<EssayerExemple id="microphone/sonometre" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 61.2 dB SPL au centre](/img/software/arduino/jumelles/microphone-sonometre-v1c.webp)

</Release>
</ReleaseTabs>

Ce programme est un sonomètre : à chaque fenêtre de 200 ms, il écrit le niveau sonore estimé sur le moniteur série, dans une ligne comme `Niveau : 52.3 dB SPL`, et l'affiche sur l'écran, en grands chiffres, sous le titre `Son`, avec une jauge ronde de 30 à 100 dB SPL. Sans mesure, l'écran écrit `--` à la place du nombre. L'écran est démarré avant le microphone (voir [Afficher le niveau sur l'écran](#afficher-le-niveau-sur-lécran)). Si le microphone n'envoie aucun son, le programme écrit `Microphone non détecté`, après le message de la bibliothèque décrit plus bas, et s'arrête.

La bibliothèque a aussi son exemple, **STeaMi → STEAMI_BOARD → Microphone** : il écrit cinq fois par seconde le niveau sonore estimé, le plus fort échantillon et, quand le son est assez fort, la fréquence dominante. La page [Exemples STEAMI_BOARD](../../reference/exemples/steami-board/batterie-son/microphone.md) le montre, l'explique et l'envoie sur la carte.

Comme les autres classes (voir [La forme commune](../avance/carte.md#la-forme-commune)), déclarer un objet `SteamiMicrophone` ne touche pas à la carte. `begin()`, ou la première lecture, démarre le microphone ; il tourne ensuite en continu, jusqu'à `end()`. `chip()` renvoie `"IMP34DT05"`. Tous les objets `SteamiMicrophone` d'un programme lisent le même flot, celui du driver partagé (voir [Avec le driver IMP34DT05](#avec-le-driver-imp34dt05)).

Si le microphone n'envoie aucun son, `begin()` renvoie `false`, `error()` renvoie `"no answer"`, et la bibliothèque écrit une fois sur le moniteur série `[STeaMi] SteamiMicrophone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`. Les lectures renvoient ensuite `NAN` (affiché `nan`), 0 ou `false`. Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/steami_board/README.md`}>README de la bibliothèque <code>steami_board</code></a> décrit toute l'API de `SteamiMicrophone`, en anglais.

Le microphone mesure le niveau sur une **fenêtre** de temps, 100 ms par défaut (voir [La fenêtre](#la-fenêtre)). Chaque lecture donne la dernière fenêtre terminée :

```cpp
float db = micro.read();        // niveau estimé en dB SPL, décalages compris
float pleine = micro.dbfs();    // niveau du signal numérique, en dBFS
uint16_t crete = micro.peak();  // plus fort échantillon de la fenêtre
```

- `read()` renvoie le niveau estimé en dB SPL, un nombre à virgule, décalage compris (voir [Le décalage et la calibration](#le-décalage-et-la-calibration)) ;
- `dbfs()` renvoie le niveau du signal numérique en dBFS : 0 dBFS correspond au son le plus fort que le microphone peut coder, et la valeur ne descend pas sous −120 ;
- `peak()` renvoie le plus fort échantillon de la fenêtre, en valeur absolue, de 0 à 32 768 ;
- `isLoud()` renvoie `true` quand `read()` dépasse 70 dB SPL ; `isLoud(80)` change ce seuil.

`levelReady()` renvoie `true` quand une fenêtre s'est terminée depuis la dernière lecture du niveau, faite par n'importe quel objet `SteamiMicrophone` ou par le driver partagé. Elle ne remet pas cet indicateur à zéro : `read()`, `dbfs()`, `peak()` et `isLoud()` le font. Une boucle plus rapide que la fenêtre qui lit sans attendre `levelReady()` obtient deux fois la même fenêtre.

La première lecture après le démarrage attend la fin de la première fenêtre, au plus la durée de la fenêtre plus 20 ms ; les suivantes n'attendent jamais. Sans microphone, `read()` et `dbfs()` renvoient `NAN`, `peak()` renvoie 0, `levelReady()` et `isLoud()` renvoient `false`.

Une version plus courte du sonomètre affiche le niveau arrondi à l'unité, en dB, sous le titre « Son », sans jauge, et l'écrit dans le moniteur série deux fois par seconde :

```cpp file=.external/arduino-steami-sample/examples/microphone/niveau/niveau.ino

```

<EssayerExemple id="microphone/niveau" source="sample" />

Dans une pièce calme, avec un ordinateur qui tourne à côté, l'écran montre :

![Écran rond de 240 pixels d'une V1c : Son en titre, 62 dB au centre](/img/software/blocs/microphone-niveau-v1c.webp)

Quand le microphone ne répond pas, l'écran écrit `--` et le moniteur série `nan`. Le moniteur écrit le niveau avec deux décimales.

### Ce que vaut l'estimation

La classe calcule le niveau en dB SPL à partir du niveau en dBFS, avec la sensibilité de la fiche technique (−26 dBFS pour 94 dB SPL) et le [volume](#le-volume) `v` :

```text
dB SPL = dBFS − 20 × log10(2 × v) + 120 + décalage
```

Au volume par défaut, 5, cela donne `dBFS + 100`. La lecture va alors d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature.

C'est une **estimation**, pas une mesure de sonomètre :

- la sensibilité varie d'un microphone à l'autre : sans [calibration](#le-décalage-et-la-calibration), la valeur absolue peut s'écarter de celle d'un sonomètre ;
- le niveau n'est **pas pondéré** (pondération Z) : un sonomètre réglé en dB(A) atténue les sons graves comme l'oreille, la classe ne le fait pas. Un grondement grave, comme celui d'une ventilation, lit donc plus fort que sur le sonomètre.

Mesuré sur une V1c, sans étalonnage, avec les exemples [Microphone](../../reference/exemples/steami-board/batterie-son/microphone.md) et [ScreenSoundLevel](../../reference/exemples/steami-board/ecran/sonometre.md) : une pièce calme, carte posée à côté d'un ordinateur allumé, lit entre 50 et 55 dB SPL, soit −50 à −45 dBFS au volume par défaut. Le niveau d'une pièce « calme » dépend de ce qui y fonctionne. Ces chiffres montrent l'ordre de grandeur des lectures, pas leur exactitude.

Sur une V1c, un étalonnage fait le 2 décembre 2026 a pris pour référence le sonomètre d'un téléphone, réglé en dB(A) et posé à côté du microphone. La source était un bruit blanc filtré en bande de tiers d'octave autour de 1 kHz, joué par un haut-parleur : dans cette bande, la pondération A change le niveau de moins de 1 dB, et les dB(A) du sonomètre se comparent donc aux dB SPL non pondérés de la carte. Avant l'étalonnage, la carte lisait de 86,5 à 86,8 dB SPL pour 82,5 dB(A) au sonomètre : elle surestimait le niveau d'environ 4 dB. Un décalage de −3,95 dB, l'écart entre la référence et la moyenne mesurée pendant l'étalonnage, a été enregistré comme [calibration `mi`](#le-décalage-et-la-calibration). À la vérification, après relecture de la zone de configuration, la carte lisait 82,2 dB SPL pour 82,5 dB(A).

Pour étalonner :

- ne pas prendre de son pur : les réflexions de la pièce font varier son niveau de plusieurs dB d'un point à un autre distant de quelques centimètres, et le sonomètre ne reçoit pas le même niveau que le microphone. Lors de cet étalonnage, un son pur de 1 kHz a donné un écart faux de 9 dB ;
- avec un sonomètre réglé en dB(A), ne pas prendre de bruit large bande, comme un bruit rose : la pondération A en atténue les graves, que la carte compte en entier. Prendre plutôt un bruit limité à une bande autour de 1 kHz ;
- jouer la source nettement au-dessus du bruit de la pièce, d'au moins 15 dB.

### La fenêtre

`setWindow(ms)` règle la durée de la fenêtre, de 1 à 4000 ms : une valeur hors de ces bornes est ramenée à la plus proche. `window()` la renvoie. Une longue fenêtre donne un niveau stable ; une courte fenêtre suit les bruits brefs :

- 200 ms pour un sonomètre affiché à l'écran ;
- 10 à 20 ms pour attraper un claquement de mains.

La fenêtre vaut pour le microphone, donc pour tous les objets `SteamiMicrophone` du programme. `setWindow()` peut s'appeler avant `begin()`. La prendre au moins aussi longue que le tour de la boucle : une lecture ne donne que la dernière fenêtre terminée, et celles d'entre deux sont perdues.

Ce programme compte les claquements de mains, avec une fenêtre de 20 ms :

```cpp file=.external/arduino-steami-sample/examples/microphone/claquements/claquements.ino

```

<EssayerExemple id="microphone/claquements" source="sample" />

Un son compte une seule fois, au moment où le niveau passe au-dessus du seuil. Si la pièce est bruyante, ou si chaque claquement compte double, monter le seuil : `isLoud(80)`. L'exemple **STeaMi → IM34DT05 → ClapDetector** fait de même avec le driver, et allume ou éteint la LED (voir [ClapDetector](../../reference/exemples/imp34dt05.md#clapdetector)).

### Le volume

`setVolume(v)` règle le gain numérique du filtre, égal à `2 × v`, avec `v` de 0 à 6 ; le volume par défaut est 5. Elle renvoie `false` pour une valeur hors de ces bornes, sans rien changer. `volume()` renvoie le volume en cours. Le volume vaut pour le microphone, donc pour tous les objets `SteamiMicrophone`, et s'applique aussi aux échantillons de [`readInto()`](#les-échantillons).

La formule du niveau tient compte du volume : changer le volume ne change pas, en principe, le niveau estimé, mais déplace la saturation. Dans un lieu très bruyant, par exemple avec un buzzer tout près de la carte, `setVolume(1)` repousse la saturation vers 114 dB SPL, au lieu de 100. Au volume 0, le microphone est muet : `read()` et `frequency()` renvoient `NAN`, et `dbfs()` renvoie −120.

### Le décalage et la calibration

Une **calibration** enregistrée dans la zone de configuration du DAPLink, sous la clé `mi`, corrige l'estimation d'après un sonomètre. Elle est appliquée d'elle-même au démarrage du microphone, par `begin()` ou par le driver partagé, comme les autres calibrations (voir [Calibrations](../avance/carte.md#calibrations)), et vaut pour tous les objets `SteamiMicrophone`. L'exemple **STeaMi → STEAMI_CONFIG → calibrate_microphone** la mesure et l'enregistre : voir [calibrate_microphone](../../reference/exemples/steami-config/calibrations.md#calibrate_microphone).

`micro.setOffset(-3)` ajoute en plus un décalage, en dB, à chaque `read()` de cet objet, par-dessus la calibration enregistrée ; `offset()` le renvoie. Ce décalage reste en mémoire vive : rien n'est enregistré, et il se perd au redémarrage de la carte. `dbfs()` et `peak()` ne tiennent compte d'aucun décalage.

`Steami.calibrated(SteamiChip::IMP34DT05)` indique si la calibration `mi` a été appliquée. `Steami.printInfo()` n'a pas de ligne pour le microphone, qui n'est pas sur le bus I²C. `Steami.calibrate(SteamiChip::IMP34DT05)`, appelé avant le démarrage du microphone, renvoie `false` ; la calibration est essayée de nouveau au démarrage.

## Afficher le niveau sur l'écran

Le programme du haut de la page affiche le niveau sur une jauge ronde, de 30 à 100 dB SPL, la plage de lecture au volume par défaut, avec une fenêtre de 200 ms. L'exemple **STeaMi → STEAMI_BOARD → ScreenSoundLevel** de la bibliothèque fait de même, et passe la jauge au rouge au-dessus de 85 dB : voir [ScreenSoundLevel](../../reference/exemples/steami-board/ecran/sonometre.md), avec ses photos. Les fonctions de dessin sont décrites sur la page [Écran](../ecran/index.md).

Dans ces deux programmes, l'écran est démarré au tout début de `setup()`, avant le microphone. Sur une V1c, l'image de l'écran demande 115 200 octets d'un seul tenant, pris dans la mémoire libre au moment de `begin()` : ce bloc s'obtient plus facilement tant que rien d'autre n'a été réservé. Quand il manque, la bibliothèque écrit `[STeaMi] SteamiScreen: not enough RAM for the colour screen (115200 bytes in one block). Call screen.begin() first in setup(). (E31)`. Garder cet ordre, l'écran d'abord, dans un programme qui utilise les deux ; le microphone, lui, ne prend pas sa mémoire à ce moment-là (voir [La mémoire et l'arrêt](#la-mémoire-et-larrêt)).

## La fréquence dominante

```cpp file=.external/arduino-steami-sample/examples/microphone/frequence/frequence.ino

```

<EssayerExemple id="microphone/frequence" source="sample" />

`frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie leur fréquence la plus forte, en hertz. L'appel bloque le programme 35 ms environ. Il renvoie `NAN` sans microphone, au volume 0, ou quand le niveau de ces échantillons, en dB SPL, décalages compris, reste sous 50 dB SPL : `frequency(40)` abaisse ce seuil. Ce son n'est pas celui de la fenêtre de `read()` : c'est le son qui suit l'appel. Le calcul prend environ 5 Ko sur la pile pendant l'appel (les 512 échantillons et deux tableaux de 512 nombres à virgule), puis les rend.

La fréquence est mesurée d'après l'horloge du microphone, tirée de l'oscillateur interne du STM32WB55 : d'après le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md`}>README du driver</a>, l'erreur absolue peut atteindre 1 % environ. Une voix ou un bruit n'a pas de fréquence unique : la valeur saute alors d'une composante à l'autre. Pour un son joué sous 2 kHz, le buzzer de la carte fait surtout entendre une harmonique proche de 3 kHz : l'exemple [BuzzerSelfTest](../../reference/exemples/imp34dt05.md#buzzerselftest) joue donc de 2 à 4 kHz.

## Les échantillons

`readInto(tampon, nombre)` remplit un tableau de `int16_t` avec des échantillons neufs, des entiers de −32 768 à 32 767, à 16 000 par seconde. Elle jette d'abord les échantillons en attente, puis bloque le temps de remplir le tableau, `nombre / 16` millisecondes, et renvoie le nombre d'échantillons copiés : 0 sans microphone, et moins que `nombre` si le son cesse d'arriver en cours de route.

```cpp file=.external/arduino-steami-sample/examples/microphone/echantillons/echantillons.ino

```

<EssayerExemple id="microphone/echantillons" source="sample" />

Le programme n'appelle pas `begin()` : la première lecture démarre le microphone. Chaque échantillon prend deux octets : une seconde de son prend 32 000 octets de mémoire vive.

Pendant `readInto()`, le programme ne fait rien d'autre. Entre deux appels, les échantillons attendent dans un anneau du driver de 1024 échantillons, soit 64 ms, puis se perdent. Pour traiter le son en continu, lire plutôt le driver partagé au moins toutes les 64 ms, avec `available()` et `read()` : `overruns()` compte les échantillons perdus (voir [Avec le driver IMP34DT05](#avec-le-driver-imp34dt05)).

## La mémoire et l'arrêt

Le microphone ne prend pas sa mémoire au démarrage : les tampons du DMA, l'anneau des échantillons et le filtre sont réservés à la compilation, comme des variables globales, dès qu'un croquis utilise `SteamiMicrophone`. Compilés avec la bibliothèque 0.49.0 et le paquet STM32duino 3.1.0, deux croquis qui ne diffèrent que par le microphone ont montré un écart d'environ 4 900 octets sur la ligne des variables globales du compte rendu de compilation. Il n'y a donc pas, en Arduino, de message « pas assez de mémoire » pour le microphone : seul [`frequency()`](#la-fréquence-dominante) emprunte en plus environ 5 Ko de pile pendant son appel.

Un microphone qui n'envoie aucun son donne le message `E10` (voir plus haut) : l'objet n'essaie plus de le démarrer, et ses lectures renvoient aussitôt `NAN`, 0 ou `false`. Seul `end()`, décrit plus bas, le remet à son état de départ. Si le flot de son s'interrompt pendant que le microphone tourne, la lecture suivante le redémarre une fois, puis attend sa première fenêtre ; si le son ne revient pas, elle renvoie `NAN`, la bibliothèque écrit le message `E10` et `status()` passe à `SteamiStatus::NOT_RESPONDING`.

`end()` arrête le microphone et libère SAI1, son canal DMA et les broches. L'objet revient à son état de départ, `SteamiStatus::NOT_STARTED` : sa lecture suivante redémarre le microphone. Pendant l'arrêt, les autres objets `SteamiMicrophone` lisent `NAN`, 0 ou `false`, jusqu'à leur propre `begin()`, ou jusqu'à ce qu'un autre objet, ou `steamiImp34dt05()`, redémarre le microphone : ils lisent alors de nouveau le flot partagé. `Steami.end()` arrête aussi le microphone et remet à 0 le décalage de la calibration `mi` ; `Steami.begin()` ne le redémarre pas : seul `micro.begin()`, ou la lecture d'un objet resté dans l'état `SteamiStatus::NOT_STARTED`, le redémarre.

Le driver occupe SAI1, PLLSAI1 et le canal 1 du DMA1, et sa conversion prend environ 17 % du processeur tant que le microphone tourne (voir [Le driver en bref](../../reference/exemples/imp34dt05.md#le-driver-en-bref) de la page IMP34DT05). La bibliothèque définit `DMA1_Channel1_IRQHandler()` dans tout croquis qui l'utilise : un croquis ou une autre bibliothèque qui définit cette fonction obtient une erreur `multiple definition` à l'édition des liens. Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md#limitations`}>README du driver</a> donne l'option `-DSTEAMI_IMP34DT05_NO_DMA_IRQ_HANDLER` qui retire celle de la bibliothèque.

## Avec le driver IMP34DT05

Composant IMP34DT05, présent sur toutes les releases. Driver : bibliothèque STeaMi, classe `SteamiIMP34DT05`.

```cpp file=.external/arduino-steami-sample/examples/microphone/driver-imp34dt05/driver-imp34dt05.ino

```

<EssayerExemple id="microphone/driver-imp34dt05" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 56.3 dB SPL au centre](/img/software/arduino/jumelles/microphone-driver-imp34dt05-v1c.webp)

</Release>
</ReleaseTabs>

Ce programme fait le même sonomètre que celui du haut de la page, mais crée son propre driver, sans `Steami.wire()`. Si aucun son n'arrive, il écrit `IMP34DT05 non détecté` et s'arrête, sans message de la bibliothèque. Sinon, il règle la fenêtre à 200 ms avec `setLevelWindowMs(200)`, et lit le niveau estimé de chaque fenêtre terminée avec `levelDbSpl()`, quand `levelReady()` le permet. Ce niveau ne tient pas compte de la calibration `mi` enregistrée dans la carte.

Le driver garde ses propres noms : `setLevelWindowMs()` pour la fenêtre, `levelDbSpl()` pour le niveau en dB SPL, `levelDbfs()` pour le niveau en dBFS, `level()` pour la valeur efficace (`rms`), le plus fort échantillon (`peak`), le niveau en dBFS (`dbfs`) et le niveau en dB SPL (`dbSpl`) d'un coup, `dominantFrequencyHz()` pour la fréquence. Avant la fin de la première fenêtre, `rms`, `dbfs` et `dbSpl` valent `NAN`, et `peak` vaut 0. Son `read(tampon, nombre)` ne bloque pas : il copie les échantillons en attente, au plus 1024. `available()` donne le nombre d'échantillons en attente, et `overruns()` celui des échantillons perdus parce que l'anneau était plein. Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md`}>README du driver</a> décrit toute son API.

La carte n'a qu'un microphone, et le driver occupe SAI1 et le DMA : utiliser soit un driver créé dans le programme, soit la classe `SteamiMicrophone`, pas les deux. Un driver créé dans le programme, comme dans l'exemple ci-dessus, ne reçoit pas la calibration `mi`. Pour aller plus loin dans un programme qui utilise la classe, prendre plutôt le **driver partagé** :

```cpp file=.external/arduino-steami-sample/examples/microphone/driver-partage/driver-partage.ino

```

<EssayerExemple id="microphone/driver-partage" source="sample" />

Le programme appelle `steamiImp34dt05()` dans `setup()`. Si cette fonction renvoie `nullptr`, il écrit un message et ne fait plus rien. Sinon, `loop()` vide l'anneau avec `read()` toutes les 10 ms environ et écrit chaque seconde une ligne : les échantillons en attente (`available()`), ceux perdus depuis le démarrage du microphone (`overruns()`) et ceux lus pendant la seconde. À 16 000 échantillons par seconde, une seconde en compte environ 16 000, et un bloc du DMA, qui arrive toutes les millisecondes, en apporte 16. Sur une carte V1c, le croquis a lu de 16 016 à 16 096 échantillons par seconde, `available()` est resté à 0 et aucun échantillon ne s'est perdu pendant `loop()`, qui lit l'anneau bien plus souvent que toutes les 64 ms. `steamiImp34dt05()` lit la calibration avant de démarrer le flot : aucun échantillon ne devrait plus se perdre avant la première lecture (à confirmer sur la carte). Pour voir `overruns()` augmenter, ajouter un `delay(100)` dans `loop()` : l'anneau de 1024 échantillons se remplit en 64 ms, avant la lecture suivante.

`steamiImp34dt05()` démarre le microphone et lui applique la calibration enregistrée ; elle renvoie `nullptr` si le microphone n'envoie aucun son. La calibration y est rangée comme décalage du niveau (`setLevelOffset()`) : changer ce décalage change aussi le niveau de tous les objets `SteamiMicrophone`.

Dans l'Arduino IDE, les exemples du driver sont rangés dans **STeaMi → IM34DT05**, sans le P, pour des raisons historiques : un indicateur de niveau sonore (**SoundLevel**), un détecteur de claquements de mains qui allume ou éteint la LED (**ClapDetector**) et un accordeur (**FrequencyMeter**). Trois autres croquis viennent du dépôt arduino-steami-sample : un test où la carte écoute son propre buzzer (**BuzzerSelfTest**), un relevé du niveau dans un fichier du disque USB (**SoundLogger**) et un détecteur de voix (**VoiceActivityDetector**).

Exemples à essayer sur la carte : [Exemples IMP34DT05](../../reference/exemples/imp34dt05.md), qui expliquent aussi la conversion du son et son coût pour le processeur.

## Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le croquis joue 2000, 3000 et 4000 Hz avec `tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 2 % près de celle jouée. Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz : pour un son plus grave, une harmonique sort plus fort que le son lui-même (1000 Hz s'entend à 3000 Hz). Quand la fréquence mesurée est un multiple de celle jouée, le croquis dit quelle harmonique il a entendue. Le test tourne une fois ; le bouton RESET le relance.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : trois bips, puis un écran OK ou ÉCHEC. Le moniteur série donne, pour chaque son, la fréquence mesurée, le niveau et le verdict (« ÉCHEC (trop faible) » quand le microphone n'entend rien d'assez fort).

Écart avec le programme MicroPython : la tolérance est de 2 % au lieu de 1 %. Avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne de 16 MHz, précis à environ 1 %, et non du quartz de la carte.

**En MicroPython** : <LienSample id="activites/buzzer-self-test" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : TEST BUZZER en haut, OK en grands caractères verts, puis 3/3 sons et RESET : refaire](/img/software/arduino/activites/buzzer-self-test-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/buzzer-self-test/buzzer-self-test.ino

```

<EssayerExemple id="activites/buzzer-self-test" source="sample" />

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/son/microphone.md) et [en blocs](../../../blocs/explorer/son/microphone.md).
