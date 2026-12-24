---
title: Quel matériau arrête le mieux le bruit ?
sidebar_position: 4
description: 'Comparer des isolants avec le microphone.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites Materiau projets -->

# Quel matériau arrête le mieux le bruit ?

Mousse, carton, tissu : quel matériau choisir pour ne plus entendre un bruit ? Le microphone de la carte mesure le bruit d'une enceinte, d'abord seule, puis enveloppée dans un matériau. La différence entre les deux mesures dit combien de bruit ce matériau a arrêté.

**Matériel** : la carte, une source de bruit régulier (une petite enceinte ou un téléphone qui joue un bruit continu) et des matériaux à comparer.

## Faire l'expérience

[![Étape 1, bouton A : l'enceinte est seule et la carte mesure 80 dB, la référence. Étape 2, bouton B : l'enceinte est enveloppée dans un matériau, à la même distance, et la carte ne mesure plus que 74 dB. Le matériau a retiré 80 − 74 = 6 dB : c'est la hauteur de la barre](/img/diagrams/isolant-phonique.svg)](pathname:///img/diagrams/isolant-phonique.svg)

1. Poser la carte et l'enceinte sur une table, à 30 cm l'une de l'autre par exemple. Elles ne doivent plus bouger, et le volume ne doit plus changer.
2. Appuyer sur le **bouton A** et rester silencieux trois secondes. La carte mesure le bruit **sans isolant** : c'est la **référence**, écrite en haut de l'écran.
3. Envelopper l'enceinte dans un premier matériau.
4. Appuyer sur le **bouton B** et rester silencieux trois secondes. La carte mesure le bruit **avec l'isolant**, et une barre apparaît.
5. Changer de matériau et appuyer de nouveau sur **B**. Chaque matériau ajoute une barre ; l'écran garde les six dernières.

Appuyer sur **A** efface les barres et recommence avec une nouvelle référence.

## Lire le résultat

<video src="/img/software/micropython/projets/isolant-phonique-video.webm" poster="/img/software/micropython/projets/isolant-phonique-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bouton A mesure le bruit sans rien, puis le bouton B mesure trois isolants, et une barre s'ajoute à chaque fois"></video>

Une barre montre combien de décibels (dB) le matériau a retirés. **Plus la barre est haute, plus le matériau isole.** La plus haute est verte, les autres sont jaunes.

Sur le schéma, le bruit passe de 80 dB à 74 dB : le matériau a retiré 6 dB, et le bas de l'écran affiche `-6 dB` après le numéro du matériau. À l'oreille, 10 dB de moins donnent un son à peu près deux fois moins fort.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/isolant-phonique/isolant-phonique.ino

```

<EssayerExemple id="projets/isolant-phonique" source="sample" />

## Comprendre le croquis

- **Pourquoi trois secondes ?** Le niveau d'un bruit change sans cesse. La fonction `mesurer()` fait beaucoup de mesures pendant ce temps et garde leur moyenne.
- **Pourquoi une référence ?** La carte n'est pas un sonomètre étalonné : son « 80 dB » est une estimation. L'écart entre deux mesures faites avec la même carte est plus fiable, et c'est lui que montrent les barres.
- **Pourquoi ne rien déplacer ?** Une source plus éloignée s'entend moins, même sans isolant. Pour que seul le matériau explique l'écart, il doit être la seule chose qui change.

**Défi** : écrire dans le moniteur série le numéro du meilleur matériau.

<details>
<summary>Une solution</summary>

Dans `mesurerMateriau()`, après `numero++`, chercher la place du plus grand écart. Le tableau ne garde que les six derniers matériaux : le calcul en tient compte.

```cpp norun
    int meilleur = 0;
    for (int i = 1; i < nombreEcarts; i++) {
      if (ecarts[i] > ecarts[meilleur]) {
        meilleur = i;
      }
    }
    Serial.print("Le meilleur : numéro ");
    Serial.println(numero - nombreEcarts + meilleur + 1);
```

</details>

**En MicroPython** : [Quel matériau arrête le mieux le bruit ?](/docs/software/micropython/projets/instruments/isolant-phonique).

**Pour comprendre** : [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau).
