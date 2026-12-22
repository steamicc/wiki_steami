---
title: Le Tamagotchi de la batterie
sidebar_position: 10
description: 'Une créature à nourrir et à distraire, qui grandit quand la batterie se vide.'
---

<!-- cspell:ignore activites projets echelle ecran Tamagotchi -->

# Le Tamagotchi de la batterie

Une créature vit au rythme de la batterie : elle grandit à mesure que la charge baisse, et réclame de temps en temps à manger ou à jouer. Lire ce qu'elle demande, choisir `manger` ou `jouer` avec haut et bas, puis valider avec gauche, en moins de 5 secondes.

**Matériel** : une carte avec sa batterie. Sans batterie, le programme s'arrête au démarrage.

**Ce qu'on observe** : le programme n'écrit rien dans la console, sauf `D-PAD absent :` suivi de la raison quand l'expandeur du D-PAD ne répond pas : tout se passe sur l'écran et au buzzer. Au démarrage, le buzzer joue une courte mélodie montante. L'écran montre ensuite, de haut en bas : l'état de charge de la batterie (un nombre, sans `%`), une ligne pour le besoin de la créature, la créature, puis un menu de deux actions, `manger` et `jouer`, l'action choisie précédée de `>`.

Chaque manche se déroule ainsi :

1. La créature attend une seconde, sans rien demander.
2. Elle exprime un besoin, tiré au hasard : `Je m'ennuie`, avec trois notes montantes et une mine triste, ou `J'ai faim`, avec trois notes descendantes et la bouche ouverte.
3. Il reste 5 secondes pour répondre avec le D-PAD. Haut ou bas change l'action choisie : le menu n'en a que deux, et chaque appui passe de l'une à l'autre. Gauche valide le choix ; le bouton droit ne sert pas. Chaque manche commence avec `manger` choisi.
4. La bonne réponse, `jouer` contre l'ennui ou `manger` contre la faim, affiche une mine réjouie et joue trois notes montantes. Une mauvaise réponse, ou l'absence de réponse au bout de 5 secondes, affiche une mine fâchée et joue trois notes descendantes. Le résultat reste affiché pendant le son, puis une seconde de plus, et la manche suivante commence.

La créature grandit à mesure que la batterie se vide : petite à 70 % de charge et plus, moyenne de 40 % à moins de 70 %, grande sous 40 %. Au début de la manche qui suit un changement de taille, le buzzer joue une mélodie d'évolution de cinq notes montantes ; elle joue aussi quand la créature rapetisse, parce que la batterie se recharge. Sous 10 %, à la fin de la manche, la mélodie d'évolution joue une dernière fois et l'écran affiche `Fin de partie` au-dessus d'un grand dessin de la créature morte : le jeu s'arrête.

Avec une batterie pleine et l'USB branché, la créature reste donc petite et le jeu ne s'arrête pas. Pour la voir grandir, laisser la batterie se décharger, câble USB débranché, avec le programme enregistré en `main.py`. Pour voir l'écran de fin tout de suite, remplacer `charge < 10` par `charge < 101` dans une copie du programme, et la lancer avec Thonny ou mpremote : le jeu s'arrête dès la fin de la première manche. Sur une V1a ou une V1b, le jeu est le même, sur l'écran de 128 pixels. Sans batterie, le programme s'arrête au démarrage, avant de dessiner le jeu, sur l'erreur `OSError` du constructeur de la jauge.

```python file=.external/micropython-steami-sample/examples/bq27441/tamagotchi/main.py

```

**Dossier** : <LienSample id="bq27441/tamagotchi" />.

**Comment ça marche** : le programme crée l'écran et appelle `begin()` de l'écran en premier, tant que la mémoire est encore libre. Il crée ensuite `Buttons`, la classe de la couche `steami` qui lit le D-PAD (voir [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons)) : si `begin()` renvoie `False`, il écrit `D-PAD absent :` et s'arrête. Il crée enfin la jauge, sans attraper l'erreur du constructeur. Au lancement du jeu, `stade_precedent` note la taille de départ de la créature : la mélodie d'évolution ne joue pas à la première manche. Le besoin est tiré par `choice()` parmi les deux de la liste `BESOINS`.

- **Les dessins.** Chaque dessin de la créature est une liste de 15 rangées de 13 nombres : `15` marque un pixel allumé, `0` un pixel éteint. `dessiner_personnage()` trace chaque pixel allumé comme un carré blanc plein de `echelle * k` pixels de côté, avec `rect(…, fill=True)` de l'écran. `k` vaut 1 sur l'écran de 128 pixels et 2 sur celui de 240. `echelle_stade()` donne à la fois le stade de croissance et ce facteur `echelle` : 1, 2 ou 3 selon la charge. La créature de 13 × 15 pixels occupe ainsi de 13 × 15 pixels (petite, sur une V1a ou une V1b) à 78 × 90 pixels (grande, sur une V1c). Le décorateur `@micropython.native` fait compiler cette fonction en code machine, pour dessiner plus vite les nombreux carrés.
- **La mise en page.** Les rangées sont données pour l'écran de 128 pixels (`Y_CHARGE`, `Y_BESOIN`, `Y_SPRITE` pour le centre de la créature, `Y_MENU` et `ECART_MENU` pour le menu) et `u()` les agrandit dans le rapport de la largeur de l'écran à 128. `texte_centre()` écrit chaque texte avec `text()`, centré d'après sa longueur : un caractère fait 8 pixels de large sur les deux écrans. `creer_ecran()` refait toute l'image à chaque changement : effacement, textes, créature, menu, puis `show()`.
- **Les boutons.** `attendre_bouton()` lit une fois les quatre boutons avec `boutons.is_pressed()`, dans l'ordre haut, bas, gauche, droite. Si l'un est enfoncé, elle attend qu'il soit relâché avant de renvoyer son nom : un appui compte une seule fois, au relâchement. Pendant les 5 secondes de la réponse (`DELAI_REPONSE_MS`), le programme l'appelle toutes les 20 ms. Un bouton gardé enfoncé retient la manche jusqu'à son relâchement.
- **Les sons.** `jouer_son()` joue une liste de notes, chacune donnée par sa fréquence et sa durée. Le programme pilote le buzzer avec `tone()` et `no_tone()` de la couche `steami` : `tone()` joue la note, `sleep_ms()` la laisse durer, `no_tone()` l'arrête, puis 30 ms de silence la séparent de la suivante. La mélodie de départ joue do, mi, sol puis le do de l'octave au-dessus (523, 659, 784 et 1047 Hz). Pendant un son, le programme ne fait rien d'autre : le son du besoin joue avant que l'écran affiche le besoin.

L'état de charge est lu une seule fois par manche, au début. Le test de fin de partie se fait à la fin de la manche, avec cette valeur. Si la jauge cesse de répondre en cours de route, la lecture lève une erreur `OSError` et le programme s'arrête. La boucle du jeu est placée dans un bloc `try` … `finally` : à la fin de la partie, sur une erreur ou quand le programme est interrompu (Ctrl-C ou **Arrêter**), le buzzer se tait.

**En Arduino** : [Le Tamagotchi de la batterie](/docs/software/arduino/projets/objets/tamagotchi).

**Pour comprendre** : [Lire la charge, la tension et le courant](/docs/software/micropython/explorer/batterie/charge).
