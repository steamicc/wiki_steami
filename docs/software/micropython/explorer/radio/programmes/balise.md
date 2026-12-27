---
title: Une balise
sidebar_position: 1
description: 'Annoncer sa température à tous les appareils voisins.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Une balise

![Un phare porte un thermomètre et envoie des ondes ; un personnage dans une barque et un autre sur un ponton les reçoivent](/img/software/explorer/radio-balise-banniere.webp)

Une balise Bluetooth envoie de courtes annonces, sans se connecter : tout appareil à portée peut les lire. Ce programme fait de la carte une balise qui annonce sa température.

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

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

## Essayer

[![21,37 °C devient 2137, soit 0x0859, puis les octets 59 et 08 dans l'annonce : le téléphone lit le nom de la carte et 0x5908, sans connexion](/img/diagrams/radio-balise.svg)](pathname:///img/diagrams/radio-balise.svg)

1. Lancer le programme : l'écran affiche « BALISE BLE », la température et le nom de la carte, que la console écrit aussi.
2. Ouvrir l'application sur le téléphone et chercher ce nom. Il n'y a pas besoin de se connecter.
3. Lire les données fabricant : `0xFFFF`, puis la température × 100. Une carte à 21,37 °C donne `0x5908`.
4. Poser un doigt sur le capteur de température : la valeur à l'écran et les données fabricant changent.

**En Arduino** : [Une balise](/docs/software/arduino/explorer/radio/programmes/balise).
