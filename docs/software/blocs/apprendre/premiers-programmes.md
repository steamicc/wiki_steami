---
title: Premiers programmes
sidebar_position: 1
description: Faire clignoter la LED RGB, lire les boutons A, B et MENU et jouer un son avec les blocs de la carte STeaMi.
---

# Premiers programmes

La LED RGB, les boutons A, B et MENU et le buzzer ont leurs propres blocs, dans les palettes de la carte. Les trois programmes de cette page s'assemblent avec une dizaine de blocs, sans capteur.

Les programmes de cette page fonctionnent à l'identique sur les V1a, V1b et V1c. Ils supposent le site [vittascience.steami.cc](https://vittascience.steami.cc/steami/) ouvert et la carte branchée, comme dans le [Premier essai pas à pas](../demarrer/premier-essai.md). Sous chaque programme, le MicroPython que le site produit : le bouton **Essayer sur la carte** le lance sans passer par le site.

## Les blocs de la carte

| Élément de la carte | Bloc                                                    | Palette                         |
| ------------------- | ------------------------------------------------------- | ------------------------------- |
| LED RGB             | **[LED] allumer la LED …**, **[LED] éteindre la LED …** | Affichage › STeaMi              |
| boutons A, B, MENU  | **le bouton … est appuyé**                              | Entrées/Sorties › STeaMi        |
| buzzer              | **[Buzzer STeaMi] jouer … Hz pendant … ms**             | Actionneurs › Musique           |
| console             | **écrire dans la console**                              | Communication › Connexion série |

Les blocs **si … alors** viennent de la palette Logique, **attendre** de Entrées/Sorties › Temps. Les quatre flèches du D-PAD se choisissent dans le même menu que A, B et MENU (voir [Entrées et sorties](../explorer/led-boutons/boutons.md)).

## Faire clignoter la LED RGB

Le programme allume successivement les trois couleurs et écrit la couleur courante dans la console.

<Blocs sample="io/clignoter-led" alt="Programme en blocs : répéter indéfiniment allumer la LED rouge, écrire Rouge dans la console, attendre 500 millisecondes, éteindre la LED rouge, puis la même chose en vert avec Vert, puis en bleu avec Bleu" />

En allumant deux couleurs en même temps, on obtient du jaune (rouge + vert), du cyan (vert + bleu) ou du magenta (rouge + bleu).

## Lire les boutons

**le bouton … est appuyé** est vrai tant que le bouton est enfoncé. Chaque bouton allume sa couleur quand il est appuyé, et l'éteint quand il est relâché.

<Blocs sample="io/lire-boutons" alt="Programme en blocs : répéter indéfiniment, si le bouton A est appuyé alors allumer la LED rouge sinon éteindre la LED rouge ; la même chose avec le bouton B et la LED verte, puis avec le bouton Menu et la LED bleue" />

## Jouer un son

**[Buzzer STeaMi] jouer … Hz pendant … ms** lance le son et passe aussitôt au bloc suivant ; le son s'arrête seul à la fin de sa durée. Tant que A est appuyé, le programme relance une note de 100 ms toutes les 100 ms : le son paraît continu, et il s'arrête au plus 100 ms après le relâchement.

<Blocs sample="io/jouer-son" alt="Programme en blocs : répéter indéfiniment, si le bouton A est appuyé alors jouer 440 Hz pendant 100 ms, attendre 100 millisecondes" />

Pour jouer une mélodie, enchaîner des blocs **[Buzzer STeaMi] jouer … Hz pendant … ms**, chacun suivi d'un bloc **attendre** de la même durée (voir [Buzzer](../explorer/son/buzzer.md)).

## Étapes suivantes

- [Explorer la carte](../explorer/index.md) : lire les capteurs de la carte.
- [Écran](../explorer/ecran/index.md) : dessiner et afficher des mesures sur l'écran rond.
- [Utiliser Vittascience](../outils/index.md) : la console, le simulateur et les autres outils du site.
