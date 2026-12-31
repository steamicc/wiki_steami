---
title: Compter avec une boucle
sidebar_position: 6
description: 'Un compte à rebours.'
---

# Compter avec une boucle

Une **boucle** répète des blocs sans les recopier.

<Vittascience>

**compter avec** convient quand le nombre de tours est connu d'avance, [**répéter tant que**](/docs/software/blocs/apprendre/bases/boucle-while) quand il dépend de ce qui se passe.

</Vittascience>

<MakeCode>

**pour index variant de 0 à 4** convient pour compter de 1 en 1, à partir de 0. Pour compter à l'envers ou par pas de 10, il faut le bloc **tant que** : c'est celui de ce programme.

</MakeCode>

La variable `nombre` vaut 5, puis 4, 3, 2 et 1 : un compte à rebours.

![Écran rond de la carte : Départ dans, puis le nombre 3 en grand](/img/software/micropython/bases/boucle-for.webp)

<Blocs sample="bases/boucle-for" alt="Programme en blocs : au démarrage, une boucle où nombre va de 5 à 1 : écrire nombre dans la console, effacer l'écran, afficher le titre Départ dans et la valeur nombre, attendre 1 seconde ; ensuite afficher Partez !, l'écrire dans la console et jouer 880 Hz pendant 500 ms, puis attendre 1 seconde" />

<Vittascience>

**compter avec nombre de 5 à 0 par pas de -1** part de 5 et avance de -1. La valeur d'arrêt, 0, n'est **jamais** atteinte : la boucle s'arrête juste avant, à 1.

</Vittascience>

<MakeCode>

Trois blocs se partagent le travail :

- **définir nombre à 5**, avant la boucle, donne le départ ;
- **tant que nombre > 0** répète les blocs tant que la condition est vraie. Quand `nombre` vaut 0, la boucle s'arrête sans l'afficher ;
- **modifier nombre de -1**, à la fin de la boucle, passe au nombre suivant. Sans lui, la boucle serait sans fin.

</MakeCode>

Quand la valeur ne sert pas dans la boucle, le bloc **répéter 10 fois** suffit.

**Défi** : faire entendre un bip court à chaque nombre.

<details>
<summary>Une solution</summary>

Ajouter <Selon vittascience="[Buzzer STeaMi] jouer 440 Hz pendant 100 ms" makecode="jouer 440 Hz pendant 100 ms" /> **dans** la boucle, juste avant la pause d'une seconde.

</details>

**La suite** : [Répéter tant que](/docs/software/blocs/apprendre/bases/boucle-while)
