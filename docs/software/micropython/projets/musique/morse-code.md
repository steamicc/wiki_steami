---
title: Le décodeur Morse
sidebar_position: 10
description: 'Un appui court, un appui long : la carte écrit la lettre.'
---

<!-- cspell:ignore activites projets duree -->

# Le décodeur Morse

Écrire en **code Morse** avec les boutons. Chaque lettre est une suite de points, des appuis courts, et de traits, des appuis longs. La carte traduit.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le programme dans la page.

## Essayer

[![Un appui court donne un point, un appui long un trait. Un point puis un trait donnent la lettre A](/img/diagrams/projet-morse.svg)](pathname:///img/diagrams/projet-morse.svg)

1. Appuyer brièvement sur la **droite** de la croix : un point. Appuyer plus longtemps : un trait.
2. Appuyer sur la **gauche** pour terminer la lettre : la carte l'écrit.
3. Écrire S, trois appuis courts, puis O, trois appuis longs, puis S. C'est SOS, l'appel au secours.

Le **haut** ajoute une espace entre deux mots. Le **bas** efface les points et les traits de la lettre en cours ; s'il n'y en a pas, il efface la dernière lettre écrite. Seules les lettres de A à Z sont connues : un autre code donne `?`.

## À l'écran

<video src="/img/software/micropython/projets/morse-code-video.webm" poster="/img/software/micropython/projets/morse-code-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la flèche de droite dessine des points et des traits au centre de l'écran, celle de gauche termine la lettre, et SOS s'écrit en bas"></video>

Les points et les traits de la lettre en cours au centre, la fin du texte déjà écrit en bas. Au départ, l'écran rappelle le rôle de chaque bouton.

## Dans la console

La même chose, avec le texte entier : le code après chaque appui, par exemple `Tiret -> .-`, puis la lettre trouvée, `Lettre : A`, et le texte, `Texte  : A`.

## Le programme

```python file=.external/micropython-steami-sample/examples/mcp23009e/morse-code/main.py simuler consigne="Un appui court sur la droite de la croix écrit un point, un appui long un tiret. Gauche valide la lettre."

```

## Comprendre le programme

- **Comment la carte distingue-t-elle un point d'un trait ?** La fonction `duree_appui()` attend que le bouton soit relâché et mesure le temps écoulé. Moins de 0,4 seconde, c'est un point ; sinon, un trait.
- **Comment trouve-t-elle la lettre ?** Le dictionnaire `TABLE_MORSE` range les 26 lettres avec leur code. Le programme cherche le code saisi et lit la lettre en face.
- **Pourquoi un bouton pour terminer la lettre ?** Un point seul est un E, mais aussi le début d'un A ou d'un S. La carte ne peut pas deviner si la lettre est finie.
- **Et si le doigt va plus vite que l'écran ?** Dessiner l'écran prend un petit moment. `was_pressed()` retient l'appui fait pendant ce temps : un point très bref n'est pas perdu.

**Défi** : ajouter le chiffre 5, qui s'écrit avec cinq points.

<details>
<summary>Une solution</summary>

Ajouter une ligne juste après `TABLE_MORSE` :

```python norun
TABLE_MORSE['.....'] = '5'
```

</details>

**Dossier** : <LienSample id="mcp23009e/morse-code" />.

**Dans l'autre sens** : [Envoyer du Morse](/docs/software/micropython/projets/musique/envoyer-du-morse) joue les points et les traits sur le buzzer, un bouton pour chacun. [Écouter du Morse](/docs/software/micropython/projets/musique/morse-micro) les reconnaît au son, avec le microphone.

**En Arduino** : [Le décodeur Morse](/docs/software/arduino/projets/musique/morse-code).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
