---
title: 'Un piano à quatre touches'
sidebar_position: 3
description: 'Une note par flèche, une octave de plus avec A.'
---

# Un piano à quatre touches

Jouer du piano sur la croix, avec quatre notes et deux octaves.

**Matériel** : la carte seule.

## Jouer

[![Les quatre notes de la croix : haut do, droite ré, bas mi, gauche fa](/img/diagrams/projet-piano.svg)](pathname:///img/diagrams/projet-piano.svg)

1. Garder une direction de la croix appuyée : la note dure tant que le bouton est tenu.
2. Tenir aussi le **bouton A** : la note monte d'une octave.
3. Jouer do, ré, mi, fa, puis fa, mi, ré, do.

## Le programme

<Blocs sample="mcp23009e/dpad-piano" alt="Programme en blocs : définir note avec frequence : si le bouton A est appuyé, jouer 2 × frequence Hz pendant 60 ms, sinon jouer frequence ; répéter indéfiniment : si Haut est appuyé note 262, sinon si Droite note 294, sinon si Bas note 330, sinon si Gauche note 349 ; attendre 50 millisecondes" />

## Comprendre le programme

- **Comment monter d'une octave ?** En multipliant la fréquence par 2 : le do passe de 262 à 524 hertz.
- **Comment la note dure-t-elle aussi longtemps que l'appui ?** Le programme relance une note de 60 millisecondes toutes les 50 millisecondes. L'oreille entend un son continu, et il s'arrête dès que la direction est relâchée.
- **Pourquoi une seule note à la fois ?** Le buzzer ne peut jouer qu'une fréquence : le programme s'arrête à la première direction appuyée.

**Défi** : ajouter le sol, 392 Hz, sur le bouton B.

<details>
<summary>Une solution</summary>

Cliquer sur le **+** du bloc **si** pour ajouter une branche, avec la condition **le bouton B est appuyé** et, dedans, <Selon vittascience="note avec 392" makecode="appel note_ 392" />.

</details>

**Différence avec MicroPython** : le programme en texte monte d'une octave quand deux directions sont tenues ensemble. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/dpad-piano).

**Pour comprendre** : [Buzzer](/docs/software/blocs/explorer/son/buzzer).
