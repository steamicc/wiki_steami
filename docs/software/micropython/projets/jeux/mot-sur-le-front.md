---
title: Deviner le mot sur son front
sidebar_position: 8
description: 'La carte sur le front, les autres font deviner le mot.'
---

<!-- cspell:ignore activites projets melanger -->

# Deviner le mot sur son front

Faire deviner un mot à la personne qui porte la carte sur le front. Elle ne voit pas l'écran ; les autres décrivent le mot, sans le dire.

**Matériel** : la carte, alimentée par sa batterie, et au moins deux joueurs.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, montre le jeu dans la page.

## Essayer

[![La carte est posée contre le front, l'écran vers les autres. Tête droite, les autres décrivent le mot. Tête baissée, écran vers le sol : mot trouvé, un point. Tête levée, écran vers le plafond : mot passé. Se redresser entre deux mots](/img/diagrams/projet-mot-sur-le-front.svg)](pathname:///img/diagrams/projet-mot-sur-le-front.svg)

1. Appuyer sur le **bouton A**, puis tenir la carte contre son front, l'écran vers les autres joueurs.
2. Écouter les descriptions et proposer des mots.
3. Mot trouvé : **baisser la tête**, l'écran vers le sol. Un son aigu confirme le point.
4. Mot trop difficile : **lever la tête**, l'écran vers le plafond. Un son grave l'annonce, sans point.
5. Redresser la tête : le mot suivant s'affiche.
6. La partie dure une minute. Appuyer sur le **bouton A** pour rejouer.

## À l'écran

<video src="/img/software/micropython/projets/mot-sur-le-front-video.webm" poster="/img/software/micropython/projets/mot-sur-le-front-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : les mots se suivent pendant que l'arc du temps se vide ; la carte bascule écran vers le bas pour un mot trouvé, écran vers le haut pour un mot passé ; à la fin, 13 mots"></video>

Le mot à faire deviner, entouré d'un arc qui montre le temps restant. Entre deux mots, « Redresse-toi ». À la fin, le nombre de mots trouvés.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/mot-sur-le-front/main.py simuler consigne="Appuyer sur A, puis mettre Inclinaison avant / arrière à 90° : le mot s'affiche. Retourner : mot trouvé. À plat : mot passé."

```

## Comprendre le programme

- **Pourquoi faut-il se redresser ?** Sans cette étape, une tête restée baissée compterait des mots trouvés sans arrêt.
- **Pourquoi un mot ne revient-il pas ?** `melanger()` met la liste dans le désordre, puis `pop()` en retire un mot à la fois, comme les cartes d'un paquet. Un mot ne revient qu'une fois tous les autres passés.
- **Changer les mots** : remplacer ceux de `MOTS` par des animaux, des métiers ou les notions d'un cours.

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

**En Arduino** : [Deviner le mot sur son front](/docs/software/arduino/projets/jeux/mot-sur-le-front).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
