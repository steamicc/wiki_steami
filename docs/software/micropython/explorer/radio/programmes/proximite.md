---
title: Détecteur de proximité
sidebar_position: 2
description: 'Une jauge monte quand une carte balise se rapproche.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Détecteur de proximité

![Un personnage à antenne avance pas à pas vers un autre, dont le tableau montre des barres de plus en plus hautes](/img/software/explorer/radio-proximite-banniere.webp)

Ce programme estime si une carte est proche ou loin d'une autre, d'après la force du signal Bluetooth.

Deux cartes avec le même programme. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %.

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une carte en Arduino : elle envoie la même annonce.

La balise `Beacon_M1` sert aussi à d'autres programmes : [Chasse au trésor chaud-froid](/docs/software/micropython/projets/plusieurs/ble-hot-cold), par exemple.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 1s... en gris](/img/software/micropython/activites/ble-rssi-proximity-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 4s... en gris](/img/software/micropython/activites/ble-rssi-proximity-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-rssi-proximity/main.py

```

**Dossier** : <LienSample id="activites/ble-rssi-proximity" />.

## Essayer

[![Tout près de la balise, −30 dBm et une jauge rouge à 100 % ; entre les deux, −60 dBm et 50 % ; loin, −90 dBm et une jauge vide](/img/diagrams/radio-proximite.svg)](pathname:///img/diagrams/radio-proximite.svg)

1. Lancer le programme sur la première carte : l'écran affiche « CHOIX MODE » et le compte à rebours. Tenir le bouton UP au moins une seconde, car il n'est lu qu'une fois par seconde : la carte affiche « MODE BALISE », puis « BALISE ».
2. Lancer le même programme sur la deuxième carte sans toucher aux boutons : après 10 s, elle affiche « MODE SCANNER », puis « PROXIMITÉ » dès qu'elle entend la balise. Sans balise, elle reste sur « MODE SCANNER ».
3. Rapprocher les deux cartes : la jauge monte, et devient rouge au-dessus de 70 %. La console écrit chaque force de signal et sa moyenne.
4. Éloigner les cartes : la jauge descend.
5. Passer une main entre les deux cartes sans les bouger : le signal peut baisser, alors que la distance n'a pas changé.

**En Arduino** : [Détecteur de proximité](/docs/software/arduino/explorer/radio/programmes/proximite).
