---
title: 'Pierre, feuille, ciseaux'
sidebar_position: 10
description: 'Jouer contre la carte.'
---

# Pierre, feuille, ciseaux

Jouer à pierre-feuille-ciseaux contre la carte.

**Matériel** : la carte seule.

## Essayer

[![La feuille, numéro 1, bat la pierre, numéro 0. Les ciseaux, numéro 2, battent la feuille. La pierre bat les ciseaux. Le reste de la division par 3 de mon choix moins celui de l'autre donne 0 pour une égalité, 1 si je gagne, 2 si je perds](/img/diagrams/projet-pierre-feuille-ciseaux.svg)](pathname:///img/diagrams/projet-pierre-feuille-ciseaux.svg)

1. Choisir avec la croix : **gauche** pour pierre, **haut** pour feuille, **droite** pour ciseaux.
2. La carte joue en même temps, au hasard. L'écran montre le résultat ; une victoire donne un point.
3. Choisir de nouveau pour continuer.

## À l'écran

<video src="/img/software/blocs/projets/pierre-feuille-ciseaux-video.webm" poster="/img/software/blocs/projets/pierre-feuille-ciseaux-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : quatre manches contre la carte, avec le choix de la carte, le résultat et le score"></video>

D'abord les trois choix : Pierre à gauche, Feuille au centre, Ciseaux à droite. Ensuite, le choix de la carte en haut et le résultat au centre. En bas, le score : les points du joueur, puis ceux de la carte.

## Le programme

<Blocs sample="projets/pierre-feuille-ciseaux" alt="Programme en blocs : au démarrage, affecter à noms la liste Pierre, Feuille, Ciseaux et à mes_points et ses_points la valeur 0 ; répéter indéfiniment : afficher les choix, attendre un appui, affecter à moi 0 pour gauche, 1 pour haut, 2 pour droite ; si un choix est fait, tirer autre au hasard entre 0 et 2, affecter à ecart le reste de moi moins autre divisé par 3 : 0 donne Égalité, 1 donne Gagné ! et un point, sinon Perdu et un point pour la carte ; écrire le résultat dans la console et attendre 2 secondes" />

## Comprendre le programme

- **Pourquoi numéroter les choix ?** Pierre vaut 0, feuille 1, ciseaux 2. Chaque choix bat alors celui qui le précède, et pierre bat ciseaux.
- **Comment trouver le gagnant avec un seul calcul ?** Le **reste de (moi − autre) ÷ 3** vaut 0 pour une égalité, 1 si le joueur gagne, 2 s'il perd.
- **Un exemple** : pierre contre ciseaux donne 0 − 2 = −2, et un reste de 1. La pierre gagne.

<MakeCode>

- **Pourquoi deux blocs « reste de » ?** Dans MakeCode, le reste d'un nombre négatif est négatif : le reste de −2 divisé par 3 vaut −2. Ajouter 3, puis reprendre le reste, donne 1.

</MakeCode>

**Défi** : recommencer à zéro dès qu'un joueur a 5 points.

<details>
<summary>Une solution</summary>

Après l'attente de 2 secondes, ajouter un **si** : si le plus grand des deux scores vaut 5, écrire « Partie finie » dans la console, puis remettre `mes_points` et `ses_points` à 0.

</details>

**Différence avec MicroPython** : le programme en texte se joue aussi à deux cartes, par radio. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/pierre-feuille-ciseaux).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
