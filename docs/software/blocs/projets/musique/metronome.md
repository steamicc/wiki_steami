---
title: 'Un métronome'
sidebar_position: 4
description: 'Battre la mesure, du plus lent au plus rapide.'
---

# Un métronome

Donner le rythme à un musicien, avec un son bien régulier. Le premier temps de chaque mesure est plus aigu, pour ne pas se perdre.

**Matériel** : la carte seule.

## Essayer

[![À 100 battements par minute, 600 millisecondes séparent deux battements : 60 000 millisecondes dans une minute, divisées par 100. Le premier battement de chaque mesure de quatre temps est plus aigu](/img/diagrams/projet-metronome.svg)](pathname:///img/diagrams/projet-metronome.svg)

| Bouton                          | Ce qu'il fait                                  |
| ------------------------------- | ---------------------------------------------- |
| **A**                           | lance ou arrête le métronome                   |
| **Haut** et **bas** de la croix | cinq battements par minute de plus ou de moins |

## À l'écran

<video src="/img/software/blocs/projets/metronome-video.webm" poster="/img/software/blocs/projets/metronome-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bouton A lance le métronome, la croix change le tempo, puis le bouton A l'arrête"></video>

Le grand nombre est le **tempo**, en battements par minute (bpm).

## Le programme

<Blocs sample="projets/metronome" alt="Programme en blocs : au démarrage, affecter à tempo 100, à actif faux, à temps 0, noter l'heure dans dernier et afficher ; définir afficher avec tempo et actif ; répéter indéfiniment : A inverse actif, Haut ajoute 5 au tempo jusqu'à 200, Bas retire 5 jusqu'à 40 ; si actif et si les millisecondes écoulées depuis dernier atteignent 60000 ÷ tempo, noter l'heure, jouer 1760 Hz si temps = 0 sinon 880 Hz, puis avancer temps avec le reste de la division par 4 ; attendre 5 millisecondes" />

## Comprendre le programme

- **Combien de temps entre deux battements ?** Une minute compte 60 000 millisecondes. À 100 battements par minute, il faut attendre 60 000 ÷ 100 = 600 ms.
- **Pourquoi ne pas faire une simple pause de 600 ms ?** Le programme regarde plutôt l'heure à chaque tour de boucle, et joue un son quand le moment est venu. Les boutons répondent donc même pendant que le métronome bat.

**Défi** : battre une valse, à trois temps.

<details>
<summary>Une solution</summary>

Remplacer 4 par 3 dans **reste de temps + 1 ÷ 4**.

</details>

**Différence avec MicroPython** : le programme en texte choisit aussi le nombre de temps et reste plus juste sur la durée. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/metronome).

**Pour comprendre** : [Buzzer](/docs/software/blocs/explorer/son/buzzer).
