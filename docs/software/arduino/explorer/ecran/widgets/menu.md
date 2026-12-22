---
title: Menu
sidebar_position: 4
description: 'Afficher une liste et y choisir une ligne avec les boutons.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Menu

`menu()` affiche une liste dans laquelle le D-PAD déplace la sélection :

```cpp file=.external/arduino-steami-sample/examples/ecran/menu/menu.ino

```

<EssayerExemple id="ecran/menu" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Menu en titre, Température surligné avec une flèche, puis Humidité, Pression et Boussole](/img/software/arduino/jumelles/ecran-menu-v1c.webp)

</Release>
</ReleaseTabs>

`menu(ELEMENTS, choix)` écrit les éléments un par ligne, centrés, en gris ; l'élément sélectionné s'écrit en blanc, précédé de `>`, sur une barre gris foncé dont les bouts suivent le cercle. L'écran de 128 pixels montre 5 lignes, celui de 240 en montre 6 : une liste plus longue défile pour garder la sélection visible. Un élément trop large est coupé.

Le programme ne teste pas les bornes : `menu()` ramène l'indice dans la liste et le renvoie, `-1` devenant le dernier élément et le nombre d'éléments le premier. D'où l'affectation du programme, qui range l'indice corrigé dans `choix` à chaque tour. Garder l'indice dans un `int` : avec un `unsigned`, un `long` ou un `size_t`, le compilateur choisit l'autre forme de `menu()`, `menu(tableau, n, indice)`, qui prend le nombre d'éléments en deuxième argument, et le menu se trompe. Un troisième argument change la couleur de l'élément sélectionné.

`menu()` ne fait que déplacer la sélection : pour ouvrir l'élément choisi, tester `choix` quand un autre bouton, par exemple A, est appuyé. Exemples à essayer : [ScreenMenu](../../../reference/exemples/steami-board/ecran/menu.md), et [Une station météo](/docs/software/arduino/projets/instruments/weather-station), qui réunit plusieurs widgets sur quatre pages que le D-PAD fait défiler.
