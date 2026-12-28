---
title: Graphe
sidebar_position: 3
description: "Tracer la courbe des dernières mesures sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Graphe

<Blocs sample="ecran/graphe" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le titre Graphe, afficher le graphique de la liste 10, 20, 15, 30, 25, 40 avec min 0 et max 50, montrer l'image" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Graphe en titre, la dernière valeur 40, une courbe qui monte de 10 à 40 sur des axes gradués 0, 25 et 50](/img/software/blocs/ecran-graphe-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Graphe en titre, la dernière valeur 40, une courbe qui monte de 10 à 40 sur des axes gradués 0, 25 et 50](/img/software/blocs/ecran-graphe-v1c.webp)

</Release>
</ReleaseTabs>

<MakeCode>

Pour suivre une mesure en direct, **ajouter … au graphique de … à …** place une valeur de plus à droite de la courbe et garde les 60 dernières. **vider le graphique** recommence une courbe.

</MakeCode>
