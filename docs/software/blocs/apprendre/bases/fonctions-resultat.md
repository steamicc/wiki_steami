---
title: 'Une fonction qui donne un résultat'
sidebar_position: 13
description: 'Convertir des degrés.'
---

<!-- cspell:ignore fahrenheit celsius -->

# Une fonction qui donne un résultat

Une fonction peut **renvoyer** une valeur, comme une question à laquelle elle répond. Celle-ci reçoit une température en degrés Celsius et la rend en degrés Fahrenheit, l'unité des États-Unis.

![Écran rond de la carte : Fahrenheit, 68 F en grand et 20 C en bas](/img/software/blocs/ecrans/fahrenheit.webp)

<Blocs sample="bases/fonctions-resultat" alt="Programme en blocs : définir en_fahrenheit avec celsius, retour celsius × 1.8 + 32 ; répéter indéfiniment : affecter à celsius la température, à fahrenheit le résultat de en_fahrenheit, écrire les deux dans la console, effacer l'écran, afficher le titre Fahrenheit, la valeur en F et le sous-titre en C, attendre 1 seconde" />

<Vittascience>

Le bloc **définir** a un emplacement **retour** : ce qu'il contient est la réponse de la fonction. Un appel qui donne un résultat est un bloc arrondi. Il se place là où l'on attend une valeur, ici dans **affecter à fahrenheit**.

</Vittascience>

<MakeCode>

Le bloc **retourner**, dans la fonction, contient sa réponse. Un appel qui donne un résultat est un bloc arrondi. Il se place là où l'on attend une valeur, ici dans **définir fahrenheit à**.

</MakeCode>

**Défi** : ajouter une seconde fonction, qui rend la température en kelvins : celsius + 273.15.

<details>
<summary>Une solution</summary>

<Vittascience>

Prendre un bloc **définir … retour**, le nommer `en_kelvin`, lui ajouter le paramètre `celsius` et placer **celsius + 273.15** dans **retour**. L'appeler ensuite dans un bloc **écrire dans la console**.

</Vittascience>

<MakeCode>

Dans **Fonctions**, créer la fonction `en_kelvin` avec un paramètre de type nombre, `celsius`. Y placer un bloc **retourner** qui contient **celsius + 273.15**. L'appeler ensuite dans un bloc **envoyer le texte**.

</MakeCode>

</details>

**La suite** : [Mini-projet : rouge ou bleu ?](/docs/software/blocs/apprendre/bases/mini-projet)
