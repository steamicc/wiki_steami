---
title: La patate chaude
sidebar_position: 1
description: 'La passer avant la fin du temps, par radio.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La patate chaude

Se passer une patate brûlante de carte en carte, et ne surtout pas la garder quand le temps est écoulé.

**Matériel** : deux cartes ou plus, une par joueur, avec ce même croquis et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

Une carte peut aussi exécuter le [programme en MicroPython](/docs/software/micropython/projets/plusieurs/patate-chaude) : les messages sont les mêmes.

## Jouer

[![La patate est chez la carte BC46, avec 12 secondes restantes. Un appui sur le bouton A la passe à une autre carte, prise au hasard. Celle qui l'a quand il reste 0 seconde a perdu](/img/diagrams/projet-patate-chaude.svg)](pathname:///img/diagrams/projet-patate-chaude.svg)

1. Appuyer sur le **bouton A** d'une carte : la patate part chez un joueur pris au hasard.
2. La carte qui l'a affiche un grand disque jaune et bipe de plus en plus vite.
3. Appuyer vite sur son **bouton A** : la patate passe à une autre carte. La passer coûte une seconde.
4. La partie dure de 15 à 30 secondes, tirées au hasard. La carte qui a la patate à la fin a perdu. À la dernière seconde, il est trop tard pour la passer.
5. La carte perdante relance une partie avec son **bouton A**.

## À l'écran

<video src="/img/software/micropython/projets/patate-chaude-video.webm" poster="/img/software/micropython/projets/patate-chaude-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois cartes côte à côte ; le disque jaune passe de l'une à l'autre avec le bouton A, puis le temps s'arrête et l'écran donne le nom de la carte qui a perdu"></video>

En haut, le nom de sa carte : quatre lettres ou chiffres. Un disque jaune : la patate est ici ! « Ouf... » : elle est chez un autre joueur, dont le nom est écrit en bas.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/patate-chaude/patate-chaude.ino

```

<EssayerExemple id="projets/patate-chaude" source="sample" />

## Comprendre le croquis

- **Que disent les cartes par radio ?** Un court message, par exemple `7:BC46:12` : c'est la septième passe, la patate est chez BC46, il reste 12 secondes.
- **À quoi sert le numéro de passe ?** À reconnaître la nouvelle la plus récente. Une carte qui entend un numéro plus grand que le sien retient ce message et le répète ; les autres messages sont trop vieux.
- **Et si un message se perd ?** Ce n'est pas grave : chaque carte répète le sien sans arrêt, le suivant dira la même chose.
- **Et si la carte qui a la patate s'éteint ou s'éloigne ?** Les autres ne l'entendent plus : toutes peuvent alors relancer une partie.

**Défi** : à trois cartes ou plus, interdire de rendre la patate à celle qui vient de la donner.

<details>
<summary>Une solution</summary>

Retenir qui avait la patate avant chaque nouvelle. D'abord, en haut du croquis :

```cpp norun
String precedent;  // la carte qui l'avait avant
```

Dans `ecouter()`, juste avant de prendre la nouvelle :

```cpp norun
      precedent = porteur;
      porteur = lue.porteur;
```

Enfin dans `donner()`, après le test `nombre == 0`, retirer cette carte du tableau. S'il ne reste personne, à deux joueurs par exemple, rien ne change :

```cpp norun
  int gardes = 0;
  for (int i = 0; i < nombre; i++) {
    if (autres[i] != precedent) {
      autres[gardes] = autres[i];
      gardes++;
    }
  }
  if (gardes > 0) {
    nombre = gardes;
  }
```

</details>

**En MicroPython** : [La patate chaude](/docs/software/micropython/projets/plusieurs/patate-chaude).

**Pour comprendre** : [Messages radio](/docs/software/arduino/explorer/radio/messages-radio).
