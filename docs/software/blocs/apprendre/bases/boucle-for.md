---
title: Compter avec une boucle
sidebar_position: 6
description: 'Un compte à rebours.'
---

# Compter avec une boucle

Une **boucle** répète des blocs sans les recopier. **compter avec** convient quand le nombre de tours est connu d'avance, [**répéter tant que**](/docs/software/blocs/apprendre/bases/boucle-while) quand il dépend de ce qui se passe.

La variable `nombre` vaut 5, puis 4, 3, 2 et 1 : un compte à rebours.

![Écran rond de la carte : Départ dans, puis le nombre 3 en grand](/img/software/micropython/bases/boucle-for.webp)

<Blocs sample="bases/boucle-for" alt="Programme en blocs : au démarrage, compter avec nombre de 5 à 0 par pas de -1 : écrire nombre dans la console, effacer l'écran, afficher le titre Départ dans et la valeur nombre, actualiser l'écran, attendre 1 seconde ; ensuite afficher Partez !, l'écrire dans la console et jouer 880 Hz pendant 500 ms" />

**compter avec nombre de 5 à 0 par pas de -1** part de 5 et avance de -1. La valeur d'arrêt, 0, n'est **jamais** atteinte : la boucle s'arrête juste avant, à 1.

Quand la valeur ne sert pas dans la boucle, le bloc **répéter 10 fois** suffit.

**Défi** : faire entendre un bip court à chaque nombre.

<details>
<summary>Une solution</summary>

Ajouter **[Buzzer STeaMi] jouer 440 Hz pendant 100 ms** **dans** la boucle, juste avant **attendre 1 seconde(s)**.

</details>

**La suite** : [Répéter tant que](/docs/software/blocs/apprendre/bases/boucle-while)
