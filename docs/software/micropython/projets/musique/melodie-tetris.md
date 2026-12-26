---
title: La mélodie de Tetris
sidebar_position: 1
description: 'Une partition écrite note par note, jouée en boucle.'
---

<!-- cspell:ignore Tetris Korobeïniki duree frequence Novmicro -->

# La mélodie de Tetris

Le bip d'un four, la sonnerie d'un réveil, la musique d'une vieille console de jeu : un petit composant vibre et met l'air en mouvement. La STeaMi a le sien, le **buzzer**, soudé au dos de la carte.

L'air joué ici est « Korobeïniki », une chanson russe de 1861, devenue célèbre avec le jeu Tetris.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, joue la mélodie dans la page.

## Le programme

Le buzzer joue la mélodie en boucle, jusqu'à l'arrêt du programme. Un tour dure environ 13 secondes.

```python file=.external/micropython-steami-sample/examples/inovmicro/i07-musique/main.py simuler consigne="Activer le son pour entendre la mélodie. Elle recommence sans fin."

```

**Dossier** : <LienSample id="inovmicro/i07-musique" />.

![Le dos de la carte STeaMi : un trait part du buzzer, le composant rond au centre, vers l'étiquette Emplacement du buzzer](/img/software/fiches/buzzer.webp)

## Comment ça marche

Une note, c'est une **hauteur** et une **durée**.

- **La hauteur** est une fréquence, en hertz (Hz) : le nombre de vibrations par seconde. `LA_4 = 440` donne le La du diapason. `LA_3 = 220` vibre deux fois moins vite : c'est le même La, une octave plus bas. Le chiffre du nom est celui de l'octave.
- **La durée** est en millisecondes. Une noire dure deux croches : `NOIRE = 500` et `CROCHE = 250`. À ce rythme, il passe environ 120 noires par minute.
- **La partition** est une liste. Chaque élément réunit deux valeurs entre parenthèses, la fréquence et la durée : `(MI_4, NOIRE)`.
- **La fonction `jouer_note()`** joue une note. `tone()` lance le son et rend la main tout de suite : sans le `sleep_ms(duree_ms)` qui suit, la note suivante couperait celle-ci.
- **La boucle `for`** prend les notes une par une. `sleep_ms(30)` laisse un petit silence, pour les détacher. `while True:` recommence la mélodie.
- **L'arrêt** : la partie `finally:` coupe le son quand le programme est interrompu.

La partition est séparée du code qui la joue. Pour jouer un autre air, seule la liste change.

## À essayer

1. Accélérer : `NOIRE = 300` et `CROCHE = 150`. La noire doit rester le double de la croche.
2. Monter d'une octave : dans `jouer_note()`, écrire `tone(frequence * 2, duree_ms)`.
3. Supprimer `sleep_ms(30)` : les deux La qui se suivent s'entendent presque comme un seul.

**Défi** : jouer une mélodie avec le bouton A et une autre avec le bouton B.

<details>
<summary>Une solution</summary>

Écrire une seconde liste, sous la première. Ici, le début de « Frère Jacques » :

```python norun
frere_jacques = [
    (DO_4, NOIRE),
    (RE_4, NOIRE),
    (MI_4, NOIRE),
    (DO_4, NOIRE),
    (DO_4, NOIRE),
    (RE_4, NOIRE),
    (MI_4, NOIRE),
    (DO_4, NOIRE),
]
```

Puis remplacer tout ce qui suit `jouer_note()` :

```python norun
from steami import Buttons

boutons = Buttons()
boutons.begin()


def jouer_partition(notes):
    for frequence, duree in notes:
        jouer_note(frequence, duree)
        sleep_ms(30)


try:
    while True:
        if boutons.was_pressed('A'):
            jouer_partition(partition)
        if boutons.was_pressed('B'):
            jouer_partition(frere_jacques)
        sleep_ms(20)
finally:
    no_tone()
```

La même fonction joue les deux airs : la liste est son paramètre.

</details>

## Pour comprendre

- [Onde sonore](https://fr.wikipedia.org/wiki/Onde_sonore) : comment un son voyage dans l'air.
- [Chiptune](https://fr.wikipedia.org/wiki/Chiptune) : la musique née avec les consoles des années 1980.
- [Buzzer](/docs/software/micropython/explorer/son/buzzer) : les autres façons de jouer un son avec la carte.

La fiche du LAB donne aussi des airs de [Super Mario Bros, Pac-Man, Kirby et Zelda](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i07-musique), prêts à jouer.

_D'après la fiche [Composer une mélodie](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i07-musique) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
