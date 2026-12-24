---
title: Dino Steam
sidebar_position: 12
description: 'Une course sans fin : sauter au-dessus des cactus.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Dino Steam

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu sur une carte affichée dans la page.

**Ce qu'on observe** : MENU démarre la partie, la met en pause et la relance après la partie perdue. A fait un petit saut, B un grand saut. « Pause » s'affiche dès l'appui sur MENU. Le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Dino Steam au centre, puis MENU : jouer et A/B : sauter en gris](/img/software/micropython/activites/dino-steam-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Dino Steam au centre, puis MENU : jouer et A/B : sauter en gris](/img/software/micropython/activites/dino-steam-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/dino-steam/main.py simuler consigne="MENU pour jouer, puis A (petit saut) ou B (grand saut) avant chaque cactus. Perdu ? MENU pour rejouer."

```

**Dossier** : <LienSample id="activites/dino-steam" />.

**En Arduino** : [Dino Steam](/docs/software/arduino/projets/jeux/dino-steam).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
