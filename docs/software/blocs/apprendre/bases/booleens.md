---
title: Vrai ou faux
sidebar_position: 2
description: 'Retenir un état allumé ou éteint.'
---

<!-- cspell:ignore allumee -->

# Vrai ou faux

Une variable peut ne garder qu'un oui ou un non : **vrai** ou **faux**. Ici, `allumee` retient l'état de la LED, et chaque appui sur A l'inverse.

![La LED de la carte allumée en vert, entre la croix et les boutons A, B et MENU](/img/software/micropython/bases/booleens.webp)

<Blocs sample="bases/booleens" alt="Programme en blocs : allumee part de faux ; répéter indéfiniment : si le bouton A a été appuyé, affecter à allumee la valeur non allumee et l'écrire dans la console ; si allumee alors allumer la LED verte, sinon l'éteindre ; attendre 50 millisecondes" altMakecode="Programme en blocs : quand le bouton A est appuyé, définir allumee à non allumee et l'écrire dans la console ; répéter indéfiniment : si allumee alors allumer la LED verte, sinon l'éteindre ; attendre 50 millisecondes" />

**non allumee** donne le contraire de `allumee`. Le même bouton sert donc à allumer et à éteindre, comme un interrupteur.

<MakeCode>

Aucun bloc ne donne la première valeur : une variable de ce genre vaut faux au début du programme.

</MakeCode>

Le bloc **si** accepte directement `allumee` : la variable est déjà une réponse par vrai ou faux.

**Défi** : ajouter le bouton B, qui éteint toujours la LED.

<details>
<summary>Une solution</summary>

<Vittascience>

Avant le second **si**, ajouter un bloc **si le bouton B a été appuyé**, qui contient **affecter à allumee la valeur faux**.

</Vittascience>

<MakeCode>

Ajouter un bloc **quand le bouton B est appuyé**, qui contient **définir allumee à faux**.

</MakeCode>

</details>

**La suite** : [Le hasard](/docs/software/blocs/apprendre/bases/hasard)
