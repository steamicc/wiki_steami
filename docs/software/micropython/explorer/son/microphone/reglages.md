---
title: Régler le microphone
sidebar_position: 3
description: 'Régler la fenêtre de mesure, le volume et le décalage du microphone.'
---

<!-- cspell:ignore dbfs -->

# Régler le microphone

![Un personnage chante devant un microphone ; un autre, casque sur la tête, règle une table de mixage](/img/software/explorer/microphone-reglages-banniere.webp)

Trois réglages changent la mesure du [niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau) : la durée de la fenêtre, le volume et le décalage. Sans réglage, le microphone marche déjà : la fenêtre dure 100 ms et le volume vaut 5.

## Essayer

[![Le même bruit mesuré de deux façons : avec une fenêtre de 20 ms, deux claquements de mains font deux pics ; avec une fenêtre de 800 ms, ils se fondent dans la moyenne](/img/diagrams/son-reglages.svg)](pathname:///img/diagrams/son-reglages.svg)

Partir du programme de la page [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau), qui écrit le niveau deux fois par seconde. Après `steami_microphone = Microphone()`, ajouter une seule de ces lignes à la fois, puis relancer :

1. `steami_microphone.set_window(20)`, une fenêtre courte : taper plusieurs fois dans les mains. Le niveau saute d'une ligne à l'autre, et certains claquements manquent : ils tombent entre deux lectures.
2. `steami_microphone.set_window(4000)`, une fenêtre longue : le niveau ne change que toutes les 4 secondes. Un claquement le fait monter bien moins haut.
3. `steami_microphone.set_offset(10)` : tous les niveaux affichés montent de 10 dB, sans que le bruit change.
4. `steami_microphone.set_volume(0)` : le microphone est muet. L'écran affiche « Pas de son » et la console écrit `nan`.

## La fenêtre

`set_window(ms)` règle la durée de la fenêtre, de 1 à 4000 ms : une valeur hors de ces bornes est ramenée à la plus proche. `window()` la renvoie. Une longue fenêtre donne un niveau stable ; une courte fenêtre suit les bruits brefs :

- 200 ms pour un sonomètre affiché à l'écran ;
- 10 à 20 ms pour attraper un claquement de mains.

La fenêtre vaut pour le microphone, donc pour tous les objets `Microphone` du programme. La prendre au moins aussi longue que le tour de la boucle : une lecture ne donne que la dernière fenêtre terminée, et celles d'entre deux sont perdues.

Exemple avec une fenêtre de 20 ms : [Compter des claquements](/docs/software/micropython/explorer/son/microphone/claquements).

## Le volume

`set_volume(v)` règle le gain numérique du filtre, égal à `2 × v`, avec `v` de 0 à 6 ; le volume par défaut est 5. Elle renvoie `False` pour une valeur hors de ces bornes, sans rien changer. `volume()` renvoie le volume en cours. Le volume vaut pour le microphone, donc pour tous les objets `Microphone`, et s'applique aussi aux échantillons de [`readinto()`](/docs/software/micropython/explorer/son/microphone/echantillons).

La formule du niveau tient compte du volume : changer le volume ne change pas, en principe, le niveau estimé, mais déplace la saturation. Dans un lieu très bruyant, par exemple avec un buzzer tout près de la carte, `set_volume(1)` repousse la saturation vers 114 dB SPL, au lieu de 100. Au volume 0, le microphone est muet : `read()` et `frequency()` renvoient `nan`.

## Le décalage et la calibration

Une **calibration** enregistrée dans la zone de configuration du DAPLink, sous la clé `mi`, corrige l'estimation d'après un sonomètre. Elle est appliquée d'elle-même au premier usage du microphone, comme les autres calibrations (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)), et vaut pour tous les objets `Microphone`. L'outil `calibrate_microphone.py` la mesure et l'enregistre : voir [Calibrer le microphone](/docs/software/micropython/parcours/calibrer/microphone) et l'exemple [`calibrate_microphone.py`](/docs/software/micropython/reference/exemples/steami-config/calibrations#calibrate_microphone).

`set_offset(-3)` ajoute en plus un décalage, en dB, à chaque `read()` de cet objet, par-dessus la calibration enregistrée ; `offset()` le renvoie. Ce décalage reste en mémoire vive : rien n'est enregistré, et il se perd au redémarrage du programme. `dbfs()` et `peak()` ne tiennent compte d'aucun décalage.

La démarche complète, à faire avec un sonomètre, est dans [Calibrer le microphone](/docs/software/micropython/parcours/calibrer/microphone).
