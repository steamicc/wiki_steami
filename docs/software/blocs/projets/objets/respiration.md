---
title: 'Une respiration guidée'
sidebar_position: 3
description: 'Un cercle grandit et rétrécit, au rythme du souffle.'
---

# Une respiration guidée

Respirer calmement en suivant un cercle qui grandit et rétrécit. Quelques minutes à ce rythme aident à se détendre.

**Matériel** : la carte seule.

## Essayer

[![Le cercle grandit quand on inspire, garde sa taille quand on bloque sa respiration, puis rétrécit plus lentement quand on souffle](/img/diagrams/projet-respiration.svg)](pathname:///img/diagrams/projet-respiration.svg)

1. S'asseoir confortablement et poser la carte devant soi.
2. **Inspire** : inspirer pendant que le cercle grandit.
3. **Bloque** : retenir sa respiration, 2 secondes.
4. **Souffle** : souffler pendant que le cercle rétrécit, plus lentement.
5. Continuer quelques minutes.

Le rythme ne convient pas ? Reprendre sa respiration normale, sans forcer.

## À l'écran

<video src="/img/software/blocs/projets/respiration-video.webm" poster="/img/software/blocs/projets/respiration-video.webp" autoPlay loop muted playsInline width="360" style={{maxWidth: '100%', borderRadius: '50%'}} aria-label="Vidéo de la carte : le cercle grandit avec le mot Inspire, s'arrête avec le mot Bloque, puis rapetisse avec le mot Souffle"></video>

Un cercle bleu et, au centre, ce qu'il faut faire : « Inspire », « Bloque » ou « Souffle ».

## Le programme

<Blocs sample="projets/respiration" alt="Programme en blocs : définir dessiner avec texte et rayon : effacer l'écran, dessiner un cercle plein bleu au centre et le texte par-dessus ; répéter indéfiniment : faire passer rayon de 20 à 57, de 1 en 1, dessiner Inspire et attendre 60 millisecondes ; dessiner Bloque, attendre 2 secondes ; faire descendre rayon de 57 à 20, de 1 en 1, dessiner Souffle et attendre 110 millisecondes" />

## Comprendre le programme

- **Comment le cercle grandit-il ?** Une boucle augmente le rayon de 1, dessine, attend un peu, et recommence.
- **Comment rétrécit-il ?** Avec la même boucle, mais elle retire 1 au rayon à chaque tour.
- **Pourquoi souffler dure-t-il plus longtemps ?** L'attente entre deux dessins est plus longue : 110 millisecondes en soufflant, 60 en inspirant.

**Défi** : ralentir l'inspiration.

<details>
<summary>Une solution</summary>

Augmenter la première attente, par exemple de 60 à 90 millisecondes.

</details>

**Différence avec MicroPython** : le programme en texte se met en pause avec A, et ses durées ne dépendent pas de la vitesse du dessin. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/respiration).

**Pour comprendre** : [Dessiner des formes](/docs/software/blocs/explorer/ecran/dessiner).
