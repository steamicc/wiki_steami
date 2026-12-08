---
title: Entrées et sorties
sidebar_position: 7
description: Boutons, LED, buzzer, pads et broches de la carte STeaMi avec les blocs.
---

import TOCInline from '@theme/TOCInline';

# Entrées et sorties en blocs

<TOCInline toc={toc} />

## Ce qui est sur la carte

| Élément                                         | Blocs                     |
| ----------------------------------------------- | ------------------------- |
| 7 boutons : A, B, Menu et les quatre directions | Entrées/Sorties › STeaMi  |
| LED rouge, verte et bleue                       | Affichage › STeaMi        |
| Buzzer                                          | Entrées/Sorties › STeaMi  |
| 4 pads : P24, P25, P28 et P29                   | Entrées/Sorties › STeaMi  |
| Broches du connecteur edge : P0 à P16           | Entrées/Sorties › Broches |

## Boutons

### Lire les sept boutons

Les blocs de boutons ont un menu qui choisit le bouton : A, B, Menu, et les quatre flèches Haut, Bas, Gauche et Droite.

### Les méthodes

| Bloc                                            | Ce qu'il donne                                                              |
| ----------------------------------------------- | --------------------------------------------------------------------------- |
| **bouton … appuyé ?**                           | vrai tant que le bouton est enfoncé                                         |
| **bouton … a été appuyé ?**                     | vrai si le bouton a été appuyé depuis la dernière question, même brièvement |
| **bouton … a été relâché ?**                    | vrai si le bouton a été relâché depuis la dernière question                 |
| **nombre d'appuis sur le bouton …**             | le nombre d'appuis depuis la dernière question                              |
| **attendre l'appui sur un bouton (délai … ms)** | arrête le programme jusqu'à un appui et donne le nom du bouton              |
| **si le bouton … appuyé alors**                 | exécute les blocs qu'il contient quand le bouton est appuyé                 |

### Attendre un appui

**attendre l'appui sur un bouton (délai … ms)** arrête le programme jusqu'au prochain appui sur l'un des sept boutons, et donne le nom de ce bouton : A, B, MENU, UP, DOWN, LEFT ou RIGHT. Les appuis faits avant ne comptent pas.

Le délai est facultatif. Laissé vide, le bloc attend sans fin. Rempli, il attend au plus ce nombre de millisecondes, puis donne **nul** (None en MicroPython) si aucun bouton n'a été appuyé. Ce programme écrit le nom de chaque bouton appuyé, et s'arrête sur MENU ou après 10 secondes sans appui :

<Blocs sample="io/attendre-un-appui" alt="Programme en blocs : au démarrage, écrire Appuyer sur un bouton (MENU pour finir) dans la console ; répéter indéfiniment, affecter à nom la valeur attendre l'appui sur un bouton (délai 10000 ms), si nom = nul alors écrire Aucun appui depuis 10 s : fin et quitter la boucle, écrire Bouton suivi du nom dans la console, si nom = MENU alors quitter la boucle" />

### Les appuis brefs entre deux appels

Un programme ne lit pas toujours les boutons au bon moment : il dessine, attend une mesure ou dort. **a été appuyé ?** retrouve quand même, à la question suivante, un appui bref fait entre-temps. **bouton … appuyé ?** le manquerait, puisqu'il ne dit que si le bouton est enfoncé au moment de la question.

### Compter les tapes

**nombre d'appuis sur le bouton …** compte chaque appui depuis la question précédente, même rapide : plusieurs tapes entre deux questions comptent toutes, là où **a été appuyé ?** n'en voit qu'une.

Ce programme change l'état de la LED verte à chaque appui sur A et écrit le nombre d'appuis :

<Blocs sample="io/compteur-de-tapes" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner le titre Appuyer sur A, actualiser l'écran ; répéter indéfiniment, si bouton A a été appuyé, inverser l'état de la LED verte et écrire le nombre d'appuis sur le bouton A dans la console, attendre 50 millisecondes" />

### Le D-PAD et les callbacks de l'expandeur

