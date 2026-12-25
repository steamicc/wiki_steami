---
title: Réseau de cartes qui partagent leur distance
sidebar_position: 6
description: 'Chaque carte annonce sa mesure et affiche celles des autres.'
---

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
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-2C72 en haut et, en dessous, Moi : 122](/img/software/micropython/activites/ble-steami-adv-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/ble-steami-adv-video.webm" poster="/img/software/micropython/projets/ble-steami-adv-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois cartes affichent leur distance et celles des deux autres ; une main approche d'une carte et sa nouvelle distance arrive peu après sur les autres"></video>

</Release>
</ReleaseTabs>

Le nom de la carte en haut, `STeaMi-` et quatre caractères. En dessous, `Moi :` suivi de sa distance en millimètres, puis celles des autres cartes, quatre au plus.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-adv/main.py

```

## Comprendre le programme

- **Les cartes se connectent-elles entre elles ?** Non. Chacune envoie de petites **annonces** Bluetooth que toutes les autres peuvent entendre, comme une personne qui parle à voix haute dans une pièce.
- **Que contient une annonce ?** Le nom de la carte et sa distance en millimètres, sur 2 octets.
- **Pourquoi un peu de retard ?** La radio ne peut pas parler et écouter en même temps : elle alterne.
- **Et avec d'autres programmes ?** Le mode ÉMETTRE du projet [Le tour de la carte en un programme](/docs/software/micropython/projets/objets/demo) envoie les mêmes annonces.

**Dossier** : <LienSample id="activites/ble-steami-adv" />.

**En Arduino** : [Réseau de cartes qui partagent leur distance](/docs/software/arduino/projets/plusieurs/ble-steami-adv).

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer) et [Annonces et proximité](/docs/software/micropython/explorer/radio/annonces-radio).
