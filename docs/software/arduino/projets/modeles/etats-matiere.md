---
title: Solide, liquide, gaz
sidebar_position: 1
description: 'Des particules qui bougent plus quand il fait chaud.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites deplacer projets -->

# Solide, liquide, gaz

Voir ce qui change dans la matière quand elle passe de solide à liquide, puis à gaz. L'écran montre des particules imaginaires qui réagissent à la température mesurée par la carte.

**Matériel** : la carte seule.

## Essayer

1. Regarder les particules au départ : à moins de 26 °C, elles forment un **solide**.
2. Réchauffer la carte entre ses mains, ou souffler doucement dessus.
3. Au-dessus de 26 °C, la matière fond : c'est un **liquide**.
4. Continuer jusqu'à 30 °C : elle bout et devient un **gaz**.
5. Laisser refroidir la carte et observer le chemin inverse.

S'il fait chaud dans la pièce, la matière peut être déjà liquide au départ : augmenter `FUSION` et `EBULLITION`, au début du croquis.

## À l'écran

<video src="/img/software/micropython/projets/etats-matiere-video.webm" poster="/img/software/micropython/projets/etats-matiere-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la température monte de 19 à 34 °C ; les particules bleues tremblent sur place, puis deviennent blanches et se déplacent au fond, puis rouges et filent dans toute la place"></video>

![Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz](/img/software/micropython/projets/etats-matiere.webp)

- **Solide**, en bleu : chaque particule tremble autour de sa place, sans la quitter.
- **Liquide**, en blanc : les particules se déplacent au hasard, mais restent au fond du récipient.
- **Gaz**, en rouge : elles filent tout droit, rebondissent sur les bords et occupent toute la place.

Compter les particules dans chaque état : leur **nombre** ne change jamais.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/projets/etats-matiere/etats-matiere.ino

```

<EssayerExemple id="projets/etats-matiere" source="sample" />

## Comprendre le croquis

- **Un état, une façon de bouger** : le croquis choisit l'état d'après la température, puis déplace chaque particule selon la règle de cet état.
- **Ce n'est qu'un modèle** : cette matière n'existe pas. Dans la réalité, les particules sont bien plus nombreuses, se cognent entre elles et s'attirent.

**Défi** : faire accélérer les particules du gaz quand la température monte.

<details>
<summary>Une solution</summary>

À 30 °C, la vitesse ne change pas ; à 40 °C, elle double. `voler()` doit connaître la température, et `(int)` garde un nombre entier de pixels :

```cpp norun
void voler(Particule &p, float temperature) {
  p.x += p.vitesseX * (int)(temperature - 20) / 10;
  p.y += p.vitesseY * (int)(temperature - 20) / 10;
```

Dans `deplacer()`, la lui donner :

```cpp norun
    voler(p, temperature);
```

</details>

**En MicroPython** : [Solide, liquide, gaz](/docs/software/micropython/projets/modeles/etats-matiere).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer).
