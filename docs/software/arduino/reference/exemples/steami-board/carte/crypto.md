---
title: 'Exemple Crypto : chiffrement César et RSA'
sidebar_position: 5
sidebar_label: 'Chiffrement César et RSA'
description: "Exemple Crypto de la bibliothèque STeaMi pour Arduino : suivre à l'écran le chiffrement et le déchiffrement de deux textes."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Exemple Crypto : chiffrement César et RSA

Exemple **Crypto** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : comparer le décalage de César, qu'on applique dans un sens puis dans l'autre, et RSA, qui utilise une clé publique pour chiffrer et une clé privée pour déchiffrer.

## Ce qu'on observe

Une seule carte suffit. L'écran affiche d'abord `Hello STeaMi` sous le titre `Caesar clear`. Appuyer sur **A** pour voir le texte chiffré par un décalage de 3, puis la phrase retrouvée. Les pages suivantes montrent les nombres `n`, `e` et `d` des clés RSA, le mot `saucisse`, les nombres qui représentent son chiffrement et le mot retrouvé. Le dernier appui ramène à la première page.

[![L'écran montre Hello STeaMi, puis, après un appui sur A, Khoor VWhdPl, la même phrase décalée de 3 lettres, puis la phrase retrouvée. Les pages suivantes font de même avec RSA.](/img/diagrams/exemple-crypto-arduino.svg)](pathname:///img/diagrams/exemple-crypto-arduino.svg)

Le moniteur série à 115 200 bauds écrit toutes les étapes dès le démarrage. Il termine par `Both round trips are exact.` lorsque les deux déchiffrements retrouvent bien les textes de départ.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Crypto/Crypto.ino

```

<EssayerExemple id="STEAMI_BOARD/Crypto" />

## Comment ça marche

- `steamiCaesar()` applique le décalage de 3 dans le sens du chiffrement, puis dans le sens inverse.
- `steamiRsaGenerateKeys()` construit les clés à partir de deux nombres premiers de huit bits. Cette taille pédagogique permet de lire les valeurs à l'écran. `steamiRsaCipher()` utilise la clé publique et `steamiRsaDecipher()` la clé privée.
- `addText()` répartit les mots ou les nombres sur des pages de trois lignes au plus. Les lignes sont plus courtes sur les écrans de 128 pixels des V1a et V1b que sur l'écran de 240 pixels de la V1c.

## Dans le kit cybersécurité

Le croquis `Crypto` est propre à la bibliothèque Arduino. Les opérations de César et de RSA correspondent aussi à celles des blocs du kit.
