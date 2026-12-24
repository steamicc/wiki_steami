---
title: 'Compter les étages'
sidebar_position: 2
description: "La pression de l'air baisse quand on monte."
---

# Compter les étages

Mesurer de combien on est monté, sans rien toucher : la carte le devine grâce à la pression de l'air, qui baisse un peu quand on monte.

**Matériel** : la carte, alimentée par sa batterie, et un escalier.

## Essayer

[![Au départ, la carte mesure 1013,0 hPa. Un étage plus haut, 1012,7 hPa. Deux étages plus haut, 1012,3 hPa : un étage, environ 3 mètres, fait baisser la pression de 0,3 hPa](/img/diagrams/projet-etages.svg)](pathname:///img/diagrams/projet-etages.svg)

1. Se placer en bas de l'escalier et appuyer sur le **bouton A** : c'est le point de départ, à 0 mètre.
2. Monter à pied, la carte à la main.
3. Lire la hauteur gagnée et le numéro de l'étage.
4. Redescendre : la hauteur diminue.

## À l'écran

<video src="/img/software/blocs/projets/etages-video.webm" poster="/img/software/blocs/projets/etages-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte monte de 12 mètres, le numéro passe de 0 à 4, puis le bouton A fixe un nouveau départ"></video>

En haut, le numéro de l'étage. Au centre, la hauteur au-dessus du point de départ, en mètres.

## Le programme

<Blocs sample="projets/etages" alt="Programme en blocs : au démarrage, affecter à depart le résultat de mesurer ; définir mesurer : faire la moyenne de 10 pressions prises toutes les 50 millisecondes ; répéter indéfiniment : si le bouton A a été appuyé, affecter de nouveau depart ; affecter à hauteur (depart - mesurer) × 8.3, arrondi avec 1 décimale ; l'écrire dans la console, afficher le titre Étage avec hauteur ÷ 3 arrondi, la hauteur en m et le sous-titre A : départ ici" />

## Comprendre le programme

- **Pourquoi la pression baisse-t-elle ?** L'air a un poids. Plus on monte, moins il reste d'air au-dessus de soi pour appuyer. En montant de 8,3 mètres, la pression baisse d'environ 1 hPa : le programme multiplie donc l'écart de pression par 8,3 pour trouver la hauteur.
- **Comment trouve-t-il l'étage ?** Il compte 3 mètres par étage : il divise la hauteur par 3 et arrondit.
- **Pourquoi mesurer dix fois ?** Une seule mesure tremble trop pour distinguer deux étages. La fonction **mesurer** fait la moyenne de dix pressions.
- **Qu'est-ce qui peut tromper la carte ?** Une porte qui claque change la pression d'un coup. La météo la change aussi, mais lentement : appuyer de nouveau sur le **bouton A** avant chaque montée.

**Défi** : adapter le calcul à un bâtiment dont les étages font 2,5 m.

<details>
<summary>Une solution</summary>

Dans le titre, remplacer 3 par 2.5 dans **hauteur ÷ 3**.

</details>

**Différence avec MicroPython** : le programme en texte compte les étages montés, et redescendre ne retire rien. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/etages).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
