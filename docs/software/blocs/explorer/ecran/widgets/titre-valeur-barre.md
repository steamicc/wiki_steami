---
title: Titre, valeur et barre
sidebar_position: 1
description: 'Afficher une mesure avec un titre, son unité et une barre.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Titre, valeur et barre

<Blocs sample="ecran/titre-valeur-barre" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Distance, afficher la valeur distance en mm, afficher la barre distance sur 500, montrer l'image, attendre 200 millisecondes" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Distance en titre, 123 mm au centre, une barre remplie au quart en bas](/img/software/blocs/ecran-titre-valeur-barre-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Distance en titre, 117 mm au centre, une barre remplie au quart en bas](/img/software/blocs/ecran-titre-valeur-barre-v1c.webp)

</Release>
</ReleaseTabs>

<Selon vittascience="[Écran] afficher le sous-titre …" makecode="afficher le sous-titre …" /> écrit un texte en bas de l'écran, sur une ou plusieurs lignes.

<Vittascience>

**[Écran] afficher la valeur …** a une entrée facultative, **nom** : un court texte écrit en gris au-dessus de la valeur, pour dire ce qu'elle mesure. Laissée vide, rien ne s'écrit au-dessus. Son choix **position** place la valeur au centre, en haut, en bas, à droite ou à gauche.

</Vittascience>

<MakeCode>

Le **+** du bloc **afficher la valeur …** ajoute des entrées facultatives : l'**unité** ; le **nom**, un court texte écrit en gris au-dessus de la valeur, pour dire ce qu'elle mesure ; la place, au centre, en haut, en bas, sur un côté ou dans un angle ; la couleur. **afficher les valeurs avec … décimales** règle le nombre de chiffres après la virgule.

</MakeCode>

Ce programme écrit TEMP au-dessus d'une température :

<Blocs sample="ecran/premier-programme" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le titre STeaMi, afficher la valeur 21.5 en °C avec le nom TEMP, afficher le sous-titre Bonjour !, montrer l'image" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : STeaMi en titre, TEMP en petit au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/blocs/ecran-premier-programme-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi en titre, TEMP en petit au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/micropython/jumelles/ecran-premier-programme-v1c.webp)

</Release>
</ReleaseTabs>
