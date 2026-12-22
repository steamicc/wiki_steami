---
title: Avec le pilote IMP34DT05
sidebar_position: 7
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import exemplesArduino from '@site/exemples-arduino.json';

<!-- cspell:ignore activites projets Dbfs dbfs -->

# Avec le pilote IMP34DT05

Ce croquis lit le microphone directement, sans passer par la classe `SteamiMicrophone`, et affiche le niveau sonore sur l'écran.

Composant IMP34DT05, présent sur toutes les releases. Driver : bibliothèque STeaMi, classe `SteamiIMP34DT05`.

```cpp file=.external/arduino-steami-sample/examples/microphone/driver-imp34dt05/driver-imp34dt05.ino

```

<EssayerExemple id="microphone/driver-imp34dt05" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Son en titre, une jauge en arc de 30 à 100, 56.3 dB SPL au centre](/img/software/arduino/jumelles/microphone-driver-imp34dt05-v1c.webp)

</Release>
</ReleaseTabs>

Ce programme fait le même sonomètre que celui de la page [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau), mais crée son propre driver, sans `Steami.wire()`. Si aucun son n'arrive, il écrit `IMP34DT05 non détecté` et s'arrête, sans message de la bibliothèque. Sinon, il règle la fenêtre à 200 ms avec `setLevelWindowMs(200)`, et lit le niveau estimé de chaque fenêtre terminée avec `levelDbSpl()`, quand `levelReady()` le permet. Ce niveau ne tient pas compte de la calibration `mi` enregistrée dans la carte.

Le driver garde ses propres noms : `setLevelWindowMs()` pour la fenêtre, `levelDbSpl()` pour le niveau en dB SPL, `levelDbfs()` pour le niveau en dBFS, `level()` pour la valeur efficace (`rms`), le plus fort échantillon (`peak`), le niveau en dBFS (`dbfs`) et le niveau en dB SPL (`dbSpl`) d'un coup, `dominantFrequencyHz()` pour la fréquence. Avant la fin de la première fenêtre, `rms`, `dbfs` et `dbSpl` valent `NAN`, et `peak` vaut 0. Son `read(tampon, nombre)` ne bloque pas : il copie les échantillons en attente, au plus 1024. `available()` donne le nombre d'échantillons en attente, et `overruns()` celui des échantillons perdus parce que l'anneau était plein. Le <a href={`https://github.com/steamicc/arduino-steami-lib/blob/${exemplesArduino.version}/lib/im34dt05/README.md`}>README du driver</a> décrit toute son API.

La carte n'a qu'un microphone, et le driver occupe SAI1 et le DMA : utiliser soit un driver créé dans le programme, soit la classe `SteamiMicrophone`, pas les deux. Un driver créé dans le programme, comme dans l'exemple ci-dessus, ne reçoit pas la calibration `mi`. Pour aller plus loin dans un programme qui utilise la classe, prendre plutôt le **driver partagé** :

```cpp file=.external/arduino-steami-sample/examples/microphone/driver-partage/driver-partage.ino

```

<EssayerExemple id="microphone/driver-partage" source="sample" />

Le programme appelle `steamiImp34dt05()` dans `setup()`. Si cette fonction renvoie `nullptr`, il écrit un message et ne fait plus rien. Sinon, `loop()` vide l'anneau avec `read()` toutes les 10 ms environ et écrit chaque seconde une ligne : les échantillons en attente (`available()`), ceux perdus depuis le démarrage du microphone (`overruns()`) et ceux lus pendant la seconde. À 16 000 échantillons par seconde, une seconde en compte environ 16 000, et un bloc du DMA, qui arrive toutes les millisecondes, en apporte 16. Sur une carte V1c, le croquis a lu de 16 016 à 16 096 échantillons par seconde, `available()` est resté à 0 et aucun échantillon ne s'est perdu pendant `loop()`, qui lit l'anneau bien plus souvent que toutes les 64 ms. `steamiImp34dt05()` lit la calibration avant de démarrer le flot : aucun échantillon ne devrait plus se perdre avant la première lecture (à confirmer sur la carte). Pour voir `overruns()` augmenter, ajouter un `delay(100)` dans `loop()` : l'anneau de 1024 échantillons se remplit en 64 ms, avant la lecture suivante.

`steamiImp34dt05()` démarre le microphone et lui applique la calibration enregistrée ; elle renvoie `nullptr` si le microphone n'envoie aucun son. La calibration y est rangée comme décalage du niveau (`setLevelOffset()`) : changer ce décalage change aussi le niveau de tous les objets `SteamiMicrophone`.

Dans l'Arduino IDE, les exemples du driver sont rangés dans **STeaMi → IM34DT05**, sans le P, pour des raisons historiques : un indicateur de niveau sonore (**SoundLevel**), un détecteur de claquements de mains qui allume ou éteint la LED (**ClapDetector**) et un accordeur (**FrequencyMeter**). Deux pages présentent d'autres croquis qui utilisent ce driver : [Détecter la voix](/docs/software/arduino/explorer/son/microphone/voix) et [Enregistrer le niveau sonore](/docs/software/arduino/explorer/son/microphone/journal).

Exemples à essayer sur la carte : [Exemples IMP34DT05](/docs/software/arduino/reference/exemples/imp34dt05), qui expliquent aussi la conversion du son et son coût pour le processeur.
