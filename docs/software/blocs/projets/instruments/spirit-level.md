---
title: 'Un niveau à bulle'
sidebar_position: 9
description: "Une bulle qui suit l'inclinaison de la carte."
---

# Un niveau à bulle

Poser la carte à plat : la bulle est au centre du carré et la LED s'allume en vert. Pencher la carte : la bulle s'en va, comme dans un niveau de maçon.

![Écran rond de la carte : un carré au centre et une bulle blanche en dessous](/img/software/blocs/ecrans/niveau.webp)

<Blocs sample="ism330dl/spirit-level" alt="Programme en blocs : répéter indéfiniment : affecter à ax l'accélération X et à ay l'accélération Y ; si les valeurs absolues de ax et de ay sont inférieures à 0.05, allumer la LED verte, sinon l'éteindre ; effacer l'écran, dessiner un carré vide au centre et un cercle plein à la position 64 - 50 × ay, 64 + 50 × ax ; actualiser l'écran, attendre 20 millisecondes" />

À plat, la pesanteur n'agit que vers le bas : les accélérations X et Y valent 0. Dès que la carte penche, une partie de la pesanteur apparaît sur ces axes.

Le centre de l'écran est à 64. La bulle s'en écarte de 50 fois l'inclinaison. **valeur absolue** retire le signe : pencher à gauche ou à droite compte pareil.

**Défi** : faire un bip court quand la carte est à plat.

<details>
<summary>Une solution</summary>

Ajouter **[Buzzer STeaMi] jouer 880 Hz pendant 20 ms** sous **[LED] allumer la LED vert**. Le bip se répète tant que la carte reste à plat.

</details>

**Différence avec MicroPython** : le programme en texte mesure d'abord le défaut du capteur, carte immobile, puis le corrige. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/spirit-level).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration).
