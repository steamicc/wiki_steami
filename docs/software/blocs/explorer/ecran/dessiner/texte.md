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

<Vittascience>

Les blocs **[Écran] largeur du texte … (pixels)** et **[Écran] hauteur du texte … (pixels)** donnent la place que prend un texte, pour le centrer. **[Écran] centre (x, y)** donne le centre de l'écran, et **[Écran] largeur (pixels)** ses dimensions, avec les choix hauteur, rayon, caractères par ligne et x ou y du centre.

D'autres blocs écrivent un texte : **[Écran] afficher le texte … position …** à une position nommée (centre, haut, bas droite…), **[Écran] afficher le texte … au pixel x … y …** en vrais pixels, et **[Écran] faire défiler le texte …** qui le fait défiler sur l'écran.

</Vittascience>

<MakeCode>

**largeur du texte … taille …** et **hauteur d'un texte de taille …** donnent la place que prend un texte, en pixels, pour le centrer. **… de l'écran** donne les dimensions de l'écran, avec les choix largeur, hauteur, rayon, lettres par ligne et x ou y du centre.

D'autres blocs écrivent un texte. Le **+** de **afficher le texte …** choisit une place nommée (au centre, en haut, en bas à droite…), une taille et une couleur. Celui de **afficher le texte … à la position x … y …** choisit entre la grille de 128 et les vrais pixels. **faire défiler le texte …** fait passer le texte de droite à gauche.

</MakeCode>
