---
title: 'Jeux et défis'
sidebar_position: 1
description: "Huit jeux en MicroPython pour la carte STeaMi : dé, pierre-feuille-ciseaux, quiz de multiplications, tir à la corde, course à l'œuf et devinettes."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore projets melanger reponse retournee -->

# Jeux et défis

Des jeux courts, seul, à deux sur la même carte ou en groupe. Le tir à la corde et le mot sur le front se jouent bien loin de l'ordinateur, la carte sur batterie.

<TOCInline toc={toc} />

## Un dé à secouer {#de}

Secouer la carte lance le dé. A passe à deux dés, B montre combien de fois chaque total est sorti.

![Écran rond de la carte : deux dés blancs et leur total](/img/software/micropython/projets/de.webp)

```python file=.external/micropython-steami-sample/examples/projets/de/main.py

```

Avec un dé, les six bâtons grandissent à peu près ensemble. Avec deux, le 7 sort plus souvent : six lancers sur 36 le donnent, un seul donne 2. Il faut beaucoup de lancers pour le voir.

**Défi** : truquer le dé pour que le 6 sorte trois fois plus souvent que les autres. Combien de lancers faut-il pour que les bâtons trahissent la triche ?

<details>
<summary>Une solution</summary>

Tirer dans une liste où le 6 est écrit trois fois :

```python norun
from random import choice
```

```python norun
            des = [choice([1, 2, 3, 4, 5, 6, 6, 6]) for _ in range(nombre_de_des)]
```

</details>

**Dossier** : <LienSample id="projets/de" />.

## Pierre, feuille, ciseaux {#pierre-feuille-ciseaux}

Choisir avec la croix : gauche pour pierre, haut pour feuille, droite pour ciseaux. La carte joue au hasard. Avec deux cartes et ce même programme, MENU sur chacune fait jouer l'une contre l'autre par radio, si la [pile radio](../../preparer/pile-radio.md) est installée.

![Écran rond de la carte : Pierre à gauche, Feuille en haut, Ciseaux à droite et le score 0 - 0](/img/software/micropython/projets/pierre-feuille-ciseaux.webp)

```python file=.external/micropython-steami-sample/examples/projets/pierre-feuille-ciseaux/main.py

```

Les choix ont un numéro : 0 pour pierre, 1 pour feuille, 2 pour ciseaux. Chacun bat le précédent, et pierre bat ciseaux. Le reste de `(mon_choix - son_choix) % 3` suffit donc : 0 égalité, 1 gagné, 2 perdu.

**Défi** : terminer la partie dès qu'un joueur a 5 points, puis en recommencer une.

<details>
<summary>Une solution</summary>

Après chaque manche, regarder le plus grand des deux scores :

```python norun
            manche += 1
            if max(mes_points, ses_points) == 5:
                print('Partie finie :', mes_points, 'à', ses_points)
                mes_points = ses_points = 0
```

</details>

**Dossier** : <LienSample id="projets/pierre-feuille-ciseaux" />.

## Une boule magique {#boule-magique}

Penser à une question dont la réponse est oui ou non. Poser la carte écran vers le bas, puis la retourner : une réponse remonte peu à peu à la surface.

![Écran rond de la carte : une réponse en blanc dans un triangle bleu](/img/software/micropython/projets/boule-magique.webp)

```python file=.external/micropython-steami-sample/examples/projets/boule-magique/main.py

```

Le programme attend `SCREEN_DOWN`, **puis** `SCREEN_UP`. La variable `retournee` se souvient de la première position : sans elle, une carte simplement posée écran vers le haut répondrait sans arrêt.

**Défi** : ne jamais donner deux fois de suite la même réponse.

<details>
<summary>Une solution</summary>

Créer `reponse = None` avant la boucle principale, puis tirer de nouveau tant que la réponse est la même :

```python norun
        ancienne = reponse
        while reponse == ancienne:
            reponse = choice(REPONSES)
```

</details>

