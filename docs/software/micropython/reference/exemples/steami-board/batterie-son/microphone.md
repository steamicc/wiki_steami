---
title: 'Exemple microphone.py : microphone'
sidebar_position: 2
sidebar_label: 'Microphone'
description: 'Exemple microphone.py de la couche steami de MicroPython : mesurer le niveau sonore estimé en dB SPL et le plus fort échantillon.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple microphone.py : microphone

Exemple `microphone.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire cinq fois par seconde le niveau sonore estimé par le microphone de la carte, avec le plus fort échantillon de la mesure.

## Ce qu'on observe

La console écrit `Microphone: IMP34DT05`, puis cinq lignes par seconde : le niveau sonore estimé, en dB SPL, et entre parenthèses le plus fort échantillon, par exemple `51.9 dB SPL (peak 234)`. Les valeurs en dB SPL sont des **estimations** : sans étalonnage de la carte, elles ne remplacent pas un sonomètre (voir plus bas).

[![Dans le calme, la console écrit par exemple 51.9 dB SPL (peak 234). Un son plus fort près de la carte : 68.1 dB SPL (peak 1023).](/img/diagrams/exemple-microphone.svg)](pathname:///img/diagrams/exemple-microphone.svg)

Si le microphone n'envoie aucun son, la console écrit `[STeaMi] Microphone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`, puis `No microphone: no answer`, et plus rien ensuite.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/microphone.py

```

## Comment ça marche

`Microphone` utilise le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases ; il n'est pas sur le bus I²C, mais relié à deux broches du STM32WB55. `begin()` démarre le microphone et vérifie qu'un flot de son arrive ; le microphone tourne ensuite en continu.

- `set_window(200)` règle la **fenêtre** sur laquelle le niveau est mesuré : 100 ms par défaut, de 1 à 4000 ms. Une fenêtre de 200 ms donne un niveau stable, comme un sonomètre ; une fenêtre courte, de 10 ms, attraperait un claquement de mains.
- `level_ready()` indique qu'une nouvelle fenêtre est terminée depuis la dernière lecture du niveau. La boucle la teste toutes les 10 ms : elle écrit donc une ligne toutes les 200 ms.
- `read()` donne le niveau de la dernière fenêtre terminée, en dB SPL, et `peak()` le plus fort échantillon de la même fenêtre, en valeur absolue, de 0 à 32768.

`read()` part du niveau en dBFS du signal numérique et le convertit en dB SPL avec la sensibilité donnée par la fiche technique et le volume du driver. Au volume par défaut, la lecture va d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature ; une pièce calme, ordinateur allumé, lit plutôt 50 dB SPL environ (voir [Ce que vaut l'estimation](/docs/software/micropython/explorer/son/microphone/niveau#ce-que-vaut-lestimation)). Ce niveau n'est pas pondéré comme celui d'un sonomètre en dB(A) : un grondement grave lit plus fort. Une calibration `mi` enregistrée dans la zone de configuration est appliquée d'elle-même au démarrage du microphone (voir [Le décalage et la calibration](/docs/software/micropython/explorer/son/microphone/reglages#le-décalage-et-la-calibration)).

Comme le rappelle le commentaire de l'exemple, le microphone prend plusieurs milliers d'octets de mémoire vive : dans un programme qui utilise aussi l'écran, créer et démarrer `Screen` avant le microphone. La page [Microphone](../../../../explorer/son/microphone/index.md) décrit aussi la fréquence dominante, que l'exemple Arduino écrit et que cet exemple n'écrit pas.

## En Arduino

Le même exemple s'appelle [Microphone](../../../../../arduino/reference/exemples/steami-board/batterie-son/microphone.md) dans la bibliothèque Arduino : `SteamiMicrophone` à la place de `Microphone`. Il écrit en plus la fréquence la plus forte du son, quand il dépasse 50 dB SPL, et le message `E10` cite `SteamiMicrophone`.
