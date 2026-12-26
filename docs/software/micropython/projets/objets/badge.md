---
title: Un badge animé
sidebar_position: 1
description: 'Son nom, entouré de points qui tournent.'
---

<!-- cspell:ignore activites projets -->

# Un badge animé

Porter son nom sur soi, avec des points de couleur qui tournent autour.

**Matériel** : la carte, alimentée par sa batterie.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, montre le badge dans la page.

## Essayer

[![Douze points forment un cercle, numérotés de 0 à 11. À chaque image, trois sont allumés : 0, 4 et 8, puis 1, 5 et 9, puis 2, 6 et 10. Les points semblent tourner](/img/diagrams/projet-badge.svg)](pathname:///img/diagrams/projet-badge.svg)

1. Dans le programme, remplacer `'Camille'` par son prénom, huit lettres au plus, en gardant les guillemets.
2. Lancer le programme : le nom s'affiche.
3. Appuyer sur le **bouton A** pour changer de couleur, et sur le **bouton B** pour ajouter ou retirer un visage.
4. Poser la carte écran vers le bas : le dessin s'efface. Il revient quand on la retourne.

## À l'écran

<video src="/img/software/micropython/projets/badge-video.webm" poster="/img/software/micropython/projets/badge-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : des points tournent autour du nom ; le bouton A change la couleur, le bouton B montre un visage, et l'écran s'éteint quand la carte est retournée"></video>

Le nom au centre et douze points tout autour, dont trois en couleur.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/badge/main.py simuler consigne="A change la couleur, B montre le visage. Retourner éteint le dessin, puis le rallume."

```

## Comprendre le programme

- **Les points tournent-ils vraiment ?** Non, aucun ne bouge. Le programme en allume trois, puis leurs trois voisins : l'œil croit voir un mouvement, comme avec une guirlande.
- **Comment choisir les trois points ?** Chacun a un numéro `i`, de 0 à 11. Il est allumé si `(i - image) % 4` vaut 0, c'est-à-dire si la division par 4 tombe juste. `image` augmente de 1 à chaque dessin : le motif avance d'un cran.
- **Pourquoi calculer les places une seule fois ?** Placer des points sur un cercle demande des cosinus et des sinus, longs à calculer. Les places ne changent pas : elles sont calculées au début, puis gardées.

**Défi** : ajouter sa classe ou son métier sous le nom.

<details>
<summary>Une solution</summary>

Une ligne suffit, à côté de celle qui écrit le nom :

```python norun
            ecran.text(NOM, color=couleur, scale=echelle)
            ecran.subtitle('4e B')
```

</details>

**Dossier** : <LienSample id="projets/badge" />.

**En Arduino** : [Un badge animé](/docs/software/arduino/projets/objets/badge).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
