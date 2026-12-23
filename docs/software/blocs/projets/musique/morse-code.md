---
title: 'Écrire en Morse'
sidebar_position: 10
description: 'Un seul bouton pour les points et les traits.'
---

# Écrire en Morse

Appuyer à droite brièvement pour un point, longtemps pour un trait. Gauche valide la lettre, haut ajoute une espace, bas efface le signe en cours. Le texte s'écrit en bas de l'écran.

![Écran rond de la carte : Morse, un point et un trait au centre](/img/software/blocs/ecrans/morse.webp)

<Blocs sample="mcp23009e/morse-code" alt="Programme en blocs : au démarrage, affecter à lettres les 26 lettres et à codes leurs 26 codes ; répéter indéfiniment : tant que droite est appuyé, jouer un son ; ajouter un point à signe si l'appui a duré moins de 400 millisecondes, sinon un trait ; gauche ajoute à texte la lettre décodée et vide signe ; haut ajoute une espace ; bas vide signe ; définir afficher ; définir decoder avec signe : chercher le code dans la liste et renvoyer la lettre du même rang, ou un point d'interrogation" />

Les listes `lettres` et `codes` sont dans le même ordre. **decoder** cherche le signe dans `codes`, puis renvoie la lettre de même rang. Un signe inconnu donne « ? ».

La durée de l'appui se mesure avec deux lectures du temps, avant et après.

**Défi** : ajouter le chiffre 5, qui s'écrit avec cinq points.

<details>
<summary>Une solution</summary>

Au démarrage, après les deux listes, ajouter **5** à la fin de `lettres` et **.....** à la fin de `codes`.

</details>

**Différence avec MicroPython** : le programme en texte écrit dans la console, sans son. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/morse-code).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons). **Voir aussi** : [Envoyer du Morse](/docs/software/blocs/projets/musique/envoyer-du-morse), qui utilise deux boutons.
