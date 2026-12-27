---
title: Détecter la voix
sidebar_position: 6
description: "La LED verte s'allume tant que quelqu'un parle."
---

<!-- cspell:ignore activites projets readinto memoryview dbfs -->

# Détecter la voix

![Une lampe s'allume quand un personnage parle ; à côté d'un autre qui lit en silence, elle reste éteinte](/img/software/explorer/microphone-voix-banniere.webp)

Ce programme allume la LED verte tant que quelqu'un parle près de la carte, et ne réagit ni aux coups ni au bruit de fond.

```python file=.external/micropython-steami-sample/examples/imp34dt05/voice-activity-detector/main.py

```

**Dossier** : <LienSample id="imp34dt05/voice-activity-detector" />.

## Essayer

[![Courbe du niveau sonore : un claquement, trop bref, laisse la LED éteinte ; une voix à plus de 10 dB au-dessus du bruit de fond l'allume, une courte pause ne l'éteint pas, et elle s'éteint 400 ms après la fin de la parole](/img/diagrams/son-voix.svg)](pathname:///img/diagrams/son-voix.svg)

1. Lancer le programme et faire silence : la console écrit `Parler près de la carte.`, puis, deux fois par seconde, une ligne d'état sous la forme `niveau … dBFS  fond … dBFS  passages par zéro …`. Ce sont le niveau des 20 dernières millisecondes, le bruit de fond suivi par le programme et le taux de passages par zéro.
2. Parler près de la carte : après un court délai, la LED s'allume en vert et la console écrit `Voix`.
3. Se taire : la LED reste allumée encore 400 ms, puis s'éteint. La console écrit `Silence (parole de … ms)`, avec la durée de la parole.
4. Taper une fois dans les mains, ou donner un coup sur la table : ce bruit est trop bref, la LED reste éteinte.
5. Cliquer sur **Arrêter** : la LED s'éteint.

## Comment ça marche

Le programme lit lui-même les échantillons du microphone (voir [Les échantillons](/docs/software/micropython/explorer/son/microphone/echantillons)). Il les range par **trames** de 320 échantillons, soit 20 ms de son, dans un tableau `array('h')`. `readinto(vue[remplis:], True)` remplit la fin de la trame et attend qu'elle soit pleine, 20 ms au plus : le `memoryview` permet d'écrire dans une partie du tableau sans le copier. L'anneau du pilote ne garde que 64 ms d'échantillons : le calcul fait sur une trame doit rester nettement plus court, sinon des échantillons se perdent (`overruns()` les compte).

Pour chaque trame, `compute_rms()` puis `rms_to_dbfs()` donnent son niveau, et `taux_passages_par_zero()` la part des échantillons consécutifs qui changent de signe. Une trame compte comme de la voix à deux conditions :

- **assez forte** : son niveau dépasse le bruit de fond d'au moins 10 dB (`MARGE_DB`), et vaut au moins −55 dBFS (`VOIX_MIN_DBFS`) ;
- **voisée** : le taux de passages par zéro ne dépasse pas 0,25 (`TAUX_PASSAGES_MAX`). Une sinusoïde de fréquence f donne un taux de 2 × f / 16 000 : 0,25 correspond à 2000 Hz. Les voyelles portent l'essentiel de leur énergie sous 1 kHz et changent peu de signe ; un souffle ou un froissement change de signe bien plus souvent.

La LED ne s'allume qu'après 4 trames de voix de suite (`TRAMES_ATTAQUE`), soit 80 ms : un claquement ou un coup, trop bref, ne compte pas. Elle reste allumée 400 ms après la dernière trame de voix (`MAINTIEN_MS`), pour passer les courtes pauses entre les mots. La durée écrite par `Silence (parole de … ms)` va du moment où la LED s'allume à la dernière trame de voix, sans ces 400 ms.

Le bruit de fond suit le niveau des trames, à trois vitesses : il descend vite quand la pièce devient plus calme (`FOND_BAISSE`), monte lentement quand elle devient plus bruyante, en 2 secondes environ (`FOND_MONTE`), et encore plus lentement pendant la voix, en 20 secondes environ (`FOND_MONTE_VOIX`). Un long discours n'est ainsi pas pris pour du bruit de fond, alors qu'un nouveau bruit continu, comme un ventilateur, finit par y entrer. Les lignes d'état servent à régler ces constantes pour la pièce : par exemple, relever `MARGE_DB` si la LED s'allume sans parole.
