---
title: Positionnement par trilatération
sidebar_position: 8
description: 'Trouver sa position à partir de trois balises.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets activite -->

# Positionnement par trilatération

Faire trouver à une carte sa position dans une salle, un peu comme un GPS, avec trois cartes à la place des satellites.

**Matériel** : quatre cartes, avec la [pile radio](/docs/software/preparer/pile-radio) et le même programme sur chacune, et un mètre ruban. Trois cartes restent fixes, les **balises** ; la quatrième est **mobile**.

## Essayer

[![Chaque distance à une balise dessine un cercle. La carte est là où les trois cercles se croisent](/img/diagrams/projet-trilateration.svg)](pathname:///img/diagrams/projet-trilateration.svg)

1. Sur trois cartes, choisir **BALISE** avec le **haut** ou le **bas** de la croix, valider avec la **droite**, puis choisir un nom différent : `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`.
2. Poser les balises en triangle dans la salle et mesurer leurs positions en centimètres.
3. Écrire ces positions en haut du programme, à la place de celles de l'exemple.
4. Sur la carte mobile, choisir **MOBILE**. L'étalonner : la placer à 1 mètre, puis à 2 mètres de chaque balise, et lire la force du signal dans la console. La fiche d'activité explique comment en tirer les deux nombres à écrire dans le programme pour chaque balise.
5. Relancer la carte mobile avec ces nombres : sa position s'affiche. Se déplacer lentement.

Les nombres fournis viennent d'une autre salle : sans les étapes 3 et 4, la position est fausse. La fiche d'activité, en bas de la page, détaille ces deux étapes.

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, MOBILE sélectionné avec une flèche sur une barre grise et BALISE, puis H/B : choix et D : OK en gris](/img/software/micropython/activites/ble-trilateration-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/ble-trilateration-video.webm" poster="/img/software/micropython/projets/ble-trilateration-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte mobile se déplace dans la salle et le point blanc suit le même chemin sur le plan affiché, entre les trois balises"></video>

</Release>
</ReleaseTabs>

Au départ, le choix du rôle. Ensuite, un plan de la salle : les balises sont des carrés, la carte mobile un point. Les trois distances sont en bas.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/ble-trilateration/main.py

```

## Comprendre le programme

- **Comment la carte connaît-elle une distance ?** Le signal d'une balise faiblit quand on s'en éloigne. Connaissant sa force à 1 mètre et à 2 mètres, la carte en déduit la distance.
- **Pourquoi trois balises ?** Avec une seule, la carte peut être n'importe où sur un cercle. Avec deux, il reste deux endroits possibles. La troisième balise départage.
- **Quelle précision attendre ?** La position saute et se trompe facilement : les murs, les meubles et les personnes changent la force du signal. Le programme fait une moyenne des mesures pour limiter ces sauts.
- **Peut-on étalonner avec un téléphone ?** Non : chaque récepteur mesure à sa façon. Il faut le faire avec la carte mobile elle-même.

La formule utilisée est d = 10 ^ ((RSSI à 1 m − RSSI) / (10 × n)), où d est la distance en mètres et n un nombre qui dépend de la salle.

**Dossier** : <LienSample id="activites/ble-trilateration" />.

**Fiche d'activité** : la fiche pour la classe (objectifs, mise en place de la salle, étalonnage, déroulé de 2 h, notions mathématiques) est le fichier `fiche-activite.md` du <LienSample id="activites/ble-trilateration">dossier du programme</LienSample>.

**En Arduino** : [Positionnement par trilatération](/docs/software/arduino/projets/plusieurs/ble-trilateration).

**Pour comprendre** : [Détecteur de proximité](/docs/software/micropython/explorer/radio/programmes/proximite).
