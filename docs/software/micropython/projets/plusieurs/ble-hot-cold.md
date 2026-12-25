---
title: Chasse au trésor chaud-froid
sidebar_position: 5
description: "Une carte cachée, une carte qui dit si l'on s'en approche."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Chasse au trésor chaud-froid

Chercher une carte cachée, comme au jeu du « chaud ou froid ». La carte qui cherche bipe de plus en plus vite quand elle s'approche du trésor.

**Matériel** : deux cartes, avec la [pile radio](/docs/software/preparer/pile-radio) et le même programme sur chacune.

## Jouer

[![Le trésor est au centre. Plus on s'en approche, plus la zone est chaude : FROID, TIÈDE, CHAUD, BRÛLANT, et plus les bips sont rapides](/img/diagrams/projet-chaud-froid.svg)](pathname:///img/diagrams/projet-chaud-froid.svg)

1. Sur la première carte, choisir **TRÉSOR** avec le **haut** ou le **bas** de la croix, puis valider avec la **droite**. La cacher.
2. Sur la seconde, choisir **CHERCHEUR** et valider de la même façon. Sans validation, le choix affiché est retenu au bout de 10 secondes.
3. Se déplacer lentement et suivre les bips :

   | Zone    | Bips                        |
   | ------- | --------------------------- |
   | FROID   | un toutes les 3 secondes    |
   | TIÈDE   | un toutes les 1,2 seconde   |
   | CHAUD   | deux toutes les 0,5 seconde |
   | BRÛLANT | trois, presque sans arrêt   |

4. Échanger les rôles : la **gauche** de la croix ramène au choix.

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, TRÉSOR et CHERCHEUR, sélectionné avec une flèche sur une barre grise, puis H/B:choix, D:OK et le compte à rebours 4s en gris](/img/software/micropython/activites/ble-hot-cold-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/ble-hot-cold-video.webm" poster="/img/software/micropython/projets/ble-hot-cold-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : une carte devient le trésor, l'autre s'en approche ; la jauge monte de FROID à TIÈDE, CHAUD puis BRÛLANT, et redescend quand elle s'éloigne"></video>

</Release>
</ReleaseTabs>

Au départ, le choix du rôle et le temps qui reste. Ensuite, le trésor affiche « À trouver ! », et le chercheur le nom de la zone, une jauge et un visage. « RECHERCHE... » veut dire que le trésor n'est pas entendu.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/ble-hot-cold/main.py

```

## Comprendre le programme

- **Comment la carte sait-elle qu'elle s'approche ?** Le trésor envoie des annonces Bluetooth. Plus elles arrivent fort, plus il est proche.
- **Est-ce toujours vrai ?** Non. Un mur, un meuble ou une main autour de la carte affaiblissent le signal : elle paraît plus loin qu'elle n'est.
- **Pourquoi avancer lentement ?** Le signal varie sans arrêt, même sans bouger. Le programme fait une moyenne pour le calmer, et réagit donc avec un peu de retard.
- **Pourquoi la zone ne change-t-elle pas sans cesse à la limite ?** Il faut dépasser nettement la limite pour changer de zone.

**Dossier** : <LienSample id="activites/ble-hot-cold" />.

**En Arduino** : [Chasse au trésor chaud-froid](/docs/software/arduino/projets/plusieurs/ble-hot-cold).

**Pour comprendre** : [Détecteur de proximité](/docs/software/micropython/explorer/radio/programmes/proximite).
