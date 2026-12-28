---
title: Buzzer
sidebar_position: 1
description: Jouer un son avec le buzzer de la carte STeaMi avec les blocs.
---

![Un chef d'orchestre dirige un petit buzzer sur une estrade ; deux personnages dansent](/img/software/explorer/buzzer-banniere.webp)

<ChoixEditeur />

<Vittascience>

**[Buzzer STeaMi] jouer … Hz pendant … ms**, dans **Actionneurs › Musique**, lance le son et passe aussitôt au bloc suivant : le son s'arrête seul à la fin de sa durée, pendant que le programme continue. Un nouveau son remplace celui en cours. Pour enchaîner des notes, placer un bloc **attendre** de la même durée après chacune :

![Programme en blocs : au démarrage, jouer 440 Hz pendant 200 ms avec le buzzer STeaMi, attendre 200 millisecondes, jouer 660 Hz pendant 200 ms, attendre 200 millisecondes, jouer 880 Hz pendant 300 ms, attendre 300 millisecondes, écrire fin dans la console](/img/software/blocs/io-buzzer.webp)

</Vittascience>

<MakeCode>

**jouer … Hz pendant … ms**, dans **Son**, lance le son et passe aussitôt au bloc suivant : le son s'arrête seul à la fin de sa durée, pendant que le programme continue. Un nouveau son remplace celui en cours. Pour enchaîner des notes, placer une pause de la même durée après chacune. Le programme de cette page, à coller dans l'onglet **JavaScript** de l'éditeur, puis à regarder dans l'onglet **Blocs** :

```js
music.tone(440, 200);
pause(200);
music.tone(660, 200);
pause(200);
music.tone(880, 300);
pause(300);
console.log('fin');
```

**jouer la note … pendant …**, lui, attend la fin de la note : aucune pause n'est nécessaire entre deux notes. Le même groupe a aussi des blocs pour jouer une mélodie ou un air entier.

</MakeCode>

<Vittascience>

Avec une durée de 0, le son continue jusqu'à **[Buzzer STeaMi] arrêter le son**, qui coupe aussi un son en cours. Le buzzer partage son timer avec les broches P7 et P11 : ne pas jouer de son pendant un signal PWM sur ces broches.

</Vittascience>

<MakeCode>

**jouer la note … sans fin** continue jusqu'à **arrêter le son**, qui coupe aussi un son en cours. Le buzzer partage son timer avec les broches P7 et P11 : ne pas jouer de son pendant un signal sur ces broches.

</MakeCode>

<Vittascience>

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

</Vittascience>

## Essayer

[![Trois notes en escalier : 440 Hz pendant 200 ms, 660 Hz pendant 200 ms, puis 880 Hz, la plus aiguë, pendant 300 ms](/img/diagrams/son-buzzer.svg)](pathname:///img/diagrams/son-buzzer.svg)

1. Lancer le programme : le buzzer joue trois notes, de plus en plus aiguës, puis la console écrit « fin ».
2. Écouter la dernière note : elle dure 300 ms, un peu plus que les deux autres.
3. Remplacer 880 par 440 : la dernière note a maintenant la même hauteur que la première.
4. Retirer la première attente : la deuxième note remplace aussitôt la première, qui ne s'entend plus.

**En faire un projet** : [La mélodie de Tetris](/docs/software/blocs/projets/musique/melodie-tetris), [Envoyer du Morse](/docs/software/blocs/projets/musique/envoyer-du-morse).
