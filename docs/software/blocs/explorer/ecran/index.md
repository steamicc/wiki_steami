---
title: Écran
sidebar_position: 3
description: Dessiner des formes, écrire du texte et afficher des widgets sur l'écran de la carte STeaMi avec les blocs.
---

import TOCInline from '@theme/TOCInline';

# Écran

Les blocs d'écran sont dans <Selon vittascience="Affichage › STeaMi" makecode="Écran" />. Le même programme fonctionne sur l'écran rond de 128 pixels des V1a et V1b et sur l'écran rond de 240 pixels de la V1c.

<ChoixEditeur />

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Premier programme

<Vittascience>

Les blocs qui dessinent (**[Écran] dessiner un cercle …**, **[Écran] afficher le titre …**, **[Écran] afficher le texte …**…) préparent l'image en mémoire. **[Écran] actualiser l'écran** l'envoie à l'écran. Un programme qui dessine se termine donc toujours par ce bloc. Quelques blocs l'appellent d'eux-mêmes : **[Écran] effacer l'écran**, **[Écran] définir le fond en …**, **[Écran] contrôler le pixel …** et **[Écran] faire défiler le texte …**.

</Vittascience>

<MakeCode>

Les blocs qui dessinent (**dessiner un cercle …**, **afficher le titre …**, **afficher le texte …**…) préparent l'image en mémoire. Elle part à l'écran d'elle-même, dès que le programme fait une pause ou finit un tour de **répéter indéfiniment** : aucun bloc à ajouter. Pour la montrer plus tôt, au milieu d'un long calcul, utiliser **actualiser l'écran maintenant** (Écran › plus).

</MakeCode>

<Vittascience>

![Trois étapes, répétées indéfiniment : effacer l'écran, l'image repart de zéro ; dessiner, l'image se prépare en mémoire sans rien changer à l'écran ; actualiser l'écran, l'image apparaît.](/img/diagrams/accueil-ecran-blocs.svg)

</Vittascience>

### Si l'écran ne démarre pas

<Vittascience>

Le code produit par les blocs démarre l'écran au début du programme (`steami_screen.begin()`). Si l'écran ne répond pas, la bibliothèque écrit un message codé dans la console, et les blocs de dessin ne font plus rien, sans arrêter le programme. Les messages sont expliqués dans [Si l'écran ne démarre pas](../../../micropython/explorer/ecran/index.md#si-lécran-ne-démarre-pas).

</Vittascience>

<MakeCode>

L'écran démarre au premier bloc d'écran. S'il ne répond pas, la bibliothèque écrit un message codé dans la console, et les blocs de dessin ne font plus rien, sans arrêter le programme. Les codes sont expliqués dans [Si l'écran ne démarre pas](../../../micropython/explorer/ecran/index.md#si-lécran-ne-démarre-pas), en MicroPython.

</MakeCode>

### Si l'écran ne change pas

<Vittascience>

- Il manque **[Écran] actualiser l'écran** après les blocs qui dessinent.
- Dans **Répéter indéfiniment**, il manque **[Écran] effacer l'écran** en début de boucle : le nouveau dessin se superpose à l'ancien, et des chiffres se mélangent.

</Vittascience>

<MakeCode>

- Il manque une **pause** dans une boucle **tant que … faire** ou **répéter … fois** : l'image ne part que quand le programme s'arrête un instant.
- Dans **répéter indéfiniment**, il manque **effacer l'écran** en début de boucle : le nouveau dessin se superpose à l'ancien, et des chiffres se mélangent.

</MakeCode>

## Rafraîchir l'écran

<Vittascience>

**[Écran] actualiser l'écran** envoie toute l'image à l'écran, même si un seul point a changé. Dans **Répéter indéfiniment**, le plus simple est de refaire toute l'image à chaque tour : **[Écran] effacer l'écran**, les blocs de dessin, puis **[Écran] actualiser l'écran**, comme dans les programmes de cette catégorie.

</Vittascience>

<MakeCode>

Toute l'image part à l'écran à chaque pause, même si un seul point a changé. Dans **répéter indéfiniment**, le plus simple est de refaire toute l'image à chaque tour : **effacer l'écran**, les blocs de dessin, puis une **pause**, comme dans les programmes de cette catégorie.

</MakeCode>

## Performances

<Vittascience>

L'image de l'écran occupe 28 800 octets de mémoire vive sur une V1c, et 8 192 sur une V1a ou une V1b. Le code produit la réserve au début du programme, avec `begin()`, ce qui évite de manquer de mémoire plus tard. Le détail est dans [Performances](../../../micropython/explorer/ecran/index.md#performances).

</Vittascience>

<MakeCode>

L'image de l'écran occupe 115 200 octets de mémoire vive sur une V1c, et 8 192 sur une V1a ou une V1b. Cette place est réservée au premier bloc d'écran et sert pendant tout le programme.

</MakeCode>

## Les pages de cette catégorie

- [Dessiner](./dessiner/index.md) : coordonnées et mise à l'échelle, formes, texte et couleurs.
- [Widgets](./widgets/index.md) : mettre en page sans coordonnées, puis une page par widget : titre, valeur et barre, jauge, graphe, menu, boussole, montre, visages.

## Les pilotes des écrans

Les pilotes des écrans (GC9A01 sur la V1c, SSD1327 sur les V1a et V1b) offrent ce que les blocs n'ont pas, comme le réglage du contraste. Ils n'ont pas de bloc : voir [Pilotes SSD1327 et GC9A01](/docs/software/micropython/explorer/ecran/pilotes) en MicroPython.

**En faire un projet** : [Snake](/docs/software/blocs/projets/jeux/snake), [Dino Steam](/docs/software/blocs/projets/jeux/dino-steam).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/ecran/index.md) et [en Arduino](../../../arduino/explorer/ecran/index.md).
- [Écran en MicroPython](../../../micropython/explorer/ecran/index.md) : `steami.Screen`, les couleurs, les performances et les pilotes des écrans.
