---
title: Un podomètre
sidebar_position: 1
description: "Compter ses pas avec l'accéléromètre."
---

<!-- cspell:ignore activites projets -->

# Un podomètre

Compter ses pas en marchant. La carte sent la petite secousse que donne chaque pas.

**Matériel** : la carte, alimentée par sa batterie.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le podomètre dans la page.

## Essayer

[![La force mesurée monte puis redescend à chaque pas. Un pas compte quand elle dépasse 1,25 g, et le suivant n'est possible qu'après un retour sous 1,1 g. Une force qui tremble autour de 1,25 g ne compte donc qu'une fois](/img/diagrams/projet-podometre.svg)](pathname:///img/diagrams/projet-podometre.svg)

1. Tenir la carte à la main, ou la mettre dans une poche.
2. Marcher : le nombre augmente à chaque pas.
3. Aller jusqu'à 100 pas : un visage content s'affiche.
4. Appuyer sur le **bouton MENU** pour remettre le compteur à zéro.

## À l'écran

<video src="/img/software/micropython/projets/podometre-video.webm" poster="/img/software/micropython/projets/podometre-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le nombre de pas augmente à chaque secousse, un visage souriant s'affiche à 100 pas, puis le bouton MENU remet le compteur à zéro"></video>

Le grand nombre est celui des pas. L'arc autour de l'écran montre le chemin parcouru vers l'objectif de 100 pas.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/podometre/main.py simuler consigne="Appuyer plusieurs fois sur Secouer : les pas se comptent. MENU remet à zéro."

```

## Comprendre le programme

- **Que mesure la carte ?** L'accéléromètre mesure une force. Carte immobile, elle vaut 1 g : c'est la pesanteur. À chaque pas, elle monte, puis redescend.
- **Quand un pas compte-t-il ?** Quand la force dépasse 1,25 g : c'est le premier seuil.
- **À quoi sert le second seuil ?** Une force ne monte pas en ligne droite, elle tremble. Avec un seul seuil, elle pourrait le franchir trois fois pendant le même pas. Le pas suivant n'est donc possible qu'après un retour sous 1,1 g.
- **Le compte est faux ?** Tout le monde ne marche pas pareil. Compter 50 pas dans sa tête, comparer avec la carte, puis changer un peu les deux seuils.

**Défi** : afficher aussi la distance parcourue, avec des pas de 65 cm.

<details>
<summary>Une solution</summary>

Ajouter une constante, à mesurer sur sa propre marche :

```python norun
PAS_M = 0.65  # longueur d'un pas
```

Puis une ligne dans `afficher()` :

```python norun
        ecran.value(pas, unit='pas')
        ecran.subtitle(str(round(pas * PAS_M)) + ' m')
```

</details>

**Dossier** : <LienSample id="projets/podometre" />.

**En Arduino** : [Un podomètre](/docs/software/arduino/projets/instruments/podometre).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
