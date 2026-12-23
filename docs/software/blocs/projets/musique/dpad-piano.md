---
title: 'Un piano à quatre touches'
sidebar_position: 3
description: 'Une note par flèche, une octave de plus avec A.'
---

# Un piano à quatre touches

Chaque flèche joue une note tant qu'elle est tenue : do en haut, ré à droite, mi en bas, fa à gauche. Avec A tenu en même temps, la note monte d'une octave.

![La carte STeaMi vue de face, avec l'emplacement de ses boutons](/img/software/fiches/bouton.webp)

<Blocs sample="mcp23009e/dpad-piano" alt="Programme en blocs : définir note avec frequence : si le bouton A est appuyé, jouer 2 × frequence Hz pendant 60 ms, sinon jouer frequence ; répéter indéfiniment : si Haut est appuyé note 262, sinon si Droite note 294, sinon si Bas note 330, sinon si Gauche note 349 ; attendre 50 millisecondes" />

Chaque tour relance une note de 60 ms, toutes les 50 ms : le son paraît continu, et il s'arrête dès que la flèche est relâchée.

Multiplier une fréquence par 2 fait monter d'une octave.

**Défi** : ajouter le sol, 392 Hz, sur le bouton B.

<details>
<summary>Une solution</summary>

Cliquer sur le **+** du bloc **si** pour ajouter une branche, avec la condition **le bouton B est appuyé** et l'appel **note avec 392**.

</details>

**Différence avec MicroPython** : le programme en texte monte d'une octave quand deux flèches sont tenues ensemble. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/dpad-piano).

**Pour comprendre** : [Buzzer](/docs/software/blocs/explorer/son/buzzer).
