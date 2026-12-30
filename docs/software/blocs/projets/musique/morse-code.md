---
title: 'Écrire en Morse'
sidebar_position: 10
description: 'Un seul bouton pour les points et les traits.'
---

# Écrire en Morse

Écrire en **code Morse** avec les boutons. Chaque lettre est une suite de points, des appuis courts, et de traits, des appuis longs. La carte traduit.

**Matériel** : la carte seule.

## Essayer

[![Un appui court donne un point, un appui long un trait. Un point puis un trait donnent la lettre A](/img/diagrams/projet-morse.svg)](pathname:///img/diagrams/projet-morse.svg)

1. Appuyer brièvement sur la **droite** de la croix : un point. Appuyer plus longtemps : un trait.
2. Appuyer sur la **gauche** pour terminer la lettre : la carte l'écrit.
3. Écrire S, trois appuis courts, puis O, trois appuis longs, puis S. C'est SOS, l'appel au secours.

Le **haut** ajoute une espace entre deux mots, le **bas** efface les points et les traits de la lettre en cours. Seules les lettres de A à Z sont connues.

## À l'écran

<video src="/img/software/blocs/projets/morse-code-video.webm" poster="/img/software/blocs/projets/morse-code-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la flèche de droite compose des points et des traits, celle de gauche termine la lettre, et SOS s'écrit en bas"></video>

Les points et les traits de la lettre en cours au centre, le texte déjà écrit en bas.

## Le programme

<Blocs sample="mcp23009e/morse-code" alt="Programme en blocs : au démarrage, affecter à lettres les 26 lettres et à codes leurs 26 codes ; répéter indéfiniment : tant que droite est appuyé, jouer un son ; ajouter un point à signe si l'appui a duré moins de 400 millisecondes, sinon un trait ; gauche ajoute à texte la lettre décodée et vide signe ; haut ajoute une espace ; bas vide signe ; définir afficher ; définir decoder avec signe : chercher le code dans la liste et renvoyer la lettre du même rang, ou un point d'interrogation" altMakecode="Programme en blocs : au démarrage, définir lettres aux 26 lettres et codes à leurs 26 codes ; quand le bouton gauche est appuyé, ajouter à texte la lettre décodée et vider signe ; quand le bouton haut est appuyé, ajouter une espace ; quand le bouton bas est appuyé, vider signe ; répéter indéfiniment : tant que droite est appuyé, jouer un son, puis ajouter un point à signe si l'appui a duré moins de 400 millisecondes, sinon un trait ; fonction afficher ; fonction decoder avec signe : chercher le code dans le tableau et renvoyer la lettre du même rang, ou un point d'interrogation" />

## Comprendre le programme

- **Comment la carte distingue-t-elle un point d'un trait ?** Elle lit l'heure au début et à la fin de l'appui. Moins de 0,4 seconde, c'est un point ; sinon, un trait. Un son dure tant que le bouton est appuyé.
- **Comment trouve-t-elle la lettre ?** Les listes `lettres` et `codes` sont dans le même ordre. La fonction **decoder** cherche le code saisi, puis prend la lettre de même rang.
- **Pourquoi un bouton pour terminer la lettre ?** Un point seul est un E, mais aussi le début d'un A ou d'un S. La carte ne peut pas deviner si la lettre est finie.

**Dans l'autre sens** : [Envoyer du Morse](/docs/software/blocs/projets/musique/envoyer-du-morse) joue les points et les traits, un bouton pour chacun.

**Défi** : ajouter le chiffre 5, qui s'écrit avec cinq points.

<details>
<summary>Une solution</summary>

Au démarrage, après les deux listes, ajouter **5** à la fin de `lettres` et **.....** à la fin de `codes`.

</details>

**Différence avec MicroPython** : le programme en texte écrit aussi dans la console, et le bas y efface la dernière lettre quand aucun signe n'est en cours. Il ne joue pas de son. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/morse-code).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons). **Voir aussi** : [Envoyer du Morse](/docs/software/blocs/projets/musique/envoyer-du-morse), qui utilise deux boutons.
