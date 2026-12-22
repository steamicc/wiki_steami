---
title: Musique et sons
sidebar_position: 3
description: 'Des projets musicaux en blocs pour la carte STeaMi.'
---

<!-- cspell:ignore activites projets -->

# Musique et sons

Un accordeur qui écoute une note et montre de combien elle est fausse. Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)).

## Accordeur {#tuner}

Le bloc **[IMP34DT05] fréquence du son (Hz) à partir de … dB** enregistre 512 échantillons (32 ms) et trouve leur fréquence la plus forte ; en dessous du niveau donné (50 dB ici), il renvoie `nan`. Le programme la convertit en la note la plus proche de la gamme tempérée (la 4 = A4 = 440 Hz) et en écart en cents (100 cents font un demi-ton). L'écran montre la note (`A4`, `C#5`…), la fréquence et l'écart en cents.

**Matériel** : une carte et une source de son : siffler, chanter ou jouer une note près de la carte.

<Blocs sample="activites/tuner" alt="Programme en blocs : noms_notes est la liste C, C#, D, D#, E, F, F#, G, G#, A, A#, B ; deux fonctions, note_de qui calcule pour une fréquence hz le logarithme de hz sur 440 en base 2, le numéro de note midi = 69 + 12 × logarithme, la note la plus proche, l'écart cents en centièmes de demi-ton, le nom de la lettre dans noms_notes et l'octave, et dessiner qui efface l'écran, dessine le titre ACCORDEUR puis, si un nom de note est donné, la valeur nom, le sous-titre de la fréquence arrondie à 1 décimale en Hz et de l'écart signé en cents, et écrit la même ligne dans la console, sinon la valeur -- et le sous-titre Jouer une note, et actualise l'écran ; au démarrage, démarrer le microphone et, sans microphone, afficher ACCORDEUR et Pas de micro puis attendre sans fin ; écrire dans la console Faire un son : siffler, chanter ou jouer une note. ; precedente vaut le texte vide ; répéter indéfiniment, hz reçoit la fréquence du son à partir de 50 dB, nom_note et cents sont remis à vide et à 0, si hz est au moins 100, appeler note_de, nom_affiche reçoit nom_note quand il est égal à precedente, sinon le texte vide, dessiner hz, nom_affiche et cents, precedente reçoit nom_note, attendre 100 millisecondes" />

Sous 100 Hz, la note n'est pas lue : les cases de 31 Hz de la mesure sont trop larges pour lire juste une note plus grave, et le mi grave de la guitare n'est pas affiché. Une note n'apparaît que si deux mesures consécutives donnent la même : l'affichage a donc une mesure de retard. Quand le son est trop faible ou instable, l'écran montre « -- ».

**Différences avec MicroPython** : la note reste en blanc, sans passer au vert ou au jaune selon l'écart. Le seuil du son est celui par défaut du bloc, 50 dB SPL, au lieu de 60, car le bloc n'a pas d'entrée pour le régler : dans une pièce qui n'est pas silencieuse, des notes graves ou fausses apparaissent plus souvent, car le bruit de fond passe le seuil. Voir l'[accordeur en MicroPython](../../micropython/projets/musique.md#tuner).

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/musique.md) et [en Arduino](../../arduino/projets/musique.md).
