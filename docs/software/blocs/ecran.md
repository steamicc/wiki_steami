---
title: Écran
sidebar_position: 6
description: Dessiner des formes, écrire du texte et afficher des widgets sur l'écran de la carte STeaMi avec les blocs.
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Écran

Les blocs d'écran sont dans **Affichage › STeaMi**. Le même programme fonctionne sur l'écran rond de 128 pixels des V1a et V1b et sur l'écran rond de 240 pixels de la V1c.

<TOCInline toc={toc} />

## Premier programme

Les blocs qui dessinent (**tracer un cercle**, **dessiner le titre**…) préparent l'image en mémoire. **actualiser l'écran** l'envoie à l'écran. Un programme qui dessine se termine donc toujours par ce bloc. Quelques blocs l'appellent d'eux-mêmes : **afficher le texte**, **effacer l'écran**, **remplir l'écran**, **tracer une ligne** et **mettre le pixel**.

### Si l'écran ne démarre pas

Le code produit par les blocs démarre l'écran au début du programme (`steami_screen.begin()`). Si l'écran ne répond pas, la bibliothèque écrit un message codé dans la console, et les blocs de dessin ne font plus rien, sans arrêter le programme. Les messages sont expliqués dans [Si l'écran ne démarre pas](../micropython/ecran.md#si-lécran-ne-démarre-pas).

### Si l'écran ne change pas

- Il manque **actualiser l'écran** après les blocs qui dessinent.
- Dans **Répéter indéfiniment**, il manque **effacer l'écran** en début de boucle : le nouveau dessin se superpose à l'ancien, et des chiffres se mélangent.

## Coordonnées et mise à l'échelle

Les positions et les tailles se donnent dans un repère de 128 × 128, quelle que soit la carte : x de 0 (à gauche) à 127 (à droite), y de 0 (en haut) à 127 (en bas). Le point (64, 64) est le centre. Le code produit passe chaque valeur par `steami_screen.u()`, qui la convertit en pixels de l'écran : sur la V1c, de 240 pixels, le dessin garde la même place.

Le bloc **écrire le texte … (pixels de l'écran)** et le bloc **convertir … du repère 128 en pixels de l'écran** travaillent, eux, en vrais pixels.

### Les formes

<Blocs sample="ecran/formes" alt="Programme en blocs : au démarrage, effacer l'écran, tracer un cercle en x 64 y 64 de rayon 40, tracer un rectangle en x 34 y 34 de largeur 60 et hauteur 60, tracer une ligne de (24, 64) à (104, 64), dessiner un triangle (64, 24), (29, 84), (99, 84) vide, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cercle, un carré, une ligne horizontale et un triangle, centrés, en blanc](/img/software/blocs/ecran-formes-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cercle, un carré, une ligne horizontale et un triangle, centrés, en blanc](/img/software/blocs/ecran-formes-v1c.png)

</Release>
</ReleaseTabs>

D'autres blocs tracent un arc et mettent un pixel à l'état allumé ou éteint.

## Le texte

<Blocs sample="ecran/texte" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le texte Bonjour en x 40 y 60" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Bonjour écrit en blanc, à gauche du centre](/img/software/blocs/ecran-texte-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Bonjour écrit en blanc, à gauche du centre](/img/software/blocs/ecran-texte-v1c.png)

</Release>
</ReleaseTabs>

Les blocs **largeur du texte** et **hauteur du texte** donnent la place que prend un texte, pour le centrer. **centre de l'écran** et **largeur de l'écran** donnent les dimensions de l'écran.

## Les couleurs

Les blocs de dessin ont une entrée **couleur** : **afficher le texte**, **écrire le texte** (en pixels de l'écran ou à une position nommée), **tracer une ligne**, **tracer un cercle**, **tracer un rectangle**, **dessiner un triangle**, **dessiner la valeur** et **dessiner une jauge**. Sans couleur, ils dessinent en blanc.

Deux blocs donnent une couleur, à brancher dans cette entrée ou à ranger dans une variable :

- **couleur …** : une des couleurs nommées, blanc, gris clair, gris, gris foncé, noir, rouge, vert, bleu ou jaune ;
- **couleur rouge … vert … bleu …** : une couleur quelconque, chaque composante de 0 à 255.

Sur l'écran de la V1c, la couleur s'affiche telle quelle, ou comme la plus proche de sa palette de 16 couleurs (voir [Les couleurs en MicroPython](../micropython/ecran.md#les-couleurs)). Sur l'écran en niveaux de gris de la V1a et de la V1b, chaque couleur devient un gris d'après sa luminosité : le jaune donne un gris clair, le bleu un gris foncé. Le même programme tourne ainsi sur les trois releases.

**remplir l'écran** choisit un fond blanc ou noir, et **mettre le pixel** allume (blanc) ou éteint (noir) un point. Pour un fond de couleur, tracer un rectangle plein de la taille de l'écran.

## Mettre en page avec Screen

Les blocs **dessiner le titre**, **dessiner la valeur**, **dessiner le sous-titre** et les widgets placent eux-mêmes le texte sur l'écran, sans coordonnées à calculer : le titre en haut, la valeur au centre, le sous-titre en bas. Ils s'adaptent à l'écran rond de la V1c comme à l'écran carré des V1a et V1b.

## Les widgets

Les widgets dessinent en un bloc un élément complet, placé pour l'écran de la carte.

### Titre, valeur et barre

<Blocs sample="ecran/titre-valeur-barre" alt="Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Distance, dessiner la valeur distance en mm, dessiner une barre distance sur 500, actualiser l'écran, attendre 200 millisecondes" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Distance en titre, 123 mm au centre, une barre remplie au quart en bas](/img/software/blocs/ecran-titre-valeur-barre-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Distance en titre, 117 mm au centre, une barre remplie au quart en bas](/img/software/blocs/ecran-titre-valeur-barre-v1c.png)

</Release>
</ReleaseTabs>

**dessiner le sous-titre** écrit un texte en bas de l'écran, sur une ou plusieurs lignes.

**dessiner la valeur** a une entrée facultative, **étiquette** : un court texte écrit en gris au-dessus de la valeur, pour dire ce qu'elle mesure. Laissée vide, rien ne s'écrit au-dessus. Ce programme écrit TEMP au-dessus d'une température :

<Blocs sample="ecran/premier-programme" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner le titre STeaMi, dessiner la valeur 21.5 en °C étiquette TEMP, dessiner le sous-titre Bonjour !, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : STeaMi en titre, TEMP en petit au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/blocs/ecran-premier-programme-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi en titre, TEMP en petit au-dessus de 21.5 °C au centre, Bonjour ! en gris en bas](/img/software/micropython/jumelles/ecran-premier-programme-v1c.png)

</Release>
</ReleaseTabs>

### Jauge

<Blocs sample="ecran/jauge" alt="Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Humidité, dessiner une jauge de l'humidité arrondie de 0 à 100, actualiser l'écran, attendre 1 seconde" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Humidite en titre, un arc de jauge gris clair rempli au quart, de 0 à 100](/img/software/blocs/ecran-jauge-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Humidité en titre, un arc de jauge gris clair rempli au quart, de 0 à 100](/img/software/blocs/ecran-jauge-v1c.png)

</Release>
</ReleaseTabs>

### Graphe

<Blocs sample="ecran/graphe" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner le titre Graphe, dessiner le graphique de la liste 10, 20, 15, 30, 25, 40 de 0 à 50, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Graphe en titre, la dernière valeur 40, une courbe qui monte de 10 à 40 sur des axes gradués 0, 25 et 50](/img/software/blocs/ecran-graphe-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Graphe en titre, la dernière valeur 40, une courbe qui monte de 10 à 40 sur des axes gradués 0, 25 et 50](/img/software/blocs/ecran-graphe-v1c.png)

</Release>
</ReleaseTabs>

### Menu

Le rang choisi commence à 1 :

<Blocs sample="ecran/menu" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner le titre Menu, dessiner le menu de la liste Mesurer, Afficher, Quitter avec le rang 2 choisi, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Menu en titre, puis Mesurer, Afficher surligné en gris avec une flèche, et Quitter](/img/software/blocs/ecran-menu-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Menu en titre, puis Mesurer, Afficher surligné en gris avec une flèche, et Quitter](/img/software/blocs/ecran-menu-v1c.png)

