---
title: Un quiz des tables de multiplication
sidebar_position: 4
description: 'Deux réponses, A ou B, contre la montre.'
---

<!-- cspell:ignore activites projets -->

# Un quiz des tables de multiplication

Réviser les tables de multiplication en dix questions. Pour chacune, l'écran propose deux réponses.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le quiz dans la page.

## Essayer

[![Pour 6 fois 8, la bonne réponse est 48. La mauvaise réponse est choisie au hasard parmi 48 − 6 = 42, 48 + 6 = 54, 48 − 8 = 40 et 48 + 8 = 56, qui sont tous des résultats voisins dans les tables](/img/diagrams/projet-quiz-tables.svg)](pathname:///img/diagrams/projet-quiz-tables.svg)

1. Lire la multiplication en haut de l'écran.
2. Choisir la réponse : **bouton A** pour celle de gauche, **bouton B** pour celle de droite. Il y a 8 secondes par question ; sans réponse, elle est perdue.
3. L'écran dit si la réponse est juste, puis passe à la question suivante.
4. Après dix questions, lire son score. Appuyer sur le **bouton A** pour rejouer.

## À l'écran

<video src="/img/software/micropython/projets/quiz-tables-video.webm" poster="/img/software/micropython/projets/quiz-tables-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : des multiplications, une réponse choisie avec le bouton A ou le bouton B, la LED verte si elle est juste, rouge sinon, puis 9 sur 10 et un visage content"></video>

La multiplication, les deux réponses et, tout autour, un arc qui se vide : c'est le temps restant. À la fin, le score sur 10.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/quiz-tables/main.py simuler consigne="A pour la réponse de gauche, B pour celle de droite. Il y a 8 secondes par question."

```

## Comprendre le programme

- **Comment la mauvaise réponse est-elle choisie ?** C'est la bonne, plus ou moins l'un des deux nombres. Pour 6 × 8, elle peut valoir 42, c'est-à-dire 6 × 7.
- **Pourquoi ne pas prendre un nombre au hasard ?** Avec 48 et 13, la réponse se devinerait sans calculer. Avec 48 et 42, il faut connaître la table.
- **De quel côté est la bonne réponse ?** Le côté est tiré au sort à chaque question.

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

**En Arduino** : [Un quiz des tables de multiplication](/docs/software/arduino/projets/jeux/quiz-tables).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
