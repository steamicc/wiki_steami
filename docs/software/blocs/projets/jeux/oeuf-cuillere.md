---
title: "La course à l'œuf"
sidebar_position: 9
description: "Avancer sans faire tomber l'œuf, la carte tenue à plat."
---

# La course à l'œuf

Tenir la carte à plat comme une cuillère, et marcher sans faire tomber l'œuf. Il roule du côté où la carte penche. A lance une partie.

![Écran rond de la carte : un œuf blanc au jaune visible, dans un grand cercle](/img/software/blocs/ecrans/oeuf.webp)

<Blocs sample="projets/oeuf-cuillere" alt="Programme en blocs : au démarrage, affecter à record la valeur 0 ; répéter indéfiniment : afficher l'accueil, attendre un appui sur A, mettre x, y, vx et vy à 0 ; tant que l'œuf est dans le cercle, ajouter à vx et vy l'inclinaison multipliée par 2, les multiplier par 0,97, ajouter vx à x et vy à y, dessiner ; ensuite garder le meilleur temps, jouer un son grave et afficher Splash ! avec le temps ; définir dessiner avec x, y et temps ; définir accueil avec record" />

À chaque image, l'inclinaison change la **vitesse** (`vx`, `vy`), et la vitesse change la **position** (`x`, `y`). L'œuf continue donc de rouler un peu quand la carte redevient plate.

Multiplier la vitesse par 0,97 joue le rôle du frottement : l'œuf perd 3 % de sa vitesse à chaque image.

**Défi** : rendre l'œuf de plus en plus vif pendant la partie.

<details>
<summary>Une solution</summary>

Dans les deux calculs de vitesse, remplacer le nombre 2 par **2 + temps / 10**. Au bout de vingt secondes, l'œuf est deux fois plus vif.

</details>

**Pour comprendre** : [Accélération](/docs/software/blocs/explorer/mouvement/acceleration).
