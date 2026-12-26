---
title: Le décodeur Morse
sidebar_position: 10
description: 'Un appui court, un appui long : la carte écrit la lettre.'
---

<!-- cspell:ignore activites projets relachement -->

# Le décodeur Morse

Écrire en **code Morse** avec les boutons. Chaque lettre est une suite de points, des appuis courts, et de traits, des appuis longs. La carte traduit.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le programme dans la page.

## Essayer

[![Un appui court donne un point, un appui long un trait. Un point puis un trait donnent la lettre A](/img/diagrams/projet-morse.svg)](pathname:///img/diagrams/projet-morse.svg)

1. Appuyer brièvement sur la **droite** de la croix : un point. Appuyer plus longtemps : un trait.
2. Appuyer sur la **gauche** pour terminer la lettre : la carte l'écrit.
3. Écrire S, trois appuis courts, puis O, trois appuis longs, puis S. C'est SOS, l'appel au secours.

Le **haut** ajoute une espace entre deux mots, le **bas** efface les points et les traits de la lettre en cours. Seules les lettres de A à Z sont connues.

## Dans la console

Après chaque appui, le code de la lettre en cours, par exemple `Tiret -> .-`. Puis la lettre trouvée, `Lettre : A`, et tout le texte. Un code inconnu donne `?`.

## Le programme

```python file=.external/micropython-steami-sample/examples/mcp23009e/morse-code/main.py simuler consigne="Un appui court sur la droite de la croix écrit un point, un appui long un tiret. Gauche valide la lettre."

```

## Comprendre le programme

- **Comment la carte distingue-t-elle un point d'un trait ?** Elle note l'heure au début et à la fin de l'appui. Moins de 0,4 seconde, c'est un point ; sinon, un trait.
- **Comment trouve-t-elle la lettre ?** Le dictionnaire `TABLE_MORSE` range les 26 lettres avec leur code. Le programme cherche le code saisi et lit la lettre en face.
- **Pourquoi un bouton pour terminer la lettre ?** Un point seul est un E, mais aussi le début d'un A ou d'un S. La carte ne peut pas deviner si la lettre est finie.

**Dossier** : <LienSample id="mcp23009e/morse-code" />.

**Dans l'autre sens** : [Envoyer du Morse](/docs/software/micropython/projets/musique/envoyer-du-morse) joue les points et les traits sur le buzzer, un bouton pour chacun.

**En Arduino** : [Le décodeur Morse](/docs/software/arduino/projets/musique/morse-code) fait le même décodage avec d'autres boutons (haut pour les signaux, bas pour terminer la lettre), un seuil de 300 ms et une pause de 50 ms contre les rebonds ; il n'assemble pas de texte.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