**Dossier** : <LienSample id="projets/boule-magique" />.

## Un quiz des tables de multiplication {#quiz-tables}

Dix multiplications, deux réponses : A choisit celle de gauche, B celle de droite. L'arc autour de l'écran montre le temps qui reste.

![Écran rond de la carte : une multiplication, deux réponses notées A et B, et un arc jaune pour le temps](/img/software/micropython/projets/quiz-tables.webp)

```python file=.external/micropython-steami-sample/examples/projets/quiz-tables/main.py

```

La mauvaise réponse n'est pas prise au hasard : c'est la bonne, plus ou moins l'un des deux nombres. Pour 6 × 8, elle peut valoir 42, le résultat de 6 × 7. Elle ressemble donc à une vraie erreur.

**Défi** : ne réviser qu'une seule table, celle de 7 par exemple.

<details>
<summary>Une solution</summary>

Le premier nombre n'est plus tiré au sort. Le ranger dans une constante, en haut du programme, permet de changer de table facilement :

```python norun
TABLE = 7
```

```python norun
        a = TABLE
        b = randint(2, 9)
```

</details>

**Dossier** : <LienSample id="projets/quiz-tables" />.

## Sept secondes, pile {#sept-secondes}

Appuyer sur A, compter sept secondes dans sa tête, appuyer de nouveau. L'écran montre le temps réel et garde le meilleur écart.

![Écran rond de la carte : Trop court, 6.93 s en vert et le record](/img/software/micropython/projets/sept-secondes.webp)

```python file=.external/micropython-steami-sample/examples/projets/sept-secondes/main.py

```

`ticks_ms()` compte les millisecondes. Une seule lecture ne dit rien, mais la différence entre deux donne une durée : `ticks_diff(ticks_ms(), debut)`. `abs()` retire le signe : une seconde trop tôt ou trop tard, l'écart est le même.

**Défi** : afficher aussi l'écart moyen de tous les essais. Diminue-t-il avec l'entraînement ?

<details>
<summary>Une solution</summary>

Avant la boucle, créer deux variables :

```python norun
total = 0
essais = 0
```

Après chaque essai, les mettre à jour :

```python norun
    ecart = abs(duree - CIBLE_MS)
    total += ecart
    essais += 1
```

Puis afficher la moyenne à la place de « A : rejouer » :

```python norun
    ecran.subtitle('Record {:.2f} s'.format(record / 1000), 'Moyenne {:.2f} s'.format(total / essais / 1000))
```

</details>

**Dossier** : <LienSample id="projets/sept-secondes" />.

## Un tir à la corde à deux {#tir-a-la-corde}

Deux joueurs, une seule carte : l'un appuie sur A, l'autre sur B, le plus vite possible. Le premier qui amène le nœud de son côté gagne. MENU relance.

![Écran rond de la carte : B gagne !, et une corde dont le nœud blanc touche le disque bleu B](/img/software/micropython/projets/tir-a-la-corde.webp)

```python file=.external/micropython-steami-sample/examples/projets/tir-a-la-corde/main.py

```

`get_presses()` donne le nombre d'appuis depuis le dernier appel. `was_pressed()` répondrait seulement oui ou non : deux appuis pendant un dessin de l'écran n'en feraient qu'un.

**Défi** : donner trois crans d'avance au joueur B.

<details>
<summary>Une solution</summary>

Le nœud part de 3 au lieu de 0, donc déjà un peu du côté de B :

```python norun
    compter_a_rebours()
    noeud = 3
```

</details>

**Dossier** : <LienSample id="projets/tir-a-la-corde" />.

## La course à l'œuf {#oeuf-cuillere}

Tenir la carte à plat comme une cuillère, et marcher sans faire tomber l'œuf. Il roule du côté où la carte penche. A lance une partie.

![Écran rond de la carte : un œuf blanc au jaune visible, dans un grand cercle](/img/software/micropython/projets/oeuf-cuillere.webp)

