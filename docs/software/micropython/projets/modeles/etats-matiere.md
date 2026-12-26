---
title: Solide, liquide, gaz
sidebar_position: 1
description: 'Des particules qui bougent plus quand il fait chaud.'
---

<!-- cspell:ignore activites projets -->

# Solide, liquide, gaz

Voir ce qui change dans la matière quand elle passe de solide à liquide, puis à gaz. L'écran montre des particules imaginaires qui réagissent à la température mesurée par la carte.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le modèle dans la page.

## Essayer

1. Regarder les particules au départ : à moins de 26 °C, elles forment un **solide**.
2. Réchauffer la carte entre ses mains, ou souffler doucement dessus.
3. Au-dessus de 26 °C, la matière fond : c'est un **liquide**.
4. Continuer jusqu'à 30 °C : elle bout et devient un **gaz**.
5. Laisser refroidir la carte et observer le chemin inverse.

S'il fait chaud dans la pièce, la matière peut être déjà liquide au départ : augmenter `FUSION` et `EBULLITION`, au début du programme.

## À l'écran

<video src="/img/software/micropython/projets/etats-matiere-video.webm" poster="/img/software/micropython/projets/etats-matiere-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la température monte de 19 à 34 °C ; les particules bleues tremblent sur place, puis deviennent blanches et se déplacent au fond, puis rouges et filent dans toute la place"></video>

![Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz](/img/software/micropython/projets/etats-matiere.webp)

- **Solide**, en bleu : chaque particule tremble autour de sa place, sans la quitter.
- **Liquide**, en blanc : les particules se déplacent au hasard, mais restent au fond du récipient.
- **Gaz**, en rouge : elles filent tout droit, rebondissent sur les bords et occupent toute la place.

Compter les particules dans chaque état : leur **nombre** ne change jamais.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/etats-matiere/main.py simuler consigne="Bouger la Température : solide sous 26 °C, liquide jusqu'à 30 °C, gaz au-dessus."

```

## Comprendre le programme

- **Un état, une façon de bouger** : le programme choisit l'état d'après la température, puis déplace chaque particule selon la règle de cet état.
- **Ce n'est qu'un modèle** : cette matière n'existe pas. Dans la réalité, les particules sont bien plus nombreuses, se cognent entre elles et s'attirent.

**Défi** : faire accélérer les particules du gaz quand la température monte.

<details>
<summary>Une solution</summary>

À 30 °C, la vitesse ne change pas ; à 40 °C, elle double. `int()` et `//` gardent un nombre entier de pixels :

```python norun
        particules[i][axe] += vitesses[i][axe] * int(temperature - 20) // 10
```

</details>

**Dossier** : <LienSample id="projets/etats-matiere" />.

**En Arduino** : [Solide, liquide, gaz](/docs/software/arduino/projets/modeles/etats-matiere).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
