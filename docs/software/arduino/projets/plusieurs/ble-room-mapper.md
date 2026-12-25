---
title: Relevé du RSSI dans une salle
sidebar_position: 7
description: 'Dresser la carte du signal radio, point par point.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Relevé du RSSI dans une salle

Dresser la carte du signal radio d'une salle : où passe-t-il bien, où passe-t-il mal ?

**Matériel** : trois ou quatre cartes, avec la [pile radio](/docs/software/preparer/pile-radio) et le même programme sur chacune. Une carte mesure, le **scanner** ; les autres émettent, les **balises**.

## Mesurer

[![Trois balises dans une salle. Le scanner se déplace et enregistre un point à chaque endroit. Chaque point donne une ligne par balise dans un fichier](/img/diagrams/projet-releve-signal.svg)](pathname:///img/diagrams/projet-releve-signal.svg)

1. Sur chaque carte balise, choisir **BALISE** avec le **haut** ou le **bas** de la croix, valider avec la **droite**, puis choisir un nom différent : `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`. Poser les balises dans la salle.
2. Sur la dernière carte, choisir **SCANNER**. Si elle propose d'effacer un ancien relevé, **CONSERVER** permet de revenir au menu pour le copier d'abord.
3. Se placer quelque part, attendre que les valeurs se calment, puis appuyer sur la **droite** : le point est enregistré. Noter l'endroit et le numéro du point sur un plan de la salle.
4. Changer de place et recommencer.
5. Appuyer sur la **gauche** pour finir. Débrancher la carte, la rebrancher, puis ouvrir `RSSI_MAP.CSV` sur le disque **STeaMi**.

:::caution[Un nouveau relevé efface l'ancien]
Copier `RSSI_MAP.CSV` sur l'ordinateur avant de recommencer.
:::

## À l'écran

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/micropython/projets/ble-room-mapper-video.webm" poster="/img/software/micropython/projets/ble-room-mapper-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte se déplace dans la salle et note quatre points avec la droite de la croix ; à la fin, l'écran affiche ENREGISTRÉ et 4 points"></video>

</Release>
</ReleaseTabs>

Au départ, le choix du rôle. Ensuite, le scanner affiche une ligne par balise, par exemple `M1: -67 dBm`, et le numéro du point. `---` veut dire que la balise n'est plus entendue depuis 3 secondes.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/activites/ble-room-mapper/ble-room-mapper.ino

```

<EssayerExemple
  id="activites/ble-room-mapper"
  source="sample"
  confirmation="En mode SCANNER, renomme le fichier du disque USB de la carte en RSSI_MAP.CSV, efface son contenu dans la mémoire flash externe (après confirmation quand elle contient déjà un fichier) et y écrit une ligne d'en-tête, puis y ajoute une ligne par balise à chaque point enregistré. Le mode BALISE n'écrit rien."
/>

## Comprendre le croquis

- **Que veut dire −67 dBm ?** C'est la force du signal reçu, appelée **RSSI**. Elle est négative : plus elle est proche de 0, plus le signal est fort. −50 est donc plus fort que −80.
- **Que contient le fichier ?** Une ligne par balise et par point : le numéro du point, le nom de la balise, la force du signal. Un tableur l'ouvre directement. Une balise qui n'est pas entendue n'a pas de ligne.
- **Pourquoi débrancher la carte ?** L'ordinateur garde en mémoire l'ancien contenu du disque. Il ne le relit qu'au branchement. Voir [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb).

**En MicroPython** : [Relevé du RSSI dans une salle](/docs/software/micropython/projets/plusieurs/ble-room-mapper).

**Pour comprendre** : [Détecteur de proximité](/docs/software/arduino/explorer/radio/programmes/proximite).
