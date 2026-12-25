---
title: Réseau de cartes qui partagent leur distance
sidebar_position: 6
description: 'Chaque carte annonce sa mesure et affiche celles des autres.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Réseau de cartes qui partagent leur distance

Lire sur une carte la distance mesurée par les autres, sans aucun fil.

**Matériel** : au moins deux cartes, avec la [pile radio](/docs/software/preparer/pile-radio) et le même programme sur chacune.

## Essayer

[![Trois cartes. Chacune mesure sa propre distance, l'annonce par radio, et affiche aussi celles des deux autres](/img/diagrams/projet-reseau-distances.svg)](pathname:///img/diagrams/projet-reseau-distances.svg)

1. Démarrer les cartes à quelques mètres les unes des autres.
2. Passer la main au-dessus d'une carte : sa distance change sur son écran.
3. Regarder l'écran des autres : la même distance arrive peu après.

## À l'écran

<ReleaseTabs>
<Release releases="v1c">

<video src="/img/software/micropython/projets/ble-steami-adv-video.webm" poster="/img/software/micropython/projets/ble-steami-adv-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois cartes affichent leur distance et celles des deux autres ; une main approche d'une carte et sa nouvelle distance arrive peu après sur les autres"></video>

</Release>
</ReleaseTabs>

Le nom de la carte en haut, `STeaMi-` et quatre caractères. En dessous, `Moi :` suivi de sa distance en millimètres, puis celles des autres cartes, quatre au plus.

## Le croquis

Le même projet existe en deux croquis. Leurs cartes se comprennent entre elles.

**Version simplifiée**, à lire en premier. La classe `SteamiRadio` s'occupe de la radio.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv-radio/ble-steami-adv-radio.ino

```

<EssayerExemple id="activites/ble-steami-adv-radio" source="sample" />

**Version complète**, écrite avec la bibliothèque STM32duinoBLE. Elle montre comment l'annonce est fabriquée.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv/ble-steami-adv.ino

```

<EssayerExemple id="activites/ble-steami-adv" source="sample" />

## Comprendre le croquis

- **Les cartes se connectent-elles entre elles ?** Non. Chacune envoie de petites **annonces** Bluetooth que toutes les autres peuvent entendre, comme une personne qui parle à voix haute dans une pièce.
- **Que contient une annonce ?** Le nom de la carte et sa distance en millimètres, sur 2 octets. La valeur −1 veut dire que le capteur ne voit rien.
- **Pourquoi un peu de retard ?** La radio ne peut pas parler et écouter en même temps : elle alterne.
- **Pourquoi une durée d'écoute tirée au hasard ?** Deux cartes démarrées ensemble parleraient et écouteraient toujours au même moment, et ne s'entendraient jamais.
- **Et avec d'autres programmes ?** Le mode ÉMETTRE du projet [Le tour de la carte en un programme](/docs/software/arduino/projets/objets/demo) envoie les mêmes annonces.

**En MicroPython** : [Réseau de cartes qui partagent leur distance](/docs/software/micropython/projets/plusieurs/ble-steami-adv).

**Pour comprendre** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer) et [Annonces et proximité](/docs/software/arduino/explorer/radio/annonces-radio).
