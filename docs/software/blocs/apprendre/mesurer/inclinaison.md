---
title: Mesurer l'inclinaison
sidebar_position: 2
description: 'Savoir dans quel sens la carte est tenue, et biper quand elle est secouée.'
---

<!-- cspell:ignore Novmicro -->

# Mesurer l'inclinaison

Un téléphone tourne son écran quand on l'incline. Une manette réagit quand on la secoue. Un airbag se gonfle au moment du choc. Ces trois objets contiennent le même composant : un **accéléromètre**.

Celui de la STeaMi mesure les secousses, mais aussi la **pesanteur**, qui attire tout vers le sol. C'est elle qui indique dans quel sens la carte est tenue.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

## Le programme

L'écran montre l'orientation de la carte et trois mesures. Un bip retentit quand la carte est secouée.

<Blocs sample="inovmicro/i09-inclinaison" alt="Programme en blocs qui définit SEUIL_CHOC à 1,5 puis, dans une boucle infinie, affiche sur l'écran l'orientation et les valeurs X, Y et Z arrondies à deux décimales. Si la norme dépasse le seuil, un bloc joue un bip de 880 Hz pendant 80 ms, avant une pause de 200 ms." />

<video src="/img/software/fiches/i09-inclinaison.webm" autoPlay loop muted playsInline style={{maxWidth: '280px', width: '100%'}} aria-label="Écran de la STeaMi V1c : le titre Inclinaison, l'orientation au centre, qui passe de SCREEN_UP à MOVING puis RIGHT_EDGE_DOWN, et les trois accélérations X, Y et Z en dessous"></video>

## Ce que mesure le capteur

L'accéléromètre mesure selon trois directions, les **axes** : X dans la longueur de la carte, Y dans sa largeur, Z entre l'écran et le dos. L'unité est le **g** : 1 g est l'effet de la pesanteur sur Terre.

![Six positions de la carte et la mesure qui domine : debout, x = −1 g ; tête en bas, x = +1 g ; sur le bord droit, y = +1 g ; sur le bord gauche, y = −1 g ; à plat, écran vers le haut, z = −1 g ; écran vers le bas, z = +1 g](/img/diagrams/axes-carte.svg)

- **À plat, écran vers le haut**, X et Y sont proches de 0 et Z vaut environ −1 g.
- **Penchée**, la pesanteur se partage entre les axes.
- **Secouée**, les valeurs montent d'un coup.

L'orientation s'écrit en anglais : `SCREEN_UP` (écran vers le haut), `SCREEN_DOWN` (écran vers le bas), ou le bord tourné vers le sol, comme `RIGHT_EDGE_DOWN` (bord droit en bas). `MOVING` s'affiche quand aucune direction ne domine : la carte est penchée ou en mouvement.

## Comment ça marche

- **Le seuil** : la variable `SEUIL_CHOC` vaut 1,5 g.
- **L'affichage** : l'orientation au centre, puis les trois accélérations dans le sous-titre, arrondies à deux chiffres après la virgule.
- <Selon vittascience="[ISM330DL - accéléromètre] force totale" makecode="accélération intensité (g)" /> combine les trois axes en un seul nombre. Immobile, la carte donne environ 1 g dans toutes les positions.
- **Le choc** : si cette force dépasse le seuil, le buzzer joue 880 Hz pendant 80 millisecondes.

Le programme continue pendant le bip.

La carte ne mesure qu'à chaque tour de boucle, soit moins de 5 fois par seconde. Un coup très bref peut donc tomber entre deux mesures : mieux vaut secouer que taper.

## À essayer

1. Poser la carte sur chacun de ses bords et noter le texte affiché.
2. Régler `SEUIL_CHOC` : plus près de 1, le bip part au moindre geste. À 3, il faut secouer fort.
3. Détecter une chute. Pendant une chute libre, la force totale tombe presque à 0 g. Dans le bloc **si**, remplacer la comparaison par <Selon vittascience="[ISM330DL] carte en chute libre (seuil … g)" makecode="carte en chute libre" />, vrai sous 0,3 g. Réduire aussi la pause à 50 ms, et lâcher la carte de quelques centimètres au-dessus d'un coussin épais.

**Défi** : fabriquer un niveau à bulle. Une barre se remplit selon l'axe Y : à moitié quand la carte est à plat, davantage quand elle penche à droite, moins quand elle penche à gauche.

Le bloc <Selon vittascience="[Écran] afficher la barre valeur … max …" makecode="afficher la barre … sur …" />, avec 100 comme maximum, dessine une barre remplie selon une valeur de 0 à 100. Le calcul (accélération Y + 1) × 50 donne cette valeur.

La page [Mouvement](/docs/software/blocs/explorer/mouvement) présente aussi le gyroscope et la boussole.

## Pour comprendre

- [Accéléromètre](https://fr.wikipedia.org/wiki/Acc%C3%A9l%C3%A9rom%C3%A8tre) : comment une masse minuscule, gravée dans une puce, sent les mouvements.
- [Apesanteur](https://fr.wikipedia.org/wiki/Apesanteur) : pourquoi les astronautes flottent, comme la carte pendant sa chute.
- [Podomètre](https://fr.wikipedia.org/wiki/Podom%C3%A8tre) : compter les pas avec un accéléromètre.

**Pour la classe, avec MakeCode** : la fiche [Mesurer l'inclinaison avec l'accéléromètre](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as09-accelerometre) du projet Let's STEAM, avec l'anti-triche d'un flipper. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Mesurer l'inclinaison](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i09-inclinaison-accelerometre) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Collecter des données](/docs/software/blocs/apprendre/mesurer/collecter-donnees)
