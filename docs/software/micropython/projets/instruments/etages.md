---
title: Compter les étages montés
sidebar_position: 2
description: "La pression de l'air baisse quand on monte."
---

<!-- cspell:ignore activites projets -->

# Compter les étages montés

Compter les étages montés à pied, sans rien toucher : la carte les devine grâce à la pression de l'air, qui baisse un peu quand on monte.

**Matériel** : la carte, alimentée par sa batterie, et un escalier.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le compteur dans la page.

## Essayer

[![Au départ, la carte mesure 1013,0 hPa. Un étage plus haut, 1012,7 hPa. Deux étages plus haut, 1012,3 hPa : un étage, environ 3 mètres, fait baisser la pression de 0,3 hPa](/img/diagrams/projet-etages.svg)](pathname:///img/diagrams/projet-etages.svg)

1. Allumer la carte en bas de l'escalier. Le compteur est à 0.
2. Monter à pied, la carte à la main.
3. À chaque étage monté, le nombre augmente de 1. Attendre une seconde ou deux en arrivant : la mesure met un peu de temps à se stabiliser.
4. Redescendre : le nombre ne baisse pas. La carte compte seulement les étages **montés**.
5. Appuyer sur le **bouton MENU** pour remettre le compteur à zéro.

## À l'écran

<video src="/img/software/micropython/projets/etages-video.webm" poster="/img/software/micropython/projets/etages-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte monte de 12 mètres, le compteur passe de 0 à 4 étages, puis le bouton MENU le remet à zéro"></video>

Le grand nombre est celui des étages montés. L'arc autour de l'écran avance vers un objectif de 10 étages. En bas, la hauteur gagnée depuis le dernier étage compté, en mètres.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/etages/main.py simuler consigne="Baisser un peu la Pression, comme en montant un escalier : les étages se comptent. MENU remet à zéro."

```

## Comprendre le programme

- **Pourquoi la pression baisse-t-elle ?** L'air a un poids. Plus on monte, moins il reste d'air au-dessus de soi pour appuyer. En montant de 8 mètres, la pression baisse d'environ 1 hPa.
- **Comment un étage est-il compté ?** Le programme retient la pression du point le plus bas, `point_bas`. Quand la carte se trouve 2,8 mètres plus haut (`ETAGE_M`), il ajoute un étage, puis remonte ce point d'autant : l'étage suivant se compte à partir d'ici.
- **Qu'est-ce qui peut tromper la carte ?** Une porte qui claque ou un courant d'air changent la pression d'un coup. La météo la change aussi, mais lentement.

**Défi** : afficher dans la console la hauteur totale montée, en mètres.

<details>
<summary>Une solution</summary>

Chaque étage compte pour `ETAGE_M` mètres :

```python norun
        print('Étages :', etages)
        print('Hauteur :', etages * ETAGE_M, 'm')
```

</details>

**Dossier** : <LienSample id="projets/etages" />.

**En Arduino** : [Compter les étages montés](/docs/software/arduino/projets/instruments/etages).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
