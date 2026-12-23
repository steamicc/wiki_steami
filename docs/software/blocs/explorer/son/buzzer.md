---
title: Buzzer
sidebar_position: 1
description: Jouer un son avec le buzzer de la carte STeaMi avec les blocs.
---

**[Buzzer STeaMi] jouer … Hz pendant … ms**, dans **Actionneurs › Musique**, lance le son et passe aussitôt au bloc suivant : le son s'arrête seul à la fin de sa durée, pendant que le programme continue. Un nouveau son remplace celui en cours. Pour enchaîner des notes, placer un bloc **attendre** de la même durée après chacune :

![Programme en blocs : au démarrage, jouer 440 Hz pendant 200 ms avec le buzzer STeaMi, attendre 200 millisecondes, jouer 660 Hz pendant 200 ms, attendre 200 millisecondes, jouer 880 Hz pendant 300 ms, attendre 300 millisecondes, écrire fin dans la console](/img/software/blocs/io-buzzer.webp)

Avec une durée de 0, le son continue jusqu'à **[Buzzer STeaMi] arrêter le son**, qui coupe aussi un son en cours. Le buzzer partage son timer avec les broches P7 et P11 : ne pas jouer de son pendant un signal PWM sur ces broches.

```python run
import machine
from steami import tone
import utime

tone(int(440), int(200))
utime.sleep_ms(200)
tone(int(660), int(200))
utime.sleep_ms(200)
tone(int(880), int(300))
utime.sleep_ms(300)
print('fin')
```

**En faire un projet** : [La mélodie de Tetris](/docs/software/blocs/projets/musique/melodie-tetris), [Envoyer du Morse](/docs/software/blocs/projets/musique/envoyer-du-morse).
