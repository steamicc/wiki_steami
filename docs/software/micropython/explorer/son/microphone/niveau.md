---
title: Le niveau sonore
sidebar_position: 1
description: "Mesurer le bruit en dB, l'afficher, compter des claquements de mains."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import micropython from '@site/micropython.json';

<!-- cspell:ignore activites projets dbfs -->

# Le niveau sonore

Ce programme vient des exemples de la couche `steami` ([Microphone](/docs/software/micropython/reference/exemples/steami-board/batterie-son/microphone)) : il affiche le niveau sonore cinq fois par seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/microphone.py

```

Le programme affiche d'abord `Microphone: IMP34DT05`, puis une ligne par fenêtre de 200 ms : le niveau sonore estimé, en dB SPL, et entre parenthèses le plus fort échantillon de la fenêtre. Si le microphone n'envoie aucun son, `begin()` renvoie `False`, le programme affiche `No microphone: no answer`, et la bibliothèque écrit une fois `[STeaMi] Microphone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`. Les lectures renvoient ensuite `nan`.

Comme les autres classes (voir [Avant de commencer](/docs/software/micropython/reference/capteurs#avant-de-commencer)), créer l'objet ne touche pas à la carte. `begin()`, ou la première lecture, démarre le microphone en 46 ms environ ; il tourne ensuite en continu, jusqu'à `end()`. Tous les objets `Microphone` d'un programme lisent le même flot, celui du pilote partagé (voir [Avec le pilote IMP34DT05](/docs/software/micropython/explorer/son/microphone/pilote)). Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/README.md#microphone`}>README de la couche <code>steami</code></a> décrit toute l'API de `Microphone`, en anglais.

Le microphone mesure le niveau sur une **fenêtre** de temps, 100 ms par défaut, réglée à 200 ms dans le programme ci-dessus. Chaque lecture donne la dernière fenêtre terminée :

