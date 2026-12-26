---
title: Avec le pilote IMP34DT05
sidebar_position: 9
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import exemplesArduino from '@site/exemples-arduino.json';

<!-- cspell:ignore activites projets Dbfs dbfs -->

# Avec le pilote IMP34DT05

Ce croquis lit le microphone directement, sans passer par la classe `SteamiMicrophone`, et affiche le niveau sonore sur l'écran.

Composant IMP34DT05, présent sur toutes les releases. Pilote : bibliothèque STeaMi, classe `SteamiIMP34DT05`.

```cpp file=.external/arduino-steami-sample/examples/microphone/driver-imp34dt05/driver-imp34dt05.ino

```

<EssayerExemple id="microphone/driver-imp34dt05" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 56.3 dB SPL au centre](/img/software/arduino/jumelles/microphone-driver-imp34dt05-v1c.webp)

</Release>
</ReleaseTabs>

## Essayer

[![Le pilote garde au plus 1024 échantillons, soit 64 ms. Avec une lecture toutes les 10 ms, aucun n'est perdu ; avec une lecture toutes les 100 ms, environ 576 sont perdus à chaque tour](/img/diagrams/son-pilote.svg)](pathname:///img/diagrams/son-pilote.svg)

1. Lancer le croquis : l'écran montre la jauge, et le moniteur série écrit le niveau cinq fois par seconde, par exemple `Niveau : 56.3 dB SPL`. Parler près de la carte : il monte.
2. Lancer ensuite le croquis du pilote partagé, plus bas dans la page : il lit toutes les 10 ms environ. Chaque seconde, le moniteur série écrit environ 16 000 échantillons lus, et le nombre des perdus n'augmente pas.
3. Dans ce croquis, remplacer `delay(10)` par `delay(100)` et téléverser de nouveau : la mémoire du pilote est pleine avant chaque lecture. Le nombre des échantillons lus baisse, et celui des perdus augmente à chaque ligne.

## Comment ça marche

Ce programme fait le même sonomètre que celui de la page [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau), mais crée son propre pilote, sans `Steami.wire()`. Si aucun son n'arrive, il écrit `IMP34DT05 non détecté` et s'arrête, sans message de la bibliothèque. Sinon, il règle la fenêtre à 200 ms avec `setLevelWindowMs(200)`, et lit le niveau estimé de chaque fenêtre terminée avec `levelDbSpl()`, quand `levelReady()` le permet. Ce niveau ne tient pas compte de la calibration `mi` enregistrée dans la carte.

Le pilote garde ses propres noms : `setLevelWindowMs()` pour la fenêtre, `levelDbSpl()` pour le niveau en dB SPL, `levelDbfs()` pour le niveau en dBFS, `level()` pour la valeur efficace (`rms`), le plus fort échantillon (`peak`), le niveau en dBFS (`dbfs`) et le niveau en dB SPL (`dbSpl`) d'un coup, `dominantFrequencyHz()` pour la fréquence. Avant la fin de la première fenêtre, `rms`, `dbfs` et `dbSpl` valent `NAN`, et `peak` vaut 0. Son `read(tampon, nombre)` ne bloque pas : il copie les échantillons en attente, au plus 1024. `available()` donne le nombre d'échantillons en attente, et `overruns()` celui des échantillons perdus parce que l'anneau était plein. Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md`}>README du pilote</a> décrit toute son API.

La carte n'a qu'un microphone, et le pilote occupe SAI1 et le DMA : utiliser soit un pilote créé dans le programme, soit la classe `SteamiMicrophone`, pas les deux. Un pilote créé dans le programme, comme dans l'exemple ci-dessus, ne reçoit pas la calibration `mi`. Pour aller plus loin dans un programme qui utilise la classe, prendre plutôt le **pilote partagé** :

```cpp file=.external/arduino-steami-sample/examples/microphone/driver-partage/driver-partage.ino

```

<EssayerExemple id="microphone/driver-partage" source="sample" />

Le programme appelle `steamiImp34dt05()` dans `setup()`. Si cette fonction renvoie `nullptr`, il écrit un message et ne fait plus rien. Sinon, `loop()` vide l'anneau avec `read()` toutes les 10 ms environ et écrit chaque seconde une ligne : les échantillons en attente (`available()`), ceux perdus depuis le démarrage du microphone (`overruns()`) et ceux lus pendant la seconde. À 16 000 échantillons par seconde, une seconde en compte environ 16 000, et un bloc du DMA, qui arrive toutes les millisecondes, en apporte 16. Sur une carte V1c, le croquis a lu de 16 016 à 16 096 échantillons par seconde, `available()` est resté à 0 et aucun échantillon ne s'est perdu pendant `loop()`, qui lit l'anneau bien plus souvent que toutes les 64 ms. `steamiImp34dt05()` lit la calibration avant de démarrer le flot : aucun échantillon ne devrait plus se perdre avant la première lecture (à confirmer sur la carte).

`steamiImp34dt05()` démarre le microphone et lui applique la calibration enregistrée ; elle renvoie `nullptr` si le microphone n'envoie aucun son. La calibration y est rangée comme décalage du niveau (`setLevelOffset()`) : changer ce décalage change aussi le niveau de tous les objets `SteamiMicrophone`.

Dans l'Arduino IDE, les exemples du pilote sont rangés dans **STeaMi → IM34DT05**, sans le P, pour des raisons historiques : un indicateur de niveau sonore (**SoundLevel**), un détecteur de claquements de mains qui allume ou éteint la LED (**ClapDetector**) et un accordeur (**FrequencyMeter**). Deux pages présentent d'autres croquis qui utilisent ce pilote : [Détecter la voix](/docs/software/arduino/explorer/son/microphone/voix) et [Enregistrer le niveau sonore](/docs/software/arduino/explorer/son/microphone/journal).

Exemples à essayer sur la carte : [Exemples IMP34DT05](/docs/software/arduino/reference/exemples/imp34dt05), qui expliquent aussi la conversion du son et son coût pour le processeur.
