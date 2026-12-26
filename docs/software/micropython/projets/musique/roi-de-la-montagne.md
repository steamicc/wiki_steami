---
title: Une mélodie qui accélère
sidebar_position: 5
description: "« Dans l'antre du roi de la montagne », de plus en plus vite et haut."
---

<!-- cspell:ignore activites projets Edvard -->

# Une mélodie qui accélère

Écouter la carte jouer « Dans l'antre du roi de la montagne », d'Edvard Grieg (1875) : le même air revient trois fois, de plus en plus vite et de plus en plus haut.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, joue le morceau dans la page.

## Écouter

[![Hauteur des notes au fil du temps, sur 43 secondes : le même dessin revient trois fois, de plus en plus haut et de plus en plus resserré](/img/diagrams/roi-de-la-montagne.svg)](pathname:///img/diagrams/roi-de-la-montagne.svg)

1. Démarrer le programme et écouter. Le morceau dure 43 secondes, puis le programme s'arrête.
2. Suivre les trois tours sur le schéma.
3. Changer `CROCHE_DEBUT` ou `ACCELERATION`, en haut du programme, et recommencer.

## Le programme

```python file=.external/micropython-steami-sample/examples/io/roi-de-la-montagne/main.py simuler consigne="Activer le son pour entendre le morceau, de plus en plus vite et de plus en plus aigu."

```

## Comprendre le programme

- **L'air est-il écrit trois fois ?** Non, une seule. Le programme le joue trois fois en changeant deux nombres.
- **Comment le rendre plus haut ?** En multipliant toutes les fréquences par 2 : l'air monte d'une **octave**. On reconnaît les mêmes notes, en plus aigu.
- **Comment le rendre plus rapide ?** Après chaque phrase, la durée d'une croche est multipliée par 0,87 : elle raccourcit un peu à chaque fois.

**Dossier** : <LienSample id="io/roi-de-la-montagne" />.

**En Arduino** : [Une mélodie qui accélère](/docs/software/arduino/projets/musique/roi-de-la-montagne).

**Pour comprendre** : [Buzzer](/docs/software/micropython/explorer/son/buzzer).
