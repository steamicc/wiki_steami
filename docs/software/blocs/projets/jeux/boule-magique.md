---
title: Une boule magique
sidebar_position: 2
description: 'Poser une question, retourner la carte, lire la réponse.'
---

# Une boule magique

Poser une question à la carte et recevoir une réponse au hasard, comme avec une boule magique.

**Matériel** : la carte seule.

## Essayer

[![La carte est d'abord posée écran vers le bas, puis retournée écran vers le haut : la réponse s'affiche. Il faut les deux positions, dans cet ordre](/img/diagrams/projet-boule-magique.svg)](pathname:///img/diagrams/projet-boule-magique.svg)

1. Penser à une question dont la réponse est oui ou non.
2. Poser la carte écran vers le bas.
3. La retourner, écran vers le haut : une réponse s'affiche.
4. Pour une autre question, recommencer à l'étape 1.

<Vittascience>

Dans le simulateur de Vittascience, le curseur **Accéléromètre · Z** retourne la carte : 1 g la met écran vers le bas, -1 g la remet à l'endroit.

</Vittascience>

<MakeCode>

Dans le simulateur, le curseur **pencher en avant ou en arrière**, sous la carte, la retourne : 180° la met écran vers le bas, 0° la remet à l'endroit.

</MakeCode>

## À l'écran

<video src="/img/software/blocs/projets/boule-magique-video.webm" poster="/img/software/blocs/projets/boule-magique-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte est retournée écran vers le bas, puis redressée, et une réponse s'écrit au centre, trois fois de suite"></video>

Au démarrage, « Retourne-moi ». Ensuite, la réponse tirée au hasard, au centre.

## Le programme

<Blocs sample="projets/boule-magique" alt="Programme en blocs : au démarrage, affecter à reponses une liste de six réponses et à retournee la valeur faux, afficher Une question ? et Retourne-moi ; répéter indéfiniment : affecter à position l'orientation de la carte ; si l'écran est vers le bas alors affecter à retournee la valeur vrai ; sinon si l'écran est vers le haut et retournee alors affecter à retournee la valeur faux, tirer une réponse au hasard dans la liste, l'écrire dans la console et l'afficher ; attendre 50 millisecondes" altMakecode="Programme en blocs : au démarrage, définir reponses à un tableau de six réponses, afficher Une question ? et Retourne-moi ; quand la carte est écran vers le bas, définir retournee à vrai ; quand la carte est écran vers le haut, si retournee alors définir retournee à faux, tirer une réponse au hasard dans le tableau, l'écrire dans la console et l'afficher" />

## Comprendre le programme

- **Comment la carte sait-elle qu'elle est retournée ?** L'accéléromètre sent la pesanteur, donc où est le bas. Il donne une position : <Selon vittascience="SCREEN_DOWN" makecode="écran vers le bas" /> ou <Selon vittascience="SCREEN_UP" makecode="écran vers le haut" />.
- **À quoi sert la variable `retournee` ?** Elle se souvient que l'écran a été vers le bas. Sans elle, une carte qui se retrouve écran vers le haut, même sans avoir été retournée, donnerait une réponse.
- **D'où vient la réponse ?** Le programme en tire une au hasard dans une liste. La carte ne connaît pas la question !

**Défi** : écrire ses propres réponses, et en ajouter deux.

<details>
<summary>Une solution</summary>

Changer les textes de <Selon vittascience="liste avec les éléments" makecode="tableau de" />, puis cliquer deux fois sur son **+** et placer un texte dans chaque nouvel emplacement. Garder des réponses courtes, pour qu'elles tiennent sur l'écran rond.

</details>

**Différence avec MicroPython** : le programme en texte dessine le triangle bleu, et la réponse y apparaît peu à peu. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/boule-magique).

**Pour comprendre** : [Orientation de la carte](/docs/software/blocs/explorer/mouvement/orientation).
