---
title: Une boule magique
sidebar_position: 2
description: 'Poser une question, retourner la carte, lire la réponse.'
---

# Une boule magique

Penser à une question dont la réponse est oui ou non. Poser la carte écran vers le bas, puis la retourner : une réponse s'affiche.

Dans le simulateur de Vittascience, monter le curseur **Accéléromètre · Z** à 1 g retourne la carte, écran vers le bas ; le ramener à -1 g la remet à l'endroit.

![Écran rond de la carte : La boule dit, puis une réponse au centre](/img/software/blocs/projets/boule-magique.webp)

<Blocs sample="projets/boule-magique" alt="Programme en blocs : au démarrage, affecter à reponses une liste de six réponses et à retournee la valeur faux, afficher Une question ? et Retourne-moi ; répéter indéfiniment : affecter à position l'orientation de la carte ; si position = SCREEN_DOWN alors affecter à retournee la valeur vrai ; sinon si position = SCREEN_UP et retournee alors affecter à retournee la valeur faux, tirer une réponse au hasard dans la liste, l'écrire dans la console et l'afficher ; attendre 50 millisecondes" />

**[ISM330DL] orientation de la carte** donne un mot : `SCREEN_DOWN` écran vers le bas, `SCREEN_UP` écran vers le haut.

Le programme attend l'un, **puis** l'autre. La variable `retournee` se souvient de la première position : sans elle, une carte simplement posée écran vers le haut répondrait sans arrêt.

**Défi** : écrire ses propres réponses, et en ajouter deux.

<details>
<summary>Une solution</summary>

Changer les textes de **liste avec les éléments**, puis cliquer deux fois sur son **+** et placer un texte dans chaque nouvel emplacement. Garder des réponses courtes, pour qu'elles tiennent sur l'écran rond.

</details>

**Différence avec MicroPython** : le programme en texte dessine le triangle bleu, et la réponse y apparaît peu à peu. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/boule-magique).

**Pour comprendre** : [Orientation de la carte](/docs/software/blocs/explorer/mouvement/orientation).
