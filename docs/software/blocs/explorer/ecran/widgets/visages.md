---
title: Visages
sidebar_position: 7
description: 'Afficher un visage content, triste ou surpris, un cœur, une coche ou une croix.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Visages

Le bloc **[Écran] afficher le visage …** a seize choix : treize visages (content, triste, surpris, endormi, en colère, amoureux, neutre, clin d'œil, rieur, langue tirée, perplexe, lunettes de soleil et tête de mort) et trois signes (coche, croix et cœur). La taille est **grand**, ou **petit** pour laisser la place à un titre et à un sous-titre.

![Les seize dessins du bloc, huit par ligne : content, triste, surpris, endormi, en colère, amoureux aux yeux en cœur, tête de mort et neutre, puis clin d'œil, rieur, langue tirée, perplexe, lunettes de soleil, coche, croix et cœur](/img/software/micropython/visages.webp)

<Blocs sample="ecran/visages" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le visage content en taille grand, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un visage souriant presque blanc](/img/software/blocs/ecran-visage-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un visage souriant jaune](/img/software/blocs/ecran-visage-v1c.webp)

</Release>
</ReleaseTabs>

Le bloc **[Écran] afficher le dessin …** affiche un dessin personnel de 8 × 8 pixels, à modifier d'un clic sur le dessin.
