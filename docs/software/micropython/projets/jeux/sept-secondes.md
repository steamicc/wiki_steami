---
title: Sept secondes, pile
sidebar_position: 5
description: 'Arrêter le chronomètre à sept secondes, sans le voir.'
---

<!-- cspell:ignore activites projets -->

# Sept secondes, pile

Compter sept secondes dans sa tête, sans montre. La carte mesure le temps réel et donne l'écart.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Essayer

[![Le premier appui sur le bouton A démarre la mesure, le second l'arrête : ici, 6,3 secondes. La cible est à 7 secondes, l'écart est donc de 0,7 seconde](/img/diagrams/projet-sept-secondes.svg)](pathname:///img/diagrams/projet-sept-secondes.svg)

1. Appuyer sur le **bouton A** : le temps démarre.
2. Compter sept secondes dans sa tête, sans regarder l'heure.
3. Appuyer de nouveau sur le **bouton A**.
4. Lire le temps réel, puis recommencer pour améliorer son record.

## À l'écran

<video src="/img/software/micropython/projets/sept-secondes-video.webm" poster="/img/software/micropython/projets/sept-secondes-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : un premier essai de 6,12 secondes, trop court, puis un second de 7,13 secondes, en vert, trop long de peu"></video>

Pendant le jeu, « Compte... ». Ensuite, le temps réel et un commentaire : « Trop court », « Trop long » ou, très rarement, « Pile ! ». Le temps s'écrit en vert si l'écart est de moins de 0,3 seconde. En bas, le record : le plus petit écart obtenu.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/sept-secondes/main.py simuler consigne="Appuyer sur A, compter sept secondes dans sa tête, puis appuyer de nouveau sur A."

```

## Comprendre le programme

- **Comment mesurer une durée ?** `ticks_ms()` donne l'heure d'un compteur, en millisecondes. Le programme la note au premier appui, dans `debut`, puis au second. La différence, `ticks_diff(ticks_ms(), debut)`, est la durée.
- **À quoi sert `abs()` ?** À retirer le signe. Une seconde trop tôt donne −1, une seconde trop tard donne +1 : dans les deux cas, l'écart est de 1 seconde.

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

**En Arduino** : [Sept secondes, pile](/docs/software/arduino/projets/jeux/sept-secondes).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
