---
title: Accordeur
sidebar_position: 7
description: 'Trouver la note jouée et de combien elle est fausse.'
---

<!-- cspell:ignore activites projets -->

# Accordeur

Trouver le nom d'une note sifflée, chantée ou jouée, et savoir si elle est juste.

**Matériel** : la carte et une source de son : la voix, un sifflement ou un instrument.

## Essayer

[![La carte cherche la note la plus proche. Un son de 446 hertz est entre le la, 440 hertz, et le la dièse, 466 hertz. Il est plus près du la : la carte affiche A4, 23 cents trop haut](/img/diagrams/projet-accordeur.svg)](pathname:///img/diagrams/projet-accordeur.svg)

1. Siffler une note près de la carte et la tenir : son nom s'affiche.
2. Monter ou descendre un peu : l'écart change.
3. Chercher la note juste : l'écart se rapproche de 0.

La carte affiche « -- » quand le son est trop faible, trop grave ou trop bref.

## À l'écran

<video src="/img/software/blocs/projets/tuner-video.webm" poster="/img/software/blocs/projets/tuner-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : quatre notes ; le nom s'affiche avec la fréquence et l'écart, et l'écran affiche deux tirets pendant les silences"></video>

Le nom de la note, sa fréquence en hertz et son écart. Les noms sont en notation anglaise :

| C   | D   | E   | F   | G   | A   | B   |
| --- | --- | --- | --- | --- | --- | --- |
| do  | ré  | mi  | fa  | sol | la  | si  |

Le signe `#` veut dire dièse, et le nombre est celui de l'octave : `A4` est le la à 440 Hz.

## Le programme

<Blocs sample="activites/tuner" alt="Programme en blocs : noms_notes est la liste C, C#, D, D#, E, F, F#, G, G#, A, A#, B ; deux fonctions, note_de qui calcule pour une fréquence hz le logarithme de hz sur 440 en base 2, le numéro de note midi = 69 + 12 × logarithme, la note la plus proche, l'écart cents en centièmes de demi-ton, le nom de la lettre dans noms_notes et l'octave, et dessiner qui efface l'écran, dessine le titre ACCORDEUR puis, si un nom de note est donné, la valeur nom, le sous-titre de la fréquence arrondie à 1 décimale en Hz et de l'écart signé en cents, et écrit la même ligne dans la console, sinon la valeur -- et le sous-titre Jouer une note, et actualise l'écran ; au démarrage, démarrer le microphone et, sans microphone, afficher ACCORDEUR et Pas de micro puis attendre sans fin ; écrire dans la console Faire un son : siffler, chanter ou jouer une note. ; precedente vaut le texte vide ; répéter indéfiniment, hz reçoit la fréquence du son à partir de 50 dB, nom_note et cents sont remis à vide et à 0, si hz est au moins 100, appeler note_de, nom_affiche reçoit nom_note quand il est égal à precedente, sinon le texte vide, dessiner hz, nom_affiche et cents, precedente reçoit nom_note, attendre 100 millisecondes" />

## Comprendre le programme

- **Comment la carte trouve-t-elle la note ?** Elle enregistre un très court morceau de son, 32 millisecondes, et y cherche la fréquence la plus forte. Puis elle prend la note la plus proche.
- **Qu'est-ce qu'un cent ?** Un centième de l'écart entre deux notes voisines. À +50 cents, le son est à mi-chemin de la note suivante.
- **Pourquoi certaines notes graves manquent-elles ?** Sous 100 Hz, la mesure n'est plus assez précise. Le mi grave d'une guitare, par exemple, ne s'affiche pas.
- **Pourquoi faut-il tenir la note ?** La carte attend deux mesures identiques de suite, pour ne pas afficher n'importe quel bruit.

**Différence avec MicroPython** : en texte, la note est en couleur, et il faut un son plus fort, 60 dB au lieu de 50 : le bruit de la pièce gêne moins. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/tuner).

**Pour comprendre** : [La fréquence dominante](/docs/software/blocs/explorer/son/microphone/frequence).
