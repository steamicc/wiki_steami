---
title: Son
sidebar_position: 4
description: 'Des activités en blocs avec le microphone de la carte STeaMi : sonomètre, interrupteur à claquement, accordeur et auto-test du buzzer.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Son

Ces activités utilisent le microphone de la carte, présent sur les trois releases, avec les [blocs Microphone](../capteurs/microphone.md). Elles existent aussi [en MicroPython](../../micropython/activites/son.md), avec des programmes plus complets. Les textes à l'écran et les messages de la console sont en français.

:::note Avant de commencer

- Le microphone est une estimation en dB SPL, d'environ 30 (une pièce calme, le bruit du microphone) à 100 (la saturation numérique) au volume par défaut. Elle n'est pas pondérée A : un grondement grave paraît plus fort que sur un sonomètre en dB(A). Voir [Ce que vaut l'estimation](../capteurs/microphone.md#ce-que-vaut-lestimation).
- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)).

:::

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Sonomètre {#sound-meter}

Le microphone mesure le son sur des fenêtres de 200 ms. À chaque fenêtre, l'écran montre le niveau sur une jauge de 30 à 100 dB SPL, verte, jaune à partir de 60 dB puis rouge à partir de 80 dB, avec le niveau le plus fort depuis le départ. La console donne les deux valeurs à chaque fenêtre.

**Matériel** : une carte. Sur une V1a ou une V1b, les trois couleurs de la jauge deviennent des niveaux de gris.

<Blocs sample="activites/sound-meter" alt="Programme en blocs : au démarrage, démarrer le microphone et, sans microphone, afficher SONOMÈTRE et Pas de micro puis attendre sans fin ; régler la fenêtre de mesure à 200 millisecondes ; écrire dans la console le nom de la puce ; une fonction couleur qui renvoie rouge à partir de 80, jaune à partir de 60, sinon vert ; une fonction dessiner qui efface l'écran, dessine une jauge de 30 à 100 de la couleur du niveau, le titre SON, la valeur du niveau arrondie en dB SPL (ou -- quand le niveau est indisponible) et le sous-titre max avec le niveau le plus fort ; le_plus_fort vaut 0 ; répéter indéfiniment, si une nouvelle fenêtre de mesure est finie, db reçoit le niveau, le_plus_fort garde le plus grand niveau, écrire les deux dans la console, dessiner ; attendre 10 millisecondes" />

Parler, taper dans les mains ou jouer de la musique près de la carte : la jauge suit le bruit ambiant en une fenêtre et change de couleur avec lui. Au-dessus d'environ 100 dB SPL, le microphone sature au volume par défaut et la jauge reste pleine.

**Différences avec MicroPython** : le programme est le même. Voir le [sonomètre en MicroPython](../../micropython/activites/son.md#sound-meter).

## Interrupteur à claquement {#clap-led}

Chaque claquement de mains allume ou éteint la LED bleue. Le microphone mesure le son sur des fenêtres courtes de 10 ms : un claquement, son fort de quelques millisecondes, ressort du bruit de fond. Une fenêtre plus forte que 80 dB SPL compte comme un claquement. Ensuite, le programme ignore le son pendant 300 ms, pour que l'écho du même claquement ne compte pas deux fois. L'écran montre ON ou OFF et le nombre de claquements.

**Matériel** : une carte.

<Blocs sample="activites/clap-led" alt="Programme en blocs : au démarrage, éteindre la LED bleue, démarrer le microphone et, sans microphone, afficher CLAQUEMENTS et Pas de micro puis attendre sans fin ; régler la fenêtre de mesure à 10 millisecondes ; consigne vaut Applaudir sur un petit écran et Taper des mains sinon ; une fonction dessiner qui efface l'écran, dessine le titre CLAQUEMENTS, la valeur ON en bleu ou OFF en gris selon l'état de la LED, le sous-titre Nombre : et le nombre de claquements puis la consigne, et actualise l'écran ; allumee vaut faux et claquements 0 ; dessiner, écrire Taper des mains près de la carte. dans la console ; répéter indéfiniment, si une fenêtre de mesure est finie et que le son dépasse 80 dB SPL, noter l'instant, ajouter 1 aux claquements, inverser allumee, allumer ou éteindre la LED bleue, écrire dans la console le numéro du claquement et l'état de la LED, dessiner, attendre que 300 ms se soient écoulées depuis l'instant noté, lire le niveau pour oublier la fenêtre de l'écho ; attendre 1 milliseconde" />

Un claquement de mains près de la carte allume la LED bleue, le suivant l'éteint. Dans une pièce bruyante, monter le seuil de 80 dB SPL ; pour un claquement lointain, le baisser. Il doit rester bien au-dessus du niveau de la pièce, que montre le [sonomètre](#sound-meter).

**Différences avec MicroPython** : le programme est le même. Voir l'[interrupteur à claquement en MicroPython](../../micropython/activites/son.md#clap-led).

## Accordeur {#tuner}

Le bloc **[IMP34DT05] fréquence du son (Hz) à partir de … dB** enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte ; en dessous du niveau donné (50 dB ici), il renvoie `nan`. Le programme la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton). L'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents.

**Matériel** : une carte et une source de son : siffler, chanter ou jouer une note près de la carte.

<Blocs sample="activites/tuner" alt="Programme en blocs : noms_notes est la liste C, C#, D, D#, E, F, F#, G, G#, A, A#, B ; deux fonctions, note_de qui calcule pour une fréquence hz le logarithme de hz sur 440 en base 2, le numéro de note midi = 69 + 12 × logarithme, la note la plus proche, l'écart cents en centièmes de demi-ton, le nom de la lettre dans noms_notes et l'octave, et dessiner qui efface l'écran, dessine le titre ACCORDEUR puis, si un nom de note est donné, la valeur nom, le sous-titre de la fréquence arrondie à 1 décimale en Hz et de l'écart signé en cents, et écrit la même ligne dans la console, sinon la valeur -- et le sous-titre Jouer une note, et actualise l'écran ; au démarrage, démarrer le microphone et, sans microphone, afficher ACCORDEUR et Pas de micro puis attendre sans fin ; écrire dans la console Faire un son : siffler, chanter ou jouer une note. ; precedente vaut le texte vide ; répéter indéfiniment, hz reçoit la fréquence du son à partir de 50 dB, nom_note et cents sont remis à vide et à 0, si hz est au moins 100, appeler note_de, nom_affiche reçoit nom_note quand il est égal à precedente, sinon le texte vide, dessiner hz, nom_affiche et cents, precedente reçoit nom_note, attendre 100 millisecondes" />

Sous 100 Hz, la note n'est pas lue : les cases de 31 Hz de la mesure sont trop larges pour lire juste une note plus grave, et le mi grave de la guitare n'est pas affiché. Une note n'apparaît que si deux mesures consécutives donnent la même : l'affichage a donc une mesure de retard. Quand le son est trop faible ou instable, l'écran montre « -- ».

**Différences avec MicroPython** : la note reste en blanc, sans passer au vert ou au jaune selon l'écart. Le seuil du son est celui par défaut du bloc, 50 dB SPL, au lieu de 60, car le bloc n'a pas d'entrée pour le régler : dans une pièce qui n'est pas silencieuse, des notes graves ou fausses apparaissent plus souvent, car le bruit de fond passe le seuil. Voir l'[accordeur en MicroPython](../../micropython/activites/son.md#tuner).

## Auto-test du buzzer {#buzzer-self-test}

La carte écoute son propre buzzer. Le programme joue 2000, 3000 et 4000 Hz et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 1 % près de celle jouée. Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz. Quand la fréquence mesurée est un multiple de celle jouée, le programme dit quelle harmonique il a entendue.

**Matériel** : une carte, dans une pièce silencieuse pendant le test.

<Blocs sample="activites/buzzer-self-test" alt="Programme en blocs : trois fonctions, afficher_son qui efface l'écran, dessine le titre TEST BUZZER, la valeur de la fréquence jouée en Hz et le sous-titre Son joué, afficher_bilan qui dessine le titre TEST BUZZER, la valeur du verdict et le sous-titre du nombre de sons réussis sur 3 et RESET : refaire, et tester_son qui joue la fréquence jouee pendant 100 ms, fait trois mesures de la fréquence du son (0 quand le son est trop faible) dans une liste, lit le niveau, coupe le buzzer, prend la médiane des trois mesures, juge le résultat OK à 1 % près de la fréquence jouée, ÉCHEC (trop faible) à 0 ou ÉCHEC avec l'harmonique entendue, écrit dans la console la fréquence jouée, la fréquence entendue, le niveau et le verdict, attend 150 millisecondes et renvoie 1 quand le son réussit ; au démarrage, démarrer le microphone et, sans microphone, afficher TEST BUZZER et Pas de micro ; sinon régler la fenêtre à 50 millisecondes, attendre 200 millisecondes, écrire dans la console le niveau de fond, reussis reçoit la somme de tester_son pour 2000, 3000 et 4000, puis écrire le bilan dans la console et afficher_bilan avec OK quand les 3 sons sont reconnus, sinon ÉCHEC" />

L'écran montre trois bips, puis un bilan OK ou ÉCHEC. La console donne, pour chaque son, la fréquence mesurée, le niveau et le verdict. Le test tourne une fois : appuyer sur RESET pour le relancer.

**Différences avec MicroPython** : les trois sons sont testés par trois appels de fonction, et la médiane est la somme des trois mesures moins la plus petite et la plus grande, au lieu d'un tri. Une mesure trop faible compte pour 0 Hz : le résultat visible est le même qu'en MicroPython avec trois mesures réelles, et ne diffère que si une mesure est trop faible. Un niveau indisponible s'écrit 0 dans la console, et OK et ÉCHEC restent en blanc. Voir l'[auto-test du buzzer en MicroPython](../../micropython/activites/son.md#buzzer-self-test).

## Voir aussi

- La même activité [en MicroPython](../../micropython/activites/son.md), et [en Arduino](../../arduino/activites/son.md).
- [Microphone](../capteurs/microphone.md) : les blocs du niveau sonore et de la fréquence, un par un.
- [Buzzer](../io/buzzer.md) : jouer un son avec les blocs.
