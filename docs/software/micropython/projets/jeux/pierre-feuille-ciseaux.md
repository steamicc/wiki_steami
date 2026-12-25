---
title: Pierre, feuille, ciseaux
sidebar_position: 2
description: 'Jouer contre la carte, ou à deux cartes par radio.'
---

<!-- cspell:ignore activites projets -->

# Pierre, feuille, ciseaux

Jouer à pierre-feuille-ciseaux contre la carte, ou à deux avec deux cartes.

**Matériel** : une carte pour jouer seul. Pour jouer à deux, deux cartes avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance la partie contre la carte dans la page.

## Essayer

[![La feuille, numéro 1, bat la pierre, numéro 0. Les ciseaux, numéro 2, battent la feuille. La pierre bat les ciseaux. Le reste de la division par 3 de mon choix moins celui de l'autre donne 0 pour une égalité, 1 si je gagne, 2 si je perds](/img/diagrams/projet-pierre-feuille-ciseaux.svg)](pathname:///img/diagrams/projet-pierre-feuille-ciseaux.svg)

1. Choisir avec la croix : **gauche** pour pierre, **haut** pour feuille, **droite** pour ciseaux.
2. La carte joue en même temps, au hasard. L'écran montre le résultat ; une victoire donne un point.
3. Choisir de nouveau pour continuer : la partie ne s'arrête pas toute seule.

Pour jouer à deux, appuyer sur le **bouton MENU** de chaque carte. Les choix s'échangent alors par radio.

## À l'écran

<video src="/img/software/micropython/projets/pierre-feuille-ciseaux-video.webm" poster="/img/software/micropython/projets/pierre-feuille-ciseaux-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : quatre manches contre la carte, puis le bouton MENU et deux manches contre une autre carte, avec le choix, le résultat et le score"></video>

D'abord les trois choix, placés comme les directions de la croix. Ensuite, le choix de l'adversaire en haut et le résultat au centre. En bas, le score : les points du joueur, puis ceux de l'adversaire.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/pierre-feuille-ciseaux/main.py simuler consigne="Choisir sur la croix : gauche pour pierre, haut pour feuille, droite pour ciseaux."

```

## Comprendre le programme

- **Pourquoi numéroter les choix ?** Pierre vaut 0, feuille 1, ciseaux 2. Chaque choix bat alors celui qui le précède, et pierre bat ciseaux.
- **Comment trouver le gagnant avec un seul calcul ?** `(mon_choix - son_choix) % 3` fait une soustraction, puis garde le reste de la division par 3. Ce reste vaut 0 pour une égalité, 1 si le joueur gagne, 2 s'il perd.
- **Un exemple** : pierre contre ciseaux donne 0 − 2 = −2, puis un reste de 1. La pierre gagne.

**Défi** : terminer la partie dès qu'un joueur a 5 points, puis en recommencer une.

<details>
<summary>Une solution</summary>

Après chaque manche, regarder le plus grand des deux scores :

```python norun
            manche += 1
            if max(mes_points, ses_points) == 5:
                print('Partie finie :', mes_points, 'à', ses_points)
                mes_points = ses_points = 0
```

</details>

**Dossier** : <LienSample id="projets/pierre-feuille-ciseaux" />.

**En Arduino** : [Pierre, feuille, ciseaux](/docs/software/arduino/projets/jeux/pierre-feuille-ciseaux).

**Pour comprendre** : [Messages radio](/docs/software/micropython/explorer/radio/messages-radio).
