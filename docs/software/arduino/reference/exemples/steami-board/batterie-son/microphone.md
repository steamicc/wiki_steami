---
title: 'Exemple Microphone : microphone'
sidebar_position: 2
sidebar_label: 'Microphone'
description: 'Exemple Microphone de la bibliothèque STeaMi pour Arduino : mesurer le niveau sonore estimé en dB SPL, le plus fort échantillon et la fréquence dominante.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Microphone : microphone

Exemple **Microphone** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire cinq fois par seconde le niveau sonore estimé par le microphone de la carte, avec le plus fort échantillon et la fréquence la plus forte du son.

## Ce qu'on observe

La console écrit `Microphone: IMP34DT05`, puis cinq lignes par seconde : le niveau sonore estimé, en dB SPL, le plus fort échantillon, et la fréquence la plus forte du son quand il dépasse 50 dB SPL. Par exemple, sur une V1c posée à côté d'un ordinateur allumé :

```text
Microphone: IMP34DT05
51.9 dB SPL, peak 234
50.4 dB SPL, peak 210, 103 Hz
```

[![Dans le calme, la console écrit par exemple 48.7 dB SPL, peak 182. Un son plus fort près de la carte : 68.1 dB SPL, peak 1023, 999 Hz.](/img/diagrams/exemple-microphone-arduino.svg)](pathname:///img/diagrams/exemple-microphone-arduino.svg)

Un son de 1 kHz joué par le haut-parleur de l'ordinateur donne alors des lignes comme `68.1 dB SPL, peak 1023, 999 Hz`. Les valeurs en dB SPL sont des **estimations** : sans étalonnage de la carte, elles ne remplacent pas un sonomètre (voir plus bas). Sous 50 dB SPL, la ligne s'arrête après le pic, sans fréquence. Près de ce seuil, la fréquence change d'une ligne à l'autre : elle suit le bruit de fond, comme ici le ronflement de l'ordinateur, autour de 100 Hz.

Si le microphone n'envoie aucun son, la console écrit `[STeaMi] SteamiMicrophone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`, puis `No microphone: no answer`, et plus rien ensuite.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Microphone/Microphone.ino

```

<EssayerExemple id="STEAMI_BOARD/Microphone" />

## Comment ça marche

`SteamiMicrophone` utilise le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases, et le même driver que les [exemples IMP34DT05](../../imp34dt05.md) ; le microphone n'est pas sur le bus I²C, mais relié à deux broches du STM32WB55. `begin()` démarre le microphone et vérifie qu'un flot de son arrive ; le microphone tourne ensuite en continu, et sa conversion occupe environ 17 % du processeur (voir [Le pilote en bref](../../imp34dt05.md#le-driver-en-bref) de la page IMP34DT05).

- `setWindow(200)`, appelé avant `begin()`, règle la **fenêtre** sur laquelle le niveau est mesuré : 100 ms par défaut, de 1 à 4000 ms. Une fenêtre de 200 ms donne un niveau stable, comme un sonomètre ; une fenêtre courte, de 10 ms, attraperait un claquement de mains.
- `levelReady()` indique qu'une nouvelle fenêtre est terminée depuis la dernière lecture du niveau. La boucle revient tout de suite tant qu'il n'y en a pas : elle écrit donc une ligne toutes les 200 ms.
- `read()` donne le niveau de la dernière fenêtre terminée, en dB SPL, et `peak()` le plus fort échantillon de la même fenêtre, en valeur absolue, de 0 à 32768. Le premier appel après `begin()` attend la fin de la première fenêtre ; les suivants n'attendent jamais.
- `frequency()` enregistre 512 nouveaux échantillons, soit 32 ms de son, et renvoie la fréquence la plus forte, en hertz. Elle renvoie `NAN` quand ce son reste sous 50 dB SPL ; un argument change ce seuil, par exemple `frequency(60)`. Ce son n'est pas celui de la fenêtre de `read()` : c'est le son qui suit.

`read()` part du niveau en dBFS du signal numérique et le convertit en dB SPL avec la sensibilité donnée par la fiche technique (−26 dBFS pour 94 dB SPL) et le volume du driver. Ce résultat n'est pas étalonné : la sensibilité varie d'un microphone à l'autre, et un sonomètre pondère les fréquences comme l'oreille, ce que la classe ne fait pas.

La carte peut garder un décalage d'étalonnage. L'exemple [`calibrate_microphone`](../../steami-config/calibrations.md#calibrate_microphone) des exemples STEAMI_CONFIG compare le niveau mesuré à celui d'un sonomètre de référence, puis enregistre la différence dans la zone de configuration du DAPLink, sous la clé `mi`. Au premier démarrage du microphone, `begin()` lit ce décalage et l'ajoute ensuite à chaque `read()`. Sans étalonnage enregistré, `read()` donne l'estimation seule.

`setOffset(dB)` ajoute une correction fixe à `read()`, par-dessus le décalage enregistré. Elle n'est gardée qu'en mémoire, jusqu'au redémarrage de la carte. `dbfs()` donne le niveau en dBFS, sans conversion ni décalage.

Quand `begin()` échoue, `levelReady()` renvoie toujours `false` : la boucle n'écrit rien. `read()` renverrait `NAN`, et `frequency()` aussi.

Le détail de la classe est dans [Microphone](../../../../explorer/son/microphone/index.md).

## En MicroPython

Le même exemple s'appelle [Microphone](../../../../../micropython/reference/exemples/steami-board/batterie-son/microphone.md) dans la couche `steami` de MicroPython : `Microphone` à la place de `SteamiMicrophone`. Il n'écrit pas la fréquence dominante, seulement le niveau et le plus fort échantillon, et le message `E10` cite `Microphone`.
