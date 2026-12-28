---
title: Sept secondes, pile
sidebar_position: 3
description: 'Arrêter le chronomètre à sept secondes, sans le voir.'
---

<!-- cspell:ignore duree ecart -->

# Sept secondes, pile

Compter sept secondes dans sa tête, sans montre. La carte mesure le temps réel et donne l'écart.

**Matériel** : la carte seule.

## Essayer

[![Le premier appui sur le bouton A démarre la mesure, le second l'arrête : ici, 6,3 secondes. La cible est à 7 secondes, l'écart est donc de 0,7 seconde](/img/diagrams/projet-sept-secondes.svg)](pathname:///img/diagrams/projet-sept-secondes.svg)

1. Appuyer sur le **bouton A** : le temps démarre.
2. Compter sept secondes dans sa tête, sans regarder l'heure.
3. Appuyer de nouveau sur le **bouton A**, puis lire le temps réel.

## À l'écran

<video src="/img/software/blocs/projets/sept-secondes-video.webm" poster="/img/software/blocs/projets/sept-secondes-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un premier essai de 6,12 secondes, trop court, puis un second de 7,13 secondes, trop long de peu"></video>

Le temps réel, en secondes, et un commentaire : « Trop court », « Trop long » ou, très rarement, « Pile ! ». L'écart avec sept secondes est écrit dans la console.

## Le programme

<Blocs sample="projets/sept-secondes" alt="Programme en blocs : au démarrage, afficher 7 secondes et A : partir ; répéter indéfiniment : si le bouton A a été appuyé, noter l'instant dans debut, afficher Compte... et A : stop, répéter jusqu'à ce que le bouton A ait été appuyé attendre 5 millisecondes, affecter à duree les millisecondes entre debut et maintenant divisées par 1000, affecter à ecart la valeur absolue de duree moins 7, les écrire dans la console, afficher Pile ! si ecart < 0.005, sinon Trop court si duree < 7, sinon Trop long, puis la durée arrondie avec 2 décimales et A : rejouer ; attendre 20 millisecondes" />

## Comprendre le programme

- **Comment mesurer une durée ?** Le programme note l'instant du premier appui dans `debut`. Au second, <Selon vittascience="millisecondes entre le début et la fin" makecode="temps depuis le démarrage (ms) - debut" /> donne la durée. La diviser par 1000 la convertit en secondes.
- **Comment attend-il le second appui ?** Avec <Selon vittascience="répéter jusqu'à" makecode="tant que" /> : la boucle tourne tant que le bouton n'est pas appuyé.
- **À quoi sert la valeur absolue ?** À retirer le signe. Une seconde trop tôt donne −1, une seconde trop tard donne +1 : dans les deux cas, l'écart est de 1 seconde.

**Défi** : afficher « Bravo ! » quand l'écart est de moins de 0,3 seconde.

<details>
<summary>Une solution</summary>

La première condition, **ecart < 0.005**, affiche « Pile ! ». Remplacer 0.005 par 0.3, et « Pile ! » par « Bravo ! ». Les deux autres messages ne changent pas.

</details>

**Différence avec MicroPython** : le programme en texte garde aussi le meilleur essai. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/sept-secondes).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
