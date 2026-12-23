---
title: Si, sinon si, sinon
sidebar_position: 4
description: 'Une couleur de LED selon la température.'
---

# Si, sinon si, sinon

Une **condition** pose une question dont la réponse est vrai ou faux : la température dépasse-t-elle 25 °C ? le bouton est-il appuyé ? Selon la réponse, le programme exécute certains blocs ou les saute.

La LED devient bleue sous 19 °C, rouge au-dessus de 25 °C et verte entre les deux.

![La LED de la carte trois fois : bleue quand il fait froid, verte entre les deux, rouge quand il fait chaud](/img/software/micropython/bases/conditions.webp)

<Blocs sample="bases/conditions" alt="Programme en blocs : répéter indéfiniment : affecter à temperature la température du BME280, éteindre toutes les LED ; si temperature < 19 alors allumer la LED bleue et écrire Trop froid ; sinon si temperature > 25 alors allumer la LED rouge et écrire Trop chaud ; sinon allumer la LED verte et écrire Bien ; attendre 1 seconde" />

Les conditions sont lues de haut en bas, jusqu'à la première qui est vraie. **Une seule** des trois branches est exécutée à chaque tour. Le bouton **+**, en bas du bloc **si**, ajoute une branche.

Le programme éteint toutes les LED avant de choisir : sans cela, la couleur du tour précédent resterait allumée.

**Défi** : ajouter une quatrième couleur, le magenta, au-dessus de 30 °C. Le rouge et le bleu allumés ensemble le donnent.

<details>
<summary>Une solution</summary>

Ajouter une branche **sinon si temperature > 30**, avec deux blocs **[LED] allumer la LED**, rouge et bleu. Elle se place **avant** celle des 25 °C : à 32 °C, `temperature > 25` est déjà vrai, et la nouvelle branche ne servirait jamais.

</details>

**La suite** : [Et, ou, non](/docs/software/blocs/apprendre/bases/et-ou-non)
