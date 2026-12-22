---
title: Une balise
sidebar_position: 1
description: 'Annoncer sa température à tous les appareils voisins.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Une balise

Une balise Bluetooth envoie de courtes annonces, sans se connecter : tout appareil à portée peut les lire. Ce programme fait de la carte une balise qui annonce sa température.

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BALISE BLE », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : BALISE BLE en haut, la température 25.1 en grands chiffres avec C en dessous, puis le nom STeaMi-2C72 de la carte et En annonce en gris](/img/software/micropython/activites/ble-beacon-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 21.2 en grands chiffres avec C en dessous, puis le nom STeaMi-37DE de la carte et Annonce en cours en gris](/img/software/micropython/activites/ble-beacon-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-beacon/main.py

```

**Dossier** : <LienSample id="activites/ble-beacon" />.

**En Arduino** : [Une balise](/docs/software/arduino/explorer/radio/programmes/balise).
