---
title: 'Un tour de magie'
sidebar_position: 4
description: 'Un aimant caché commande la carte.'
---

# Un tour de magie

Un camarade passe la main au-dessus du chapeau : rien. Le magicien passe la sienne, un petit aimant caché entre les doigts : un visage sort du chapeau. Garder l'aimant loin des cartes bancaires.

![Écran rond de la carte : un visage jaune sort d'un chapeau gris au ruban rouge](/img/software/blocs/ecrans/magie.webp)

<Blocs sample="projets/tour-de-magie" alt="Programme en blocs : définir dessiner avec hauteur : un cercle jaune et ses deux yeux, placés selon la hauteur, puis le chapeau par-dessus ; au démarrage, faire la moyenne de 20 mesures de la force totale du magnétomètre dans repos, affecter à sorti faux et dessiner le chapeau seul ; répéter indéfiniment : affecter à aimant valeur absolue de la force moins repos > 40 ; si aimant et non sorti, faire monter le visage avec une note de plus en plus aiguë ; si sorti et non aimant, le cacher ; attendre 50 millisecondes" />

La Terre a son propre champ magnétique, et un meuble en fer le change. Le programme mesure donc le champ **sans** aimant au démarrage, puis surveille l'écart. Lancer le programme avant de sortir l'aimant.

Le chapeau est dessiné après le visage : il le cache quand la hauteur est faible.

**Défi** : rendre le tour plus facile, avec un aimant plus faible.

<details>
<summary>Une solution</summary>

Baisser le seuil, 40, par exemple à 20. Trop bas, un simple objet en fer déclencherait le tour.

</details>

**Différence avec MicroPython** : le visage du programme en texte sourit. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/tour-de-magie).

**Pour comprendre** : [Boussole](/docs/software/blocs/explorer/mouvement/boussole).
