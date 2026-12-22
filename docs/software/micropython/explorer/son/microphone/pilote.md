---
title: Avec le pilote IMP34DT05
sidebar_position: 9
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import micropython from '@site/micropython.json';

<!-- cspell:ignore activites projets readinto -->

# Avec le pilote IMP34DT05

Le pilote lit le microphone directement, sans passer par la classe `Microphone`. Ce programme écrit cinq fois par seconde le niveau sonore estimé, en dB SPL.

Le programme de cette page vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](/docs/software/micropython/reference/capteurs#aller-plus-loin--les-pilotes)). Le pilote s'appelle `im34dt05`, sans le P, pour des raisons historiques ; sa classe porte le vrai nom du composant, `IMP34DT05`.

```python file=.external/micropython-steami-lib/lib/im34dt05/examples/sound_level.py

```

Le pilote garde ses propres noms : `set_level_window_ms()` pour la fenêtre, `level_db_spl()` pour le niveau en dB SPL, `level()` pour la valeur efficace, le plus fort échantillon, le niveau en dBFS et le niveau en dB SPL d'un coup, `dominant_frequency_hz()` pour la fréquence. Son `readinto(tampon)` ne bloque pas : il copie les échantillons en attente, au plus 1024. `available()` donne le nombre d'échantillons en attente, et `overruns()` celui des échantillons perdus parce que l'anneau était plein. Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/im34dt05/README.md`}>README du pilote</a> décrit toute son API.

La carte n'a qu'un microphone, et le module `_im34dt05` un seul flot : utiliser soit le pilote, soit la classe `Microphone`, pas les deux. Un pilote créé dans le programme, comme dans l'exemple ci-dessus, ne reçoit pas la calibration `mi`. Pour aller plus loin dans un programme qui utilise la classe, prendre plutôt le **pilote partagé** :

```python run
from steami import Steami

pilote = Steami.imp34dt05()  # démarré, calibration appliquée, ou None sans microphone
if pilote is not None:
    print(pilote.available(), "échantillons en attente,", pilote.overruns(), "perdus")
```

`Steami.imp34dt05()` démarre le microphone et lui applique la calibration enregistrée. La calibration y est rangée comme décalage du niveau (`set_level_offset()`) : changer ce décalage change aussi le niveau de tous les objets `Microphone`.

## Autres exemples du pilote

Trois autres exemples du pilote sont les portages de croquis Arduino de même nom. Comme `sound_level.py`, ils créent leur propre pilote, sans la calibration `mi`, et écrivent leurs messages en anglais :

- [`buzzer_selftest.py`](/docs/software/micropython/reference/exemples/imp34dt05#buzzerselftest) joue trois notes, 2000, 3000 et 4000 Hz, au buzzer et mesure la fréquence que le microphone entend : la console donne `PASS` ou `FAIL` pour chaque note (`FAIL (harmonic xN)` quand il entend une harmonique de la note), puis le bilan `SELF-TEST PASSED` ou `SELF-TEST FAILED` ([BuzzerSelfTest](/docs/software/arduino/reference/exemples/imp34dt05#buzzerselftest) en Arduino) ;
- [`clap_detector.py`](/docs/software/micropython/reference/exemples/imp34dt05#clapdetector) allume ou éteint la LED bleue à chaque claquement de mains, et le compte dans la console : `Clap #1`, `Clap #2`… ([ClapDetector](/docs/software/arduino/reference/exemples/imp34dt05#clapdetector)) ;
- [`frequency_meter.py`](/docs/software/micropython/reference/exemples/imp34dt05#frequencymeter) sert d'accordeur : environ quatre fois par seconde, la console donne la fréquence dominante, la note la plus proche et l'écart en cents, par exemple `A4 +0 cents`, ou `(too quiet)` quand le son reste sous −50 dBFS ([FrequencyMeter](/docs/software/arduino/reference/exemples/imp34dt05#frequencymeter)).

Deux pages présentent d'autres programmes qui utilisent ce pilote : [Détecter la voix](/docs/software/micropython/explorer/son/microphone/voix) et [Enregistrer le niveau sonore](/docs/software/micropython/explorer/son/microphone/journal).

Exemples à essayer sur la carte : [Exemples IMP34DT05](/docs/software/micropython/reference/exemples/imp34dt05).

## Lire les échantillons soi-même

Ce programme lit les échantillons à la place de la classe `Microphone`, avec le pilote que la bibliothèque a déjà démarré et calibré. Chaque seconde, la console donne le nombre d'échantillons lus (environ 16 000), ceux qui attendent dans la mémoire du pilote et ceux qui se sont perdus parce que le programme lisait trop lentement.

```python file=.external/micropython-steami-sample/examples/microphone/driver-partage/main.py

```