</Release>
</ReleaseTabs>

### Boussole

**dessiner une boussole au cap …** dessine une rose des vents : voir [Boussole](./capteurs/boussole.md).

### Montre

<Blocs sample="ecran/montre" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner une horloge à 10 h 10 min 30 s, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cadran avec 12, 3, 6 et 9, les aiguilles grises à 10 h 10 et la trotteuse sur 6](/img/software/blocs/ecran-montre-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cadran avec 12, 3, 6 et 9, les aiguilles grises à 10 h 10 et la trotteuse sur 6](/img/software/blocs/ecran-montre-v1c.png)

</Release>
</ReleaseTabs>

### Visages

Six expressions : heureux, triste, surpris, endormi, en colère et amoureux, en taille normale ou compacte (pour laisser la place à un titre et un sous-titre).

<Blocs sample="ecran/visages" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner un visage heureux taille normale, actualiser l'écran" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un visage souriant en gros pixels presque blancs](/img/software/blocs/ecran-visage-v1b.png)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un visage souriant en gros pixels jaunes](/img/software/blocs/ecran-visage-v1c.png)

</Release>
</ReleaseTabs>

## Rafraîchir l'écran

**actualiser l'écran** envoie toute l'image à l'écran, même si un seul point a changé. Dans **Répéter indéfiniment**, le plus simple est de refaire toute l'image à chaque tour : **effacer l'écran**, les blocs de dessin, puis **actualiser l'écran**, comme dans les programmes de cette page.

## Performances

L'image de l'écran occupe 28 800 octets de mémoire vive sur une V1c, et 8 192 sur une V1a ou une V1b. Le code produit la réserve au début du programme, avec `begin()`, ce qui évite de manquer de mémoire plus tard. Le détail est dans [Performances](../micropython/ecran.md#performances).

## Avec les drivers SSD1327 et GC9A01

Les pilotes des écrans (SSD1327 sur les V1a et V1b, GC9A01 sur la V1c) offrent ce que les blocs n'ont pas, comme le réglage du contraste. Ils n'ont pas de bloc : voir [Avec les drivers SSD1327 et GC9A01](../micropython/ecran.md#avec-les-drivers-ssd1327-et-gc9a01).

## Voir aussi

- La même page [en MicroPython](../micropython/ecran.md) et [en Arduino](../arduino/ecran.md).
- [Écran en MicroPython](../micropython/ecran.md) : `steami.Screen`, les couleurs, les performances et les pilotes des écrans.
