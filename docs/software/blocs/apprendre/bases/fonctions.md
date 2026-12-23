---
title: Les fonctions
sidebar_position: 12
description: 'Donner un nom à quelques blocs.'
---

# Les fonctions

Une **fonction** range des blocs sous un nom, pour les réutiliser. Le programme principal devient court et se lit comme une liste d'actions.

Ici, `clignoter` fait clignoter la LED : trois fois en rouge, cinq fois en vert, puis une fois en bleu.

![La carte STeaMi V1c avec sa LED allumée](/img/software/io/leds-v1c.webp)

<Blocs sample="bases/fonctions" alt="Programme en blocs : au démarrage, appeler clignoter avec la couleur rouge 3 fois, vert 5 fois, puis bleu 1 fois, et écrire Fini dans la console ; définir clignoter avec les paramètres couleur et fois : répéter fois fois allumer la LED de cette couleur, attendre 200 millisecondes, l'éteindre, attendre 200 millisecondes" />

**définir clignoter** crée la fonction, sans rien exécuter. Chaque bloc **clignoter avec** l'appelle. `couleur` et `fois` sont ses **paramètres** : des valeurs données à chaque appel.

Dans l'éditeur, **définir** et ses appels sont dans la catégorie des fonctions. Le bouton **+** de **définir** ajoute un paramètre.

**Défi** : ajouter un troisième paramètre, la durée de chaque clignotement.

<details>
<summary>Une solution</summary>

Cliquer sur le **+** de **définir clignoter** et nommer le paramètre `duree`. Placer ensuite `duree` dans les deux blocs **attendre** à la place de 200, puis donner une durée à chaque appel, par exemple 200 pour le rouge et 1000 pour le bleu.

</details>

**La suite** : [Une fonction qui donne un résultat](/docs/software/blocs/apprendre/bases/fonctions-resultat)
