---
title: Le texte
sidebar_position: 3
description: "Écrire du texte sur l'écran, où l'on veut et à la taille voulue."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Le texte

<Blocs sample="ecran/texte" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le texte Bonjour en x 40 y 60" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Bonjour écrit en blanc, à gauche du centre](/img/software/blocs/ecran-texte-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Bonjour écrit en blanc, à gauche du centre](/img/software/blocs/ecran-texte-v1c.webp)

</Release>
</ReleaseTabs>

Les blocs **[Écran] largeur du texte … (pixels)** et **[Écran] hauteur du texte … (pixels)** donnent la place que prend un texte, pour le centrer. **[Écran] centre (x, y)** donne le centre de l'écran, et **[Écran] largeur (pixels)** ses dimensions, avec les choix hauteur, rayon, caractères par ligne et x ou y du centre.

D'autres blocs écrivent un texte : **[Écran] afficher le texte … position …** à une position nommée (centre, haut, bas droite…), **[Écran] afficher le texte … au pixel x … y …** en vrais pixels, et **[Écran] faire défiler le texte …** qui le fait défiler sur l'écran.
