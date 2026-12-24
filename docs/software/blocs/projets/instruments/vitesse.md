---
title: 'Mesurer une vitesse sans contact'
sidebar_position: 4
description: 'Deux distances et une durée donnent une vitesse.'
---

<!-- cspell:ignore duree -->

# Mesurer une vitesse sans contact

Mesurer la vitesse d'une main qui s'approche, sans la toucher. La carte fait comme un radar de bord de route très simple : elle chronomètre un passage entre deux lignes invisibles.

**Matériel** : la carte seule.

## Essayer

[![La carte est posée écran vers le haut et la main descend vers elle. Le chronomètre démarre quand la main passe à 60 cm et s'arrête quand elle passe à 20 cm. Elle a parcouru 40 cm : 0,4 m en 0,5 s donnent 0,8 m/s](/img/diagrams/projet-vitesse.svg)](pathname:///img/diagrams/projet-vitesse.svg)

1. Poser la carte sur une table, écran vers le haut.
2. Placer la main au-dessus, à plus de 60 cm.
3. Descendre la main vers la carte, à vitesse régulière, jusqu'à moins de 20 cm.
4. Lire la vitesse, puis relever la main avant de recommencer.

Deux messages peuvent apparaître :

- **Reculer** : quelque chose est déjà à moins de 60 cm. Dégager la place au-dessus de la carte.
- **Trop vite** : la main est passée en moins de 0,35 seconde, trop peu pour une mesure sérieuse. Recommencer plus lentement.

## À l'écran

<video src="/img/software/blocs/projets/vitesse-video.webm" poster="/img/software/blocs/projets/vitesse-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : une main s'approche trois fois, de plus en plus vite ; la vitesse s'affiche, et la dernière fois l'écran répond Trop vite"></video>

Au centre, la dernière vitesse, en mètres par seconde (m/s). Avant la mesure, le message « Approcher » dit que la carte est prête.

## Le programme

<Blocs sample="projets/vitesse" alt="Programme en blocs : répéter indéfiniment : attendre_libre, dire Approcher, attendre 600, noter l'heure dans debut, attendre 200, affecter à duree les millisecondes écoulées ; si duree < 350, dire Trop vite, sinon affecter à vitesse 400 ÷ duree arrondi avec 2 décimales, l'écrire dans la console et l'afficher en m/s ; attendre 3 secondes ; définir dire avec texte ; définir attendre avec ligne : mesurer la distance, et recommencer tant que distance < 0 ou distance > ligne ; définir attendre_libre : dire Reculer si un objet est à moins de 600, et attendre qu'il parte" />

## Comprendre le programme

- **D'où vient la vitesse ?** Entre les deux lignes, la main parcourt 40 cm, soit 400 mm. Le programme divise 400 par la durée en millisecondes : des millimètres divisés par des millisecondes donnent directement des mètres par seconde.
- **Pourquoi la valeur est-elle approchée ?** Le capteur de distance ne fait que cinq mesures par seconde. La main franchit donc souvent une ligne entre deux mesures, et l'erreur grandit avec la vitesse, surtout au-delà de 0,5 m/s.
- **Une fonction, deux usages** : **attendre** guette le passage d'une ligne. Elle sert deux fois, avec 600 puis avec 200.
- **Pourquoi attendre que la place soit libre ?** Sans **attendre_libre**, un objet déjà posé près de la carte donnerait une vitesse absurde.

**Défi** : afficher la vitesse en km/h.

<details>
<summary>Une solution</summary>

Un mètre par seconde vaut 3,6 km/h. Remplacer **400** par **1440** dans le calcul de `vitesse`, et l'unité « m/s » par « km/h ».

</details>

**Différence avec MicroPython** : le programme en texte garde aussi le record et vérifie que la main ne repart pas. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/vitesse).

**Pour comprendre** : [Mesurer la distance](/docs/software/blocs/explorer/distance/mesurer).
