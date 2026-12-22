---
title: Détecteur de proximité
sidebar_position: 2
description: 'Une jauge monte quand une carte balise se rapproche.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Détecteur de proximité

Ce programme estime si une carte est proche ou loin d'une autre, d'après la force du signal Bluetooth.

Deux cartes avec le même programme. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %.

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une carte en Arduino : elle envoie la même annonce.

La balise `Beacon_M1` sert aussi à d'autres programmes : [Chasse au trésor chaud-froid](/docs/software/micropython/projets/plusieurs/ble-hot-cold), par exemple.

**Ce qu'on observe** : l'écran affiche « CHOIX MODE » pendant le compte à rebours. Le programme ne lit le bouton qu'une fois par seconde, à la fin de chaque pas du compte : le tenir au moins une seconde. La balise affiche « BALISE » ; le scanner affiche « PROXIMITÉ » et une jauge qui monte quand les deux cartes se rapprochent.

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

**En Arduino** : [Détecteur de proximité](/docs/software/arduino/explorer/radio/programmes/proximite).
