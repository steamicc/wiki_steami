---
title: Un dé à secouer
sidebar_position: 1
description: 'Secouer la carte lance le dé.'
---

# Un dé à secouer

Remplacer un dé par la carte : une secousse le lance.

**Matériel** : la carte seule.

## Essayer

1. Secouer la carte : des faces défilent, de plus en plus lentement.
2. Attendre la dernière : c'est le résultat.
3. Secouer de nouveau pour relancer.

<Vittascience>

Dans le simulateur de Vittascience, monter le curseur **Accéléromètre · X** au maximum, puis le ramener à 0 : c'est une secousse.

</Vittascience>

<MakeCode>

Dans le simulateur, cliquer sur **secouer**, sous la carte.

</MakeCode>

## À l'écran

<video src="/img/software/blocs/projets/de-video.webm" poster="/img/software/blocs/projets/de-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte est secouée, les faces du dé défilent, puis la dernière reste"></video>

La face du dé, avec ses points. Le nombre est aussi écrit dans la console.

## Le programme

<Blocs sample="projets/de" alt="Programme en blocs : au démarrage, dessiner la face 1 et écrire Secouer la carte ; définir dessiner avec face : effacer l'écran, afficher le titre Dé, si face est impair dessiner un cercle plein au centre, si face > 1 deux cercles dans deux coins opposés, si face > 3 deux cercles dans les deux autres coins, si face = 6 deux cercles sur les côtés ; répéter indéfiniment : si la carte est secouée, répéter 8 fois avec i de 0 à 7 : affecter à face un entier aléatoire entre 1 et 6, dessiner la face, attendre 30 fois i millisecondes, puis écrire la face dans la console ; attendre 20 millisecondes" altMakecode="Programme en blocs : au démarrage, dessiner la face 1 et écrire Secouer la carte ; quand la carte est secouée, répéter 8 fois avec i de 0 à 7 : définir face à un nombre au hasard de 1 à 6, dessiner la face, attendre 30 fois i millisecondes, puis écrire la face dans la console ; fonction dessiner avec face : effacer l'écran, afficher le titre Dé, si face est impair dessiner un cercle plein au centre, si face > 1 deux cercles dans deux coins opposés, si face > 3 deux cercles dans les deux autres coins, si face = 6 deux cercles sur les côtés" />

## Comprendre le programme

- **Comment dessiner six faces avec quatre conditions ?** Le point du centre apparaît si le nombre est **impair**. Deux coins s'ajoutent à partir de 2, les deux autres à partir de 4, et les deux côtés seulement pour 6.
- **Pourquoi le dé ralentit-il ?** Entre deux faces, le programme attend 30 × `i` millisecondes. `i` augmente à chaque tour, donc l'attente aussi.

**Défi** : truquer le dé pour que le 6 sorte plus souvent que les autres.

<details>
<summary>Une solution</summary>

Remplacer <Selon vittascience="entier aléatoire entre 1 et 6" makecode="nombre au hasard de 1 à 6" /> par <Selon vittascience="élément aléatoire de la liste" makecode="valeur au hasard de" />, avec une liste où le 6 est écrit trois fois : 1, 2, 3, 4, 5, 6, 6, 6.

</details>

**Différence avec MicroPython** : le programme en texte lance aussi deux dés et compte les totaux. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/de).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration).
