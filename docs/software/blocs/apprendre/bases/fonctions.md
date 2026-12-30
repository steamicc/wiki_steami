---
title: Les fonctions
sidebar_position: 12
description: 'Donner un nom à quelques blocs.'
---

# Les fonctions

Une **fonction** range des blocs sous un nom, pour les réutiliser. Le programme principal devient court et se lit comme une liste d'actions.

Ici, `clignoter` fait clignoter la LED : trois fois en rouge, cinq fois en vert, puis une fois en bleu.

![La LED de la carte STeaMi V1c allumée en vert](/img/software/micropython/bases/booleens.webp)

<Blocs sample="bases/fonctions" alt="Programme en blocs : au démarrage, appeler clignoter avec la couleur rouge 3 fois, vert 5 fois, puis bleu 1 fois, et écrire Fini dans la console ; définir clignoter avec les paramètres couleur et fois : répéter fois fois allumer la LED de cette couleur, attendre 200 millisecondes, l'éteindre, attendre 200 millisecondes" />

<Selon vittascience="définir clignoter" makecode="fonction clignoter" /> crée la fonction, sans rien exécuter. Chaque bloc <Selon vittascience="clignoter avec" makecode="appel clignoter" /> l'exécute. `couleur` et `fois` sont ses **paramètres** : des valeurs données à chaque appel.

<Vittascience>

Dans l'éditeur, **définir** et ses appels sont dans la catégorie des fonctions. Le bouton **+** de **définir** ajoute un paramètre.

</Vittascience>

<MakeCode>

Dans l'éditeur, ces blocs sont dans **Fonctions**, sous **Avancé**. Les paramètres se choisissent en créant la fonction ; ensuite, un clic droit sur le bloc **fonction** permet de la modifier. Pour utiliser un paramètre, faire glisser son nom depuis la première ligne de la fonction.

Le bloc **lumière rouge** (LED) est une couleur à donner à une fonction. **mettre la LED, couleur, à ON** allume celle que la fonction a reçue.

</MakeCode>

**Défi** : ajouter un troisième paramètre, la durée de chaque clignotement.

<details>
<summary>Une solution</summary>

<Vittascience>

Cliquer sur le **+** de **définir clignoter** et nommer le paramètre `duree`.

</Vittascience>

<MakeCode>

Faire un clic droit sur **fonction clignoter**, choisir de la modifier, puis ajouter un paramètre de type nombre et le nommer `duree`.

</MakeCode>

Placer ensuite `duree` dans les deux pauses de la fonction, à la place de 200, puis donner une durée à chaque appel, par exemple 200 pour le rouge et 1000 pour le bleu.

</details>

**La suite** : [Une fonction qui donne un résultat](/docs/software/blocs/apprendre/bases/fonctions-resultat)