```python file=.external/micropython-steami-sample/examples/projets/oeuf-cuillere/main.py

```

À chaque image, l'inclinaison change la **vitesse**, et la vitesse change la **position**. L'œuf continue donc de rouler un peu quand la carte redevient plate. `FREIN` lui retire 3 % de sa vitesse à chaque fois.

**Défi** : rendre l'œuf de plus en plus vif pendant la partie.

<details>
<summary>Une solution</summary>

Calculer l'élan à chaque image. Il double en dix secondes et triple en vingt :

```python norun
        elan = ELAN * (1 + ticks_diff(ticks_ms(), debut) / 10000)
        vx = (vx + a.y * elan * r) * FREIN
        vy = (vy - a.x * elan * r) * FREIN
```

</details>

**Dossier** : <LienSample id="projets/oeuf-cuillere" />.

## Deviner le mot sur son front {#mot-sur-le-front}

Tenir la carte contre son front, écran vers les autres, qui décrivent le mot sans le dire. Trouvé : baisser la tête, écran vers le sol. Trop dur : lever la tête, écran vers le plafond. Se redresser entre deux mots. La partie dure une minute.

![Écran rond de la carte : un mot à deviner en grand, dans un arc jaune qui montre le temps restant](/img/software/micropython/projets/mot-sur-le-front.webp)

```python file=.external/micropython-steami-sample/examples/projets/mot-sur-le-front/main.py

```

`MOTS` se remplace par des animaux, des métiers ou les notions d'un cours. `melanger()` met la liste dans le désordre une fois, et `pop()` retire le dernier mot : aucun ne revient avant que tous soient passés.

**Défi** : afficher dans la console, à la fin, la liste des mots passés.

<details>
<summary>Une solution</summary>

Créer une liste vide au début de `jouer()`, à côté de `trouves` :

```python norun
    trouves = 0
    passes = []
```

Y ranger chaque mot passé :

```python norun
                    print('Passé :', mot)
                    passes.append(mot)
```

L'afficher quand le temps est écoulé, avant `return` :

```python norun
            print('À revoir :', passes)
```

</details>

**Dossier** : <LienSample id="projets/mot-sur-le-front" />.

## Snake {#snake}

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après la partie perdue. A fait tourner le serpent à droite, B à gauche. Le score s'affiche en bas. La première pomme n'apparaît jamais sous la tête, le serpent peut entrer dans la case que sa queue quitte au même moment, et la partie s'arrête s'il remplit tout le cercle. Il n'y a pas de pause.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner en gris](/img/software/micropython/activites/snake-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner en gris](/img/software/micropython/activites/snake-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/snake/main.py

```

**Dossier** : <LienSample id="activites/snake" />.

**En Arduino** : [Snake](../../arduino/projets/jeux.md#snake).

## Dino Steam {#dino-steam}

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte, V1a, V1b ou V1c.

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

```python file=.external/micropython-steami-sample/examples/activites/dino-steam/main.py

```

**Dossier** : <LienSample id="activites/dino-steam" />.

**En Arduino** : [Dino Steam](../../arduino/projets/jeux.md#dino-steam).

## Puissance 4 {#tic-tac-toe}

Malgré le nom de son dossier, `tic-tac-toe`, le programme est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton ; la Croix commence. MENU sur une colonne pleine ne pose rien et laisse la main au même joueur. L'écran annonce le vainqueur (« Croix gagne ! » ou « Rond gagne ! »), ou « Égalité ! » quand le plateau est plein sans vainqueur ; MENU relance une partie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Puissance 4 au centre et MENU : jouer en bas](/img/software/micropython/activites/tic-tac-toe-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Puissance 4 au centre et MENU : jouer en bas](/img/software/micropython/activites/tic-tac-toe-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/tic-tac-toe/main.py

```

**Dossier** : <LienSample id="activites/tic-tac-toe" />.

**En Arduino** : [Puissance 4](../../arduino/projets/jeux.md#tic-tac-toe).
