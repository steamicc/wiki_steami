---
title: Sept secondes, pile
sidebar_position: 5
description: 'Arrêter le chronomètre à sept secondes, sans le voir.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites Resultat projets -->

# Sept secondes, pile

Compter sept secondes dans sa tête, sans montre. La carte mesure le temps réel et donne l'écart.

**Matériel** : la carte seule.

## Essayer

[![Le premier appui sur le bouton A démarre la mesure, le second l'arrête : ici, 6,3 secondes. La cible est à 7 secondes, l'écart est donc de 0,7 seconde](/img/diagrams/projet-sept-secondes.svg)](pathname:///img/diagrams/projet-sept-secondes.svg)

1. Appuyer sur le **bouton A** : le temps démarre.
2. Compter sept secondes dans sa tête, sans regarder l'heure.
3. Appuyer de nouveau sur le **bouton A**.
4. Lire le temps réel, puis recommencer pour améliorer son record.

## À l'écran

<video src="/img/software/micropython/projets/sept-secondes-video.webm" poster="/img/software/micropython/projets/sept-secondes-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un premier essai de 6,12 secondes, trop court, puis un second de 7,13 secondes, en vert, trop long de peu"></video>

Pendant le jeu, « Compte... ». Ensuite, le temps réel et un commentaire : « Trop court », « Trop long » ou, très rarement, « Pile ! ». Le temps s'écrit en vert si l'écart est de moins de 0,3 seconde. En bas, le record : le plus petit écart obtenu.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/sept-secondes/sept-secondes.ino

```

<EssayerExemple id="projets/sept-secondes" source="sample" />

## Comprendre le croquis

- **Comment mesurer une durée ?** `millis()` donne le nombre de millisecondes écoulées depuis le démarrage. Le croquis la note au premier appui, dans `debut`, puis au second. La différence, `millis() - debut`, est la durée.
- **À quoi sert `abs()` ?** À retirer le signe. Une seconde trop tôt donne −1, une seconde trop tard donne +1 : dans les deux cas, l'écart est de 1 seconde.

**Défi** : afficher aussi l'écart moyen de tous les essais. Diminue-t-il avec l'entraînement ?

<details>
<summary>Une solution</summary>

Créer deux variables, à côté de `record` :

```cpp norun
long total = 0;  // la somme des écarts, en ms
int essais = 0;
```

Dans `loop()`, les mettre à jour après chaque essai :

```cpp norun
  long ecart = abs(duree - CIBLE_MS);
  total += ecart;
  essais++;
```

Dans `montrerResultat()`, préparer la moyenne, puis l'afficher à la place de « A : rejouer » :

```cpp norun
  char moyenne[16];
  char ligne2[28];
  enSecondes(moyenne, sizeof(moyenne), total / essais);
  snprintf(ligne2, sizeof(ligne2), "Moyenne %s s", moyenne);
  ecran.subtitle(ligne, ligne2);
```

</details>

**En MicroPython** : [Sept secondes, pile](/docs/software/micropython/projets/jeux/sept-secondes).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
