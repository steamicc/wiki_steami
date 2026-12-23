---
title: Buzzer
sidebar_position: 1
description: 'Jouer une note ou une mélodie avec le buzzer de la carte.'
---

<!-- cspell:ignore frequence duree -->

Le buzzer de la carte (un transducteur électromagnétique, sur la broche `SPEAKER`) se pilote avec deux fonctions de la couche `steami`, les mêmes qu'en Arduino :

- `tone(frequence)` joue un signal carré à cette fréquence, en hertz, jusqu'au prochain `tone()` ou `no_tone()` ;
- `tone(frequence, duree_ms)` s'arrête seul au bout de cette durée, en millisecondes, **sans bloquer** : le programme continue pendant le son ;
- `no_tone()` coupe le son ; une fréquence de 0 ou moins le coupe aussi.

Un nouveau `tone()` remplace le son en cours et sa durée. Pour enchaîner des notes, attendre la fin de chacune avec `sleep_ms()` avant la suivante :

```python file=.external/micropython-steami-sample/examples/io/au-clair-de-la-lune/main.py

```

**Dossier** : <LienSample id="io/au-clair-de-la-lune" />.

Le bloc `try` … `finally` coupe le buzzer même si le programme est interrompu par Ctrl-C ou par **Arrêter**. L'arrêt d'une note jouée avec une durée ne coupe jamais la note suivante, même s'il arrive en retard (voir [Les règles des callbacks](/docs/software/micropython/explorer/avance/timers#les-règles-des-callbacks)).

Le simulateur de STeaMi Python fait entendre le buzzer sans carte (voir [Écouter le buzzer](../../outils/steami-python/simulateur/capteurs-boutons.md#écouter-le-buzzer)).

## Le timer du buzzer

Le buzzer est piloté en PWM par le canal 4 du timer 1 du microcontrôleur, créé au premier `tone()` (voir [buzzer.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/steami/buzzer.py)). Les broches P7 et P11 du connecteur passent par le même timer : ne pas utiliser `tone()` en même temps qu'un PWM sur ces broches (voir [Sortie PWM](/docs/software/micropython/explorer/broches/connecteur/pwm)).

Pour aller plus loin : [trois mélodies](/docs/software/micropython/projets/musique/melodie) au choix des boutons, et [une mélodie qui accélère](/docs/software/micropython/projets/musique/roi-de-la-montagne).

**En faire un projet** : [La mélodie de Tetris](/docs/software/micropython/projets/musique/melodie-tetris), [Le lecteur de musique](/docs/software/micropython/projets/musique/music-player), [Envoyer du Morse](/docs/software/micropython/projets/musique/envoyer-du-morse).
