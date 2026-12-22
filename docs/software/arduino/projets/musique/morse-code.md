---
title: Le décodeur Morse
sidebar_position: 10
description: 'Un appui court, un appui long : la carte écrit la lettre.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le décodeur Morse

Écrire des lettres en **code Morse**, où chaque lettre est une suite de points (signaux brefs) et de traits (signaux longs). Un appui bref sur le bouton haut donne un point, un appui long un trait, et le bouton bas termine la lettre : la console l'écrit en clair.

**Ce qu'on observe** : la console écrit d'abord `Décodeur Morse` et le mode d'emploi : `HAUT appui court : point`, `HAUT appui long : trait`, `BAS : décoder le code saisi`. Un appui bref sur le bouton haut, moins de 0,3 s, ajoute un point ; un appui plus long ajoute un trait. Après chaque relâchement, la console écrit `Point` ou `Trait`, puis le code en cours, par exemple `Code actuel : ...`. Un appui sur le bouton bas termine la lettre : la console écrit `Décodé : S`, ou `Code inconnu :` suivi du code s'il ne correspond à aucune lettre, et le code repart de zéro. Un appui sur bas sans code en cours écrit `Aucun code Morse à décoder.` Seules les 26 lettres A à Z sont connues, pas les chiffres. Par exemple, trois appuis brefs puis bas donnent S, trois appuis longs puis bas donnent O.

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/morse-code/morse-code.ino

```

**Comment ça marche** : le programme ne réagit pas à l'état du bouton, mais à ses changements. La variable `upWasPressed` retient l'état précédent du bouton haut. Au passage de relâché à enfoncé, `millis()` note l'heure de l'appui ; au passage d'enfoncé à relâché, le programme calcule la durée de l'appui et la compare au seuil `kDotThresholdMs` (300 ms). La durée n'est connue qu'au relâchement : rien ne signale, pendant l'appui, que le seuil est dépassé.

Le code en cours est une chaîne de caractères, `code`, à laquelle chaque appui ajoute `.` ou `-`. Le bouton bas la cherche dans la table `kMorseTable`, qui associe chaque code à sa lettre, puis la vide. Le programme attend ensuite que le bouton bas soit relâché : un appui long ne décode qu'une fois.

Contre les rebonds, le programme attend 50 ms (`kDebounceDelayMs`) après chaque relâchement. Il ne fait pas de pause à l'appui : un rebond à ce moment serait vu comme un appui très bref, donc comme un point en trop.

**Dans l'autre sens** : [Envoyer du Morse](/docs/software/arduino/projets/musique/envoyer-du-morse) joue les points et les traits sur le buzzer, un bouton pour chacun.

**En MicroPython** : [Le décodeur Morse](/docs/software/micropython/projets/musique/morse-code) se sert des boutons droite et gauche, avec un seuil de 0,4 s, et assemble les lettres en un texte.

<EssayerExemple id="mcp23009e/morse-code" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