- `read()` renvoie le niveau estimé en dB SPL, un nombre à virgule, décalage compris (voir [Le décalage et la calibration](#le-décalage-et-la-calibration)) ;
- `dbfs()` renvoie le niveau du signal numérique en dBFS : 0 dBFS correspond au son le plus fort que le microphone peut coder, et la valeur ne descend pas sous −120 ;
- `peak()` renvoie le plus fort échantillon de la fenêtre, en valeur absolue, de 0 à 32 768 ;
- `is_loud()` renvoie `True` quand `read()` dépasse 70 dB SPL ; `is_loud(80)` change ce seuil.

`level_ready()` renvoie `True` quand une fenêtre s'est terminée depuis la dernière lecture du niveau, faite par n'importe quel objet `Microphone`. Elle ne remet pas cet indicateur à zéro : `read()`, `dbfs()`, `peak()` et `is_loud()` le font. Une boucle plus rapide que la fenêtre qui lit sans attendre `level_ready()` obtient deux fois la même fenêtre.

La première lecture après le démarrage attend la fin de la première fenêtre, au plus la durée de la fenêtre plus 20 ms ; les suivantes n'attendent jamais. Sans microphone, ou faute de mémoire (voir [La mémoire et l'arrêt](/docs/software/micropython/explorer/son/microphone#la-mémoire-et-larrêt)), `read()` et `dbfs()` renvoient `nan`, `peak()` renvoie 0 et `level_ready()` renvoie `False`.

## Ce que vaut l'estimation

La classe calcule le niveau en dB SPL à partir du niveau en dBFS, avec la sensibilité de la fiche technique (−26 dBFS pour 94 dB SPL) et le [volume](#le-volume) `v` :

```text
dB SPL = dBFS − 20 × log10(2 × v) + 120 + décalage
```

Au volume par défaut, 5, cela donne `dBFS + 100`. La lecture va alors d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature.

C'est une **estimation**, pas une mesure de sonomètre :

- la sensibilité varie d'un microphone à l'autre : sans [calibration](#le-décalage-et-la-calibration), la valeur absolue peut s'écarter de celle d'un sonomètre ;
- le niveau n'est **pas pondéré** (pondération Z) : un sonomètre réglé en dB(A) atténue les sons graves comme l'oreille, la classe ne le fait pas. Un grondement grave, comme celui d'une ventilation, lit donc plus fort que sur le sonomètre.

Mesuré sur une V1c, sans étalonnage : une pièce calme, ordinateur allumé, lit entre 50 et 53 dB SPL, soit −50 à −47 dBFS au volume par défaut. Le niveau d'une pièce « calme » dépend de ce qui y fonctionne, ici un ordinateur. Toujours sur cette V1c, au-dessus du bruit de fond, les variations du niveau ont suivi celles du microphone d'une webcam à 1 dB près environ. Ces chiffres montrent l'ordre de grandeur et la cohérence des lectures, pas leur exactitude.

Sur une V1c, un étalonnage fait le 2 décembre 2026 a pris pour référence le sonomètre d'un téléphone, réglé en dB(A) et posé à côté du microphone. La source était un bruit blanc filtré en bande de tiers d'octave autour de 1 kHz, joué par un haut-parleur : dans cette bande, la pondération A change le niveau de moins de 1 dB, et les dB(A) du sonomètre se comparent donc aux dB SPL non pondérés de la carte. Avant l'étalonnage, la carte lisait de 86,5 à 86,8 dB SPL pour 82,5 dB(A) au sonomètre : elle surestimait le niveau d'environ 4 dB. Un décalage de −3,95 dB, l'écart entre la référence et la moyenne mesurée pendant l'étalonnage, a été enregistré comme [calibration `mi`](#le-décalage-et-la-calibration). À la vérification, après relecture de la zone de configuration, la carte lisait 82,2 dB SPL pour 82,5 dB(A).

Pour étalonner :

- ne pas prendre de son pur : les réflexions de la pièce font varier son niveau de plusieurs dB d'un point à un autre distant de quelques centimètres, et le sonomètre ne reçoit pas le même niveau que le microphone. Lors de cet étalonnage, un son pur de 1 kHz a donné un écart faux de 9 dB ;
- avec un sonomètre réglé en dB(A), ne pas prendre de bruit large bande, comme un bruit rose : la pondération A en atténue les graves, que la carte compte en entier. Prendre plutôt un bruit limité à une bande autour de 1 kHz ;
- jouer la source nettement au-dessus du bruit de la pièce, d'au moins 15 dB.

## La fenêtre

`set_window(ms)` règle la durée de la fenêtre, de 1 à 4000 ms : une valeur hors de ces bornes est ramenée à la plus proche. `window()` la renvoie. Une longue fenêtre donne un niveau stable ; une courte fenêtre suit les bruits brefs :

- 200 ms pour un sonomètre affiché à l'écran ;
- 10 à 20 ms pour attraper un claquement de mains.

La fenêtre vaut pour le microphone, donc pour tous les objets `Microphone` du programme. La prendre au moins aussi longue que le tour de la boucle : une lecture ne donne que la dernière fenêtre terminée, et celles d'entre deux sont perdues.

Ce programme compte les claquements de mains, avec une fenêtre de 20 ms :

```python file=.external/micropython-steami-sample/examples/microphone/claquements/main.py

```

**Dossier** : <LienSample id="microphone/claquements" />.

Un son compte une seule fois, au moment où le niveau passe au-dessus du seuil. Si la pièce est bruyante, ou si chaque claquement compte double, monter le seuil : `is_loud(80)`. L'exemple [`clap_detector.py`](/docs/software/micropython/reference/exemples/imp34dt05#clapdetector) du pilote compte aussi les claquements, et allume ou éteint la LED bleue.

## Le volume

`set_volume(v)` règle le gain numérique du filtre, égal à `2 × v`, avec `v` de 0 à 6 ; le volume par défaut est 5. Elle renvoie `False` pour une valeur hors de ces bornes, sans rien changer. `volume()` renvoie le volume en cours. Le volume vaut pour le microphone, donc pour tous les objets `Microphone`, et s'applique aussi aux échantillons de [`readinto()`](/docs/software/micropython/explorer/son/microphone/echantillons).

La formule du niveau tient compte du volume : changer le volume ne change pas, en principe, le niveau estimé, mais déplace la saturation. Dans un lieu très bruyant, par exemple avec un buzzer tout près de la carte, `set_volume(1)` repousse la saturation vers 114 dB SPL, au lieu de 100. Au volume 0, le microphone est muet : `read()` et `frequency()` renvoient `nan`.

## Le décalage et la calibration

Une **calibration** enregistrée dans la zone de configuration du DAPLink, sous la clé `mi`, corrige l'estimation d'après un sonomètre. Elle est appliquée d'elle-même au premier usage du microphone, comme les autres calibrations (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)), et vaut pour tous les objets `Microphone`. L'outil `calibrate_microphone.py` la mesure et l'enregistre : voir [Calibrer le microphone](/docs/software/micropython/explorer/fichiers/calibrations#calibrer-le-microphone) et l'exemple [`calibrate_microphone.py`](/docs/software/micropython/reference/exemples/steami-config/calibrations#calibrate_microphone).

`set_offset(-3)` ajoute en plus un décalage, en dB, à chaque `read()` de cet objet, par-dessus la calibration enregistrée ; `offset()` le renvoie. Ce décalage reste en mémoire vive : rien n'est enregistré, et il se perd au redémarrage du programme. `dbfs()` et `peak()` ne tiennent compte d'aucun décalage.

## Afficher le niveau sur l'écran

Ce second programme dessine un sonomètre sur l'écran : une jauge ronde, avec le niveau en grands chiffres au centre. Ses textes sont en anglais.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/sound_level_demo.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Sound level en titre, une jauge en arc de 30 à 100, 62.5 dB au centre, IMP34DT05 en bas](/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp)

</Release>
</ReleaseTabs>

L'exemple lit le niveau sur une fenêtre de 200 ms et rafraîchit l'écran cinq fois par seconde : une jauge ronde de 30 à 100 dB SPL, la plage de lecture au volume par défaut, le titre `Sound level`, le niveau en grands chiffres avec une décimale et l'unité `dB`, puis le nom de la puce du microphone en dessous. La jauge devient rouge au-dessus de 85 dB. Le niveau est une estimation sans étalonnage : une pièce calme donne environ 30 à 50 dB, une voix près de la carte 70 dB ou plus. Quand le microphone ne donne aucun son, `read()` renvoie `nan` : la jauge reste vide et l'écran affiche `--`. À l'arrêt du programme (Ctrl+C), l'écran est effacé. L'écran est créé et démarré **avant** le microphone : voir [La mémoire et l'arrêt](/docs/software/micropython/explorer/son/microphone#la-mémoire-et-larrêt). Les fonctions de dessin sont décrites sur la page [Écran](/docs/software/micropython/explorer/ecran).
