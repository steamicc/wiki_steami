---
title: Le niveau sonore
sidebar_position: 1
description: "Mesurer le bruit autour de la carte, en dB, et l'afficher."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import micropython from '@site/micropython.json';

<!-- cspell:ignore activites projets dbfs lécran -->

# Le niveau sonore

![Trois personnages : l'un chuchote, l'autre parle, le dernier crie dans un porte-voix](/img/software/explorer/microphone-niveau-banniere.webp)

Ce programme mesure le bruit autour de la carte. Deux fois par seconde, il affiche le niveau sonore sur l'écran, en décibels (dB), et l'écrit dans la console.

**Matériel** : la carte seule.

```python file=.external/micropython-steami-sample/examples/microphone/niveau/main.py

```

**Dossier** : <LienSample id="microphone/niveau" />.

## Essayer

[![Échelle de 30 à 100 dB : une pièce calme avec un ordinateur allumé se place environ entre 50 et 60, une voix près de la carte à 70 ou plus ; 30 est le bruit propre du microphone, et à 100 le microphone est dépassé](/img/diagrams/son-niveau.svg)](pathname:///img/diagrams/son-niveau.svg)

1. Poser la carte et faire silence : le nombre au centre de l'écran est le bruit de la pièce. La console écrit le même niveau, avec ses décimales.
2. Parler près de la carte : le nombre monte, par exemple à 70 dB ou plus.
3. Taper plusieurs fois dans les mains : le nombre fait un bond. Un claquement tombé entre deux lectures ne se voit pas, car la carte n'affiche que deux mesures par seconde.
4. Approcher la carte d'un ordinateur allumé, puis l'éloigner : comparer les deux nombres.

Dans une pièce calme, avec un ordinateur qui tourne à côté, l'écran montre :

![Écran rond de 240 pixels d'une V1c : Son en titre, 62 dB au centre](/img/software/blocs/microphone-niveau-v1c.webp)

## Comment ça marche

Le programme lit le niveau avec `read()`, l'arrondit pour l'écran et l'écrit sans l'arrondir dans la console, puis attend 500 ms.

Si le microphone n'envoie aucun son, l'écran affiche « Pas de son », et la bibliothèque écrit une fois `[STeaMi] Microphone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)`. Les lectures renvoient ensuite `nan`, et `begin()` renvoie `False`.

## Avec une jauge {#afficher-le-niveau-sur-lécran}

Ce programme dessine un sonomètre sur l'écran : une jauge ronde, avec le niveau en grands chiffres au centre. Ses textes sont en anglais.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/sound_level_demo.py

```

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Sound level en titre, une jauge en arc de 30 à 100, 62.5 dB au centre, IMP34DT05 en bas](/img/software/micropython/jumelles/microphone-sound-level-demo-v1c.webp)

</Release>
</ReleaseTabs>

L'exemple lit le niveau sur une fenêtre de 200 ms et rafraîchit l'écran cinq fois par seconde : une jauge ronde de 30 à 100 dB SPL, la plage de lecture au volume par défaut, le titre `Sound level`, le niveau en grands chiffres avec une décimale et l'unité `dB`, puis le nom de la puce du microphone en dessous. La jauge devient rouge au-dessus de 85 dB. Le niveau est une estimation sans étalonnage : une pièce calme donne environ 30 à 50 dB, une voix près de la carte 70 dB ou plus. Quand le microphone ne donne aucun son, `read()` renvoie `nan` : la jauge reste vide et l'écran affiche `--`. À l'arrêt du programme (Ctrl+C), l'écran est effacé. L'écran est créé et démarré **avant** le microphone : voir [La mémoire et l'arrêt](/docs/software/micropython/explorer/son/microphone#la-mémoire-et-larrêt). Les fonctions de dessin sont décrites sur la page [Écran](/docs/software/micropython/explorer/ecran).

## Ce que vaut l'estimation

La classe calcule le niveau en dB SPL à partir du niveau en dBFS, avec la sensibilité de la fiche technique (−26 dBFS pour 94 dB SPL) et le [volume](/docs/software/micropython/explorer/son/microphone/reglages#le-volume) `v` :

```text
dB SPL = dBFS − 20 × log10(2 × v) + 120 + décalage
```

Au volume par défaut, 5, cela donne `dBFS + 100`. La lecture va alors d'environ 30 dB SPL, le bruit propre du microphone, à 100 dB SPL, où le signal numérique sature.

C'est une **estimation**, pas une mesure de sonomètre :

- la sensibilité varie d'un microphone à l'autre : sans [calibration](/docs/software/micropython/explorer/son/microphone/reglages#le-décalage-et-la-calibration), la valeur absolue peut s'écarter de celle d'un sonomètre ;
- le niveau n'est **pas pondéré** (pondération Z) : un sonomètre réglé en dB(A) atténue les sons graves comme l'oreille, la classe ne le fait pas. Un grondement grave, comme celui d'une ventilation, lit donc plus fort que sur le sonomètre.

Mesuré sur une V1c, sans étalonnage : une pièce calme, ordinateur allumé, lit entre 50 et 53 dB SPL, soit −50 à −47 dBFS au volume par défaut. Le niveau d'une pièce « calme » dépend de ce qui y fonctionne, ici un ordinateur. Toujours sur cette V1c, au-dessus du bruit de fond, les variations du niveau ont suivi celles du microphone d'une webcam à 1 dB près environ. Ces chiffres montrent l'ordre de grandeur et la cohérence des lectures, pas leur exactitude.

Pour corriger l'écart avec un sonomètre, voir [Calibrer le microphone](/docs/software/micropython/parcours/calibrer/microphone).

## Les fonctions de lecture

Comme les autres classes (voir [Avant de commencer](/docs/software/micropython/reference/capteurs#avant-de-commencer)), créer l'objet ne touche pas à la carte. `begin()`, ou la première lecture, démarre le microphone en 46 ms environ ; il tourne ensuite en continu, jusqu'à `end()`. Tous les objets `Microphone` d'un programme lisent le même flot, celui du pilote partagé (voir [Avec le pilote IMP34DT05](/docs/software/micropython/explorer/son/microphone/pilote)). Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/README.md#microphone`}>README de la couche <code>steami</code></a> décrit toute l'API de `Microphone`, en anglais.

Le microphone mesure le niveau sur une **fenêtre** de temps, 100 ms par défaut (voir [La fenêtre](/docs/software/micropython/explorer/son/microphone/reglages#la-fenêtre)). Chaque lecture donne la dernière fenêtre terminée :

- `read()` renvoie le niveau estimé en dB SPL, un nombre à virgule, décalage compris (voir [Le décalage et la calibration](/docs/software/micropython/explorer/son/microphone/reglages#le-décalage-et-la-calibration)) ;
- `dbfs()` renvoie le niveau du signal numérique en dBFS : 0 dBFS correspond au son le plus fort que le microphone peut coder, et la valeur ne descend pas sous −120 ;
- `peak()` renvoie le plus fort échantillon de la fenêtre, en valeur absolue, de 0 à 32 768 ;
- `is_loud()` renvoie `True` quand `read()` dépasse 70 dB SPL ; `is_loud(80)` change ce seuil.

`level_ready()` renvoie `True` quand une fenêtre s'est terminée depuis la dernière lecture du niveau, faite par n'importe quel objet `Microphone`. Elle ne remet pas cet indicateur à zéro : `read()`, `dbfs()`, `peak()` et `is_loud()` le font. Une boucle plus rapide que la fenêtre qui lit sans attendre `level_ready()` obtient deux fois la même fenêtre.

La première lecture après le démarrage attend la fin de la première fenêtre, au plus la durée de la fenêtre plus 20 ms ; les suivantes n'attendent jamais. Sans microphone, ou faute de mémoire (voir [La mémoire et l'arrêt](/docs/software/micropython/explorer/son/microphone#la-mémoire-et-larrêt)), `read()` et `dbfs()` renvoient `nan`, `peak()` renvoie 0 et `level_ready()` renvoie `False`.

Le programme [`microphone.py`](/docs/software/micropython/reference/exemples/steami-board/batterie-son/microphone) de la bibliothèque montre `level_ready()` et `peak()`.

**En faire un projet** : [Sonomètre](/docs/software/micropython/projets/instruments/sound-meter).
