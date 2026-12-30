---
title: Envoyer du Morse
sidebar_position: 3
description: 'A pour un point, B pour un trait : la carte devient un émetteur.'
---

<!-- cspell:ignore duree Novmicro -->

# Envoyer du Morse

Le **code Morse** transmet un message avec deux signaux seulement, un court et un long. Chaque lettre est une suite de **points** et de **traits**. Inventé dans les années 1830 pour le télégraphe, il a servi pendant plus d'un siècle, surtout en mer. SOS, trois points, trois traits, trois points, en est le message le plus connu.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 30 minutes.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance l'émetteur dans la page.

## Le programme

Le bouton A joue un point, le bouton B un trait. La console écrit `.` ou `-` à chaque signal.

```python file=.external/micropython-steami-sample/examples/inovmicro/i06-code-morse/main.py simuler consigne="Activer le son. A joue un point, B un tiret. Pour SOS : trois A, trois B, trois A."

```

**Dossier** : <LienSample id="inovmicro/i06-code-morse" />.

![Tableau du code Morse international : les points et les traits de chaque lettre et de chaque chiffre](/img/software/fiches/morse-international.svg)

## Comment ça marche

- **Les réglages** : `FREQUENCE` est la hauteur du son, ici un La. `DUREE_POINT` et `DUREE_TIRET` sont les durées des deux signaux, en millisecondes. « Tiret » est un autre nom du trait.
- **La fonction `beep()`** joue un signal. `tone()` lance le son et rend la main tout de suite ; `sleep_ms(duree_ms)` attend la fin du son.
- **`was_pressed('A')`** répond vrai si A a été appuyé depuis la dernière question. Garder le doigt sur le bouton ne donne donc qu'un seul point. Un appui fait pendant un signal n'est pas perdu : il est joué juste après.
- **`print('.', end='')`** écrit sans passer à la ligne : les signaux s'alignent.
- **`finally:`** coupe le son quand le programme est interrompu.

Pour être compris, un message respecte des durées, comptées en **unités** :

| Signal ou silence          | Durée    | Ici    |
| -------------------------- | -------- | ------ |
| Point                      | 1 unité  | 100 ms |
| Trait                      | 3 unités | 300 ms |
| Silence entre deux signaux | 1 unité  | 100 ms |
| Silence entre deux lettres | 3 unités | 300 ms |
| Silence entre deux mots    | 7 unités | 700 ms |

Le programme fait durer les points et les traits. Les silences dépendent de la personne qui appuie.

## À essayer

1. Envoyer SOS : A A A, une pause, B B B, une pause, A A A. La console doit écrire `...---...`.
2. Envoyer son prénom, à l'aide du tableau. Quelqu'un d'autre le retrouve à l'oreille.
3. Aller deux fois plus vite : `DUREE_POINT = 50` et `DUREE_TIRET = 150`. Le trait doit rester trois fois plus long que le point.
4. Avec une deuxième carte, lancer [Écouter du Morse](/docs/software/micropython/projets/musique/morse-micro) : elle entend les signaux et écrit les lettres. Poser les deux cartes côte à côte, car le buzzer ne porte pas loin. Laisser deux secondes entre deux lettres, plus que dans le tableau : elle attend une seconde de silence avant d'écrire.

**Défi** : faire envoyer SOS tout seul par le bouton MENU, avec les bons silences.

<details>
<summary>Une solution</summary>

Trois fonctions, à placer après `beep()` :

```python norun
def point():
    beep(DUREE_POINT)
    sleep_ms(DUREE_POINT)  # 1 unité de silence après le signal


def trait():
    beep(DUREE_TIRET)
    sleep_ms(DUREE_POINT)


def envoyer_sos():
    for _ in range(3):
        point()
    sleep_ms(2 * DUREE_POINT)  # avec l'unité déjà passée : 3 unités
    for _ in range(3):
        trait()
    sleep_ms(2 * DUREE_POINT)
    for _ in range(3):
        point()
```

Puis, dans la boucle, avant `sleep_ms(20)` :

```python norun
        if boutons.was_pressed('MENU'):
            envoyer_sos()
```

</details>

## Pour comprendre

- [Code Morse international](https://fr.wikipedia.org/wiki/Code_Morse_international) : la table complète et l'histoire du code.
- [SOS](https://fr.wikipedia.org/wiki/SOS) : pourquoi ce signal de détresse a été choisi.

Le sens inverse, retrouver les lettres à partir des signaux, est fait par [Écouter du Morse](/docs/software/micropython/projets/musique/morse-micro), au son, ou par [Le décodeur Morse](/docs/software/micropython/projets/musique/morse-code), avec la croix.

_D'après la fiche [Envoyer des messages en code Morse](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i06-code-morse) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
