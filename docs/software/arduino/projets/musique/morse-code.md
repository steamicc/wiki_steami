---
title: Le décodeur Morse
sidebar_position: 10
description: 'Un appui court, un appui long : la carte écrit la lettre.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le décodeur Morse

Écrire en **code Morse** avec les boutons. Chaque lettre est une suite de points, des appuis courts, et de traits, des appuis longs. La carte traduit.

**Matériel** : la carte seule.

## Essayer

[![Un appui court donne un point, un appui long un trait. Un point puis un trait donnent la lettre A](/img/diagrams/projet-morse.svg)](pathname:///img/diagrams/projet-morse.svg)

1. Appuyer brièvement sur le **haut** de la croix : un point. Appuyer plus longtemps : un trait.
2. Appuyer sur le **bas** pour terminer la lettre : la carte l'écrit.
3. Écrire S, trois appuis courts, puis O, trois appuis longs, puis S. C'est SOS, l'appel au secours.

Seules les lettres de A à Z sont connues.

## Dans la console

Après chaque appui, le code de la lettre en cours, par exemple `Code actuel : ...`. Puis la lettre trouvée, `Décodé : S`, ou `Code inconnu`.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/morse-code/morse-code.ino

```

<EssayerExemple id="mcp23009e/morse-code" source="sample" />

## Comprendre le croquis

- **Comment la carte distingue-t-elle un point d'un trait ?** Elle note l'heure au début et à la fin de l'appui. Moins de 0,3 seconde, c'est un point ; sinon, un trait.
- **Comment trouve-t-elle la lettre ?** La table `kMorseTable` range les 26 lettres avec leur code. Le croquis cherche le code saisi et lit la lettre en face.
- **Pourquoi attendre 50 millisecondes après un appui ?** Un bouton rebondit : son contact s'ouvre et se ferme très vite plusieurs fois. Sans cette pause, un appui pourrait compter double.

**Dans l'autre sens** : [Envoyer du Morse](/docs/software/arduino/projets/musique/envoyer-du-morse) joue les points et les traits sur le buzzer, un bouton pour chacun.

**En MicroPython** : [Le décodeur Morse](/docs/software/micropython/projets/musique/morse-code) se sert des boutons droite et gauche, avec un seuil de 0,4 s, et assemble les lettres en un texte.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