Les quatre flèches passent par l'expandeur de la carte, que la bibliothèque surveille elle-même. Les blocs les lisent comme A, B et Menu. Les callbacks, qui appellent une fonction à chaque changement, n'ont pas de bloc : voir [Le D-PAD et les callbacks de l'expandeur](../micropython/io#le-d-pad-et-les-callbacks-de-lexpandeur).

## LEDs

<Blocs sample="io/led" alt="Programme en blocs : répéter indéfiniment allumer la LED bleue, attendre 500 millisecondes, éteindre la LED bleue, attendre 500 millisecondes" />

Le bloc **éteindre la LED** a aussi le choix **toutes couleurs**.

### Avec les broches

La LED RGB et la LED bleue du Bluetooth se pilotent aussi par leurs broches du microcontrôleur, sans bloc : voir [Avec les broches](../micropython/io#avec-les-broches).

## Buzzer

**jouer un son de … Hz pendant … ms** lance le son et passe aussitôt au bloc suivant : le son s'arrête seul à la fin de sa durée, pendant que le programme continue. Un nouveau son remplace celui en cours. Pour enchaîner des notes, placer un bloc **attendre** de la même durée après chacune :

![Programme en blocs : au démarrage, jouer un son de 440 Hz pendant 200 ms, attendre 200 millisecondes, jouer un son de 660 Hz pendant 200 ms, attendre 200 millisecondes, jouer un son de 880 Hz pendant 300 ms, attendre 300 millisecondes, écrire fin dans la console](/img/software/blocs/io-buzzer.png)

**arrêter le buzzer** coupe un son en cours. Le buzzer partage son timer avec les broches P7 et P11 : ne pas jouer de son pendant un signal PWM sur ces broches.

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

## Pads de l'expandeur

Les pads P24, P25, P28 et P29 se règlent en entrée, avec ou sans tirage vers le haut, ou en sortie. Ce programme lit P24 en entrée avec tirage haut : il vaut 1, et 0 quand le pad est relié à la masse (GND).

<Blocs sample="io/pads" alt="Programme en blocs : au démarrage, configurer le contact P24 en entrée avec tirage haut ; répéter indéfiniment, écrire dans la console lire le contact P24, attendre 1 seconde" />

### Les pads avec le driver `mcp23009e`

Le pilote de l'expandeur pilote les mêmes pads comme des broches, sans bloc : voir [Les pads avec le driver `mcp23009e`](../micropython/io#les-pads-avec-le-driver-mcp23009e).

## Broches du connecteur edge

Les blocs de **Entrées/Sorties › Broches** lisent et écrivent les broches du connecteur, pour un montage branché sur la carte.

### Sortie numérique

**écrire l'état HAUT (1) sur la broche numérique …** met la broche à 3,3 V, l'état BAS (0) à 0 V.

### Entrée numérique

**état de la broche numérique …** vaut 1 ou 0 selon la tension sur la broche.

### Entrée analogique

**lire la broche analogique …** donne une valeur de 0 à 4095, et **convertir … sur 12 bits en tension** la change en volts :

<Blocs sample="io/entree-analogique" alt="Programme en blocs : répéter indéfiniment, écrire dans la console convertir lire la broche analogique P0 sur 12 bits en tension, attendre 1 seconde" />

Une broche qui n'est reliée à rien donne une valeur qui flotte, autour de 1 V sur la carte d'essai.

### Sortie PWM

Trois blocs produisent un signal carré sur les broches P7, P10 et P11 : de quoi faire varier la luminosité d'une LED ou piloter un servomoteur.

| Bloc                                                              | Ce qu'il fait                                                  |
| ----------------------------------------------------------------- | -------------------------------------------------------------- |
| **appliquer un signal carré de fréquence … (Hz) sur la broche …** | règle la fréquence du signal, avec un rapport cyclique de 50 % |
| **écrire le rapport cyclique … % sur la broche PWM …**            | règle la part du temps où la broche est à 1, de 0 à 100 %      |
| **arrêter le signal PWM de la broche …**                          | coupe le signal : la broche reste à 0                          |

Le signal part à 100 Hz. Une valeur hors de la plage 0 à 100 est ramenée à 0 ou 100 %.

Ce programme allume puis éteint peu à peu, 3 fois, une LED branchée sur P10 (en série avec une résistance de 220 ohms, vers GND), par pas de 6,25 %, puis l'éteint :

<Blocs sample="io/pwm" alt="Programme en blocs : au démarrage, répéter 3 fois : compter avec niveau de 0 à 16 par pas de 1, écrire le rapport cyclique niveau × 6.25 % sur la broche PWM P10 et attendre 30 millisecondes, puis compter avec niveau de 16 à 0 par pas de -1, mêmes blocs ; enfin arrêter le signal PWM de la broche P10" />

Le buzzer utilise le même timer que P7 et P11 : ne pas jouer de son pendant un signal sur ces broches. Le détail est dans [Sortie PWM](../micropython/io#sortie-pwm).

**Entrées/Sorties › Entrées externes** et **Actionneurs** lisent des modules Grove (bouton, potentiomètre, joystick) et commandent un servomoteur ou un relais branchés sur ces broches.

## Voir aussi

- La même page [en MicroPython](../micropython/io) et [en Arduino](../arduino/io).
- [Entrées et sorties en MicroPython](../micropython/io) : les boutons, la LED, le buzzer, les pads et les broches en détail.
