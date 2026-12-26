---
title: Le Tamagotchi de la batterie
sidebar_position: 10
description: 'Une créature à nourrir et à distraire, qui grandit quand la batterie se vide.'
---

<!-- cspell:ignore activites projets echelle ecran Tamagotchi -->

# Le Tamagotchi de la batterie

S'occuper d'une petite créature qui vit dans la carte : lui donner à manger quand elle a faim, jouer avec elle quand elle s'ennuie. Elle grandit à mesure que la batterie se vide.

**Matériel** : une carte avec sa batterie. Sans batterie, le jeu ne peut pas marcher.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu, avec une batterie simulée, dans la page.

## Jouer

[![Deux besoins, deux réponses : à « J'ai faim », répondre manger ; à « Je m'ennuie », répondre jouer. Il y a 5 secondes pour choisir](/img/diagrams/projet-tamagotchi.svg)](pathname:///img/diagrams/projet-tamagotchi.svg)

1. Lire ce que demande la créature : « J'ai faim » ou « Je m'ennuie ».
2. Choisir la réponse, `manger` ou `jouer`, avec le **haut** ou le **bas** de la croix.
3. Valider avec la **gauche** de la croix, en moins de 5 secondes.
4. Bonne réponse : elle est contente. Mauvaise réponse, ou trop tard : elle se fâche.
5. Continuer : un nouveau besoin arrive aussitôt après.

Pour la voir grandir, débrancher le câble USB : la batterie se vide alors peu à peu.

## À l'écran

<video src="/img/software/micropython/projets/tamagotchi-video.webm" poster="/img/software/micropython/projets/tamagotchi-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la créature a faim ou s'ennuie ; la croix choisit manger ou jouer, une bonne réponse la rend contente, une mauvaise la fâche"></video>

De haut en bas : la charge de la batterie, le besoin, la créature et le menu. Le signe `>` montre la réponse choisie. Quand la batterie passe sous 10 %, « Fin de partie ».

## Le programme

```python file=.external/micropython-steami-sample/examples/bq27441/tamagotchi/main.py simuler consigne="Quand la créature réclame, choisir jouer ou manger avec le haut et le bas de la croix, puis valider avec gauche."

```

## Comprendre le programme

- **Quand la créature grandit-elle ?** Elle est petite au-dessus de 70 % de batterie, moyenne entre 40 et 70 %, grande en dessous de 40 %. Avec le câble USB branché, la batterie se recharge : elle reste petite, et peut même rapetisser.
- **Comment est-elle dessinée ?** Avec des listes de nombres : chaque `15` devient un petit carré blanc. Pour l'agrandir, le programme dessine des carrés plus gros.
- **Pourquoi un bouton gardé enfoncé ne compte-t-il qu'une fois ?** Le programme attend qu'il soit relâché.
- **Voir la fin tout de suite** : remplacer `charge < 10` par `charge < 101`. Le jeu s'arrête après la première réponse.

**Dossier** : <LienSample id="bq27441/tamagotchi" />.

**En Arduino** : [Le Tamagotchi de la batterie](/docs/software/arduino/projets/objets/tamagotchi).

**Pour comprendre** : [Lire la charge, la tension et le courant](/docs/software/micropython/explorer/batterie/charge).
