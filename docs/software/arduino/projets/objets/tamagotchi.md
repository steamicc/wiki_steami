---
title: Le Tamagotchi de la batterie
sidebar_position: 10
description: 'Une créature à nourrir et à distraire, qui grandit quand la batterie se vide.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Tamagotchi tamagotchi -->

# Le Tamagotchi de la batterie

Une créature vit au rythme de la batterie : elle grandit à mesure que la charge baisse, et réclame de temps en temps à manger ou à jouer. Lire ce qu'elle demande, choisir `manger` ou `jouer` avec haut et bas, puis valider avec gauche, en moins de 5 secondes.

**Matériel** : une carte avec sa batterie. Sans batterie, le croquis s'arrête au démarrage.

**Ce qu'on observe** : au démarrage, la console écrit `Tamagotchi - UP/DOWN pour choisir, LEFT pour valider.` et le buzzer joue une courte mélodie montante. L'écran montre ensuite, de haut en bas : l'état de charge de la batterie (un nombre, sans `%`), une ligne pour le besoin de la créature, la créature, puis un menu de deux actions, `manger` et `jouer`, l'action choisie précédée de `>`.

Chaque manche se déroule ainsi :

1. La créature attend une seconde, sans rien demander.
2. Elle exprime un besoin, tiré au hasard : `Je m'ennuie`, avec trois notes montantes et une mine triste, ou `J'ai faim`, avec trois notes descendantes et la bouche ouverte.
3. Il reste 5 secondes pour répondre avec le D-PAD. Haut ou bas change l'action choisie : le menu n'en a que deux, et chaque appui passe de l'une à l'autre. Gauche valide le choix ; le bouton droit ne sert pas. Chaque manche commence avec `manger` choisi.
4. La bonne réponse, `jouer` contre l'ennui ou `manger` contre la faim, affiche une mine réjouie et joue trois notes montantes. Une mauvaise réponse, ou l'absence de réponse au bout de 5 secondes, affiche une mine fâchée et joue trois notes descendantes. Le résultat reste affiché pendant le son, puis une seconde de plus, et la manche suivante commence.

La créature grandit à mesure que la batterie se vide : petite à 70 % de charge et plus, moyenne de 40 % à moins de 70 %, grande sous 40 %. Au début de la manche qui suit un changement de taille, le buzzer joue une mélodie d'évolution de cinq notes montantes ; elle joue aussi quand la créature rapetisse, parce que la batterie se recharge. Sous 10 %, à la fin de la manche, la mélodie d'évolution joue une dernière fois, l'écran affiche `Fin de partie` au-dessus d'un grand dessin de la créature morte, et la console écrit `Fin de partie : la batterie est sous 10 %.` : le jeu s'arrête.

Avec une batterie pleine et l'USB branché, la créature reste donc petite et le jeu ne s'arrête pas. Pour la voir grandir, laisser la batterie se décharger, câble USB débranché : le jeu continue sur la batterie, sans console. Pour voir l'écran de fin tout de suite, changer le seuil dans le code, par exemple `GAME_OVER_PERCENT = 101`, et compiler l'exemple modifié : le jeu s'arrête dès la fin de la première manche. Sur une V1a ou une V1b, le jeu est le même, sur l'écran de 128 pixels. Sans batterie, l'exemple écrit `BQ27441 absent : vérifier le câblage.`, affiche `Tamagotchi` en haut de l'écran et `Pas de jauge` en rouge au centre, puis s'arrête.

```cpp file=.external/arduino-steami-sample/examples/bq27441/tamagotchi/tamagotchi.ino

```

**Comment ça marche** : `setup()` appelle `screen.begin()` juste après l'attente de la liaison série, avant la jauge, tant que la mémoire est encore libre. Il démarre ensuite la jauge, puis le MCP23009E, qui lit le D-PAD : `setupButtons()` règle les quatre boutons en entrées avec résistance de rappel, et le pilote est créé sans ligne d'interruption (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/mcp23009e#le-driver-en-bref)). `randomSeed(analogRead(0))` initialise le tirage au hasard avec une lecture de l'entrée `A0` (broche **P3** du connecteur de bord), en l'air quand rien n'y est branché : la suite des besoins change d'un démarrage à l'autre. Enfin, `previousStage` note la taille de départ de la créature : la mélodie d'évolution ne joue pas à la première manche.

- **Les dessins.** Chaque dessin de la créature est un tableau de 15 chaînes, une par rangée : `#` marque un pixel allumé, `.` un pixel éteint. `drawCharacter()` trace chaque `#` comme un carré blanc plein de `scale * pixelFactor()` pixels de côté. `pixelFactor()` vaut 1 sur l'écran de 128 pixels et 2 sur celui de 240. `stageScale()` donne à la fois le stade de croissance et ce facteur `scale` : 1, 2 ou 3 selon la charge. La créature de 13 × 15 pixels occupe ainsi de 13 × 15 pixels (petite, sur une V1a ou une V1b) à 78 × 90 pixels (grande, sur une V1c).
- **La mise en page.** Les rangées sont données pour l'écran de 128 pixels (`CHARGE_Y`, `NEED_Y`, `SPRITE_Y` pour le centre de la créature, `ITEM_Y` et `ITEM_SPACING` pour le menu) et `units()` les agrandit dans le rapport de la largeur de l'écran à 128. `textCentered()` écrit chaque texte avec `text(texte, x, y)`, en pixels, centré grâce à `textWidth()`. `createScreen()` refait toute l'image à chaque changement : effacement, textes, créature, menu, puis `show()`.
- **Les boutons.** `pollButton()` lit une fois les quatre boutons. Si l'un est enfoncé, elle attend qu'il soit relâché avant de le renvoyer : un appui compte une seule fois, au relâchement. Pendant les 5 secondes de la réponse (`RESPONSE_TIMEOUT_MS`), le programme l'appelle toutes les 20 ms. Un bouton gardé enfoncé retient la manche jusqu'à son relâchement.
- **Les sons.** `soundEffect()` joue un tableau de notes, chacune donnée par sa fréquence et sa durée : `tone(BUZZER_PIN, fréquence)` lance la note, `delay()` la laisse durer, `noTone()` l'arrête, puis 30 ms de silence la séparent de la suivante. `BUZZER_PIN` est la broche `SPEAKER` (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)). La mélodie de départ joue do, mi, sol puis le do de l'octave au-dessus (523, 659, 784 et 1047 Hz). Pendant un son, le programme ne fait rien d'autre : le son du besoin joue avant que l'écran affiche le besoin.

L'état de charge est lu une seule fois par manche, au début. Le test de fin de partie se fait à la fin de la manche, avec cette valeur. Si la jauge cesse de répondre en cours de route, `stateOfCharge()` renvoie `0` : la créature devient grande, avec la mélodie d'évolution, et la partie s'arrête à la fin de la manche.

**En MicroPython** : [Le Tamagotchi de la batterie](/docs/software/micropython/projets/objets/tamagotchi).

<EssayerExemple id="bq27441/tamagotchi" source="sample" />

**Pour comprendre** : [Lire la charge, la tension et le courant](/docs/software/arduino/explorer/batterie/charge).
