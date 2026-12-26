---
title: Auto-test du buzzer
sidebar_position: 6
description: "La carte joue trois sons et vérifie qu'elle les entend."
---

<!-- cspell:ignore activites projets -->

# Auto-test du buzzer

![Un personnage souffle dans une trompette, la main à l'oreille pour s'entendre ; trois coches vertes sur un tableau](/img/software/explorer/microphone-auto-test-banniere.webp)

La carte écoute son propre buzzer. Le programme joue 2000, 3000 et 4000 Hz et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 1 % près de celle jouée. Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz. Quand la fréquence mesurée est un multiple de celle jouée, le programme dit quelle harmonique il a entendue.

**Matériel** : une carte, dans une pièce silencieuse pendant le test.

<Blocs sample="activites/buzzer-self-test" alt="Programme en blocs : trois fonctions, afficher_son qui efface l'écran, dessine le titre TEST BUZZER, la valeur de la fréquence jouée en Hz et le sous-titre Son joué, afficher_bilan qui dessine le titre TEST BUZZER, la valeur du verdict et le sous-titre du nombre de sons réussis sur 3 et RESET : refaire, et tester_son qui joue la fréquence jouee pendant 100 ms, fait trois mesures de la fréquence du son (0 quand le son est trop faible) dans une liste, lit le niveau, coupe le buzzer, prend la médiane des trois mesures, juge le résultat OK à 1 % près de la fréquence jouée, ÉCHEC (trop faible) à 0 ou ÉCHEC avec l'harmonique entendue, écrit dans la console la fréquence jouée, la fréquence entendue, le niveau et le verdict, attend 150 millisecondes et renvoie 1 quand le son réussit ; au démarrage, démarrer le microphone et, sans microphone, afficher TEST BUZZER et Pas de micro ; sinon régler la fenêtre à 50 millisecondes, attendre 200 millisecondes, écrire dans la console le niveau de fond, reussis reçoit la somme de tester_son pour 2000, 3000 et 4000, puis écrire le bilan dans la console et afficher_bilan avec OK quand les 3 sons sont reconnus, sinon ÉCHEC" />

## Essayer

[![Le buzzer joue 2000 Hz ; le microphone entend 2000 Hz ou presque : OK ; il entend 4000 Hz : ÉCHEC, harmonique x2 ; il entend moins de 50 dB SPL : ÉCHEC, trop faible](/img/diagrams/son-auto-test.svg)](pathname:///img/diagrams/son-auto-test.svg)

1. Faire silence, puis lancer le programme : la console écrit le niveau de fond de la pièce, en dB SPL, une estimation sans étalonnage.
2. Écouter les trois bips, de plus en plus aigus. L'écran montre la fréquence jouée, et la console écrit une ligne par son : la fréquence entendue, le niveau et le verdict.
3. Lire le bilan sur l'écran : OK ou ÉCHEC, avec le nombre de sons reconnus sur 3.
4. Appuyer sur RESET pour refaire le test, cette fois en faisant du bruit près de la carte : un bruit fort peut fausser une mesure et faire échouer un son.

**Différences avec MicroPython** : les trois sons sont testés par trois appels de fonction, et la médiane est la somme des trois mesures moins la plus petite et la plus grande, au lieu d'un tri. Une mesure trop faible compte pour 0 Hz : le résultat visible est le même qu'en MicroPython avec trois mesures réelles, et ne diffère que si une mesure est trop faible. Un niveau indisponible s'écrit 0 dans la console, et OK et ÉCHEC restent en blanc. **En MicroPython** : [Auto-test du buzzer](/docs/software/micropython/explorer/son/microphone/auto-test).
