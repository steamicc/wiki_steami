---
title: Un dé à secouer
sidebar_position: 1
description: "Secouer la carte lance un ou deux dés, et l'écran compte les totaux."
---

<!-- cspell:ignore activites projets -->

# Un dé à secouer

Remplacer un dé, ou deux, par la carte : une secousse les lance. La carte compte aussi les résultats, pour voir lesquels sortent le plus souvent.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le dé dans la page.

## Essayer

[![Avec deux dés, un seul lancer sur 36 donne un total de 2, mais six donnent 7. Les bâtons montent jusqu'à 7, puis redescendent jusqu'à 12](/img/diagrams/projet-de.svg)](pathname:///img/diagrams/projet-de.svg)

1. Secouer la carte : le dé roule, puis s'arrête.
2. Appuyer sur le **bouton A** pour jouer avec deux dés. Un nouvel appui revient à un seul. Le compte des résultats repart alors à zéro.
3. Lancer les deux dés une trentaine de fois.
4. Appuyer sur le **bouton B** : l'écran montre combien de fois chaque total est sorti.

## À l'écran

<video src="/img/software/micropython/projets/de-video.webm" poster="/img/software/micropython/projets/de-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte est secouée et le dé roule ; le bouton B montre les bâtons ; le bouton A passe à deux dés, dont le total s'écrit en bas"></video>

Un ou deux dés et, avec deux dés, leur total. Après un appui sur le **bouton B**, un bâton par total : plus il est haut, plus ce total est sorti.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/de/main.py simuler consigne="Secouer lance le dé. A : un dé ou deux. B : combien de fois chaque total est sorti."

```

## Comprendre le programme

- **Avec un dé**, chaque face a autant de chances que les autres : après beaucoup de lancers, les six bâtons ont à peu près la même hauteur.
- **Avec deux dés**, le total 7 sort le plus souvent. Il y a six façons de l'obtenir (1 et 6, 2 et 5, 3 et 4, 4 et 3, 5 et 2, 6 et 1) et une seule façon d'obtenir 2 (1 et 1).
- **Le graphique ne ressemble pas au schéma ?** C'est normal au début : il faut beaucoup de lancers pour que le hasard s'équilibre.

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

**En Arduino** : [Un dé à secouer](/docs/software/arduino/projets/jeux/de).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
