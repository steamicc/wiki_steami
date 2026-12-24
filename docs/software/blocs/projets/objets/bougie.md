---
title: 'Une bougie à souffler'
sidebar_position: 2
description: 'Le microphone entend le souffle.'
---

# Une bougie à souffler

Éteindre une bougie dessinée à l'écran en soufflant sur la carte, comme une vraie.

**Matériel** : la carte seule, dans une pièce calme.

## Essayer

[![Un claquement de mains dépasse 75 dB pendant une seule image : la flamme reste allumée. Un souffle dépasse 75 dB pendant quatre images de suite : la flamme s'éteint](/img/diagrams/projet-bougie.svg)](pathname:///img/diagrams/projet-bougie.svg)

1. Attendre que la flamme danse à l'écran.
2. Souffler sur la carte, de près, pendant une seconde : la flamme se couche, puis s'éteint.
3. Appuyer sur le **bouton A** pour la rallumer.
4. Essayer de l'éteindre en claquant des mains une fois : la flamme résiste.

## À l'écran

<video src="/img/software/blocs/projets/bougie-video.webm" poster="/img/software/blocs/projets/bougie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la flamme danse, un souffle l'éteint, puis le bouton A la rallume"></video>

La bougie et sa flamme. Une fois éteinte, « A : rallumer ».

## Le programme

<Blocs sample="projets/bougie" alt="Programme en blocs : au démarrage, affecter à allumee vrai et à souffle 0 ; définir dessiner avec allumee et pointe : dessiner la cire, puis la flamme si allumee, sinon le titre A : rallumer ; répéter indéfiniment : si allumee, et si le son est plus fort que 75 dB, ajouter 1 à souffle et dessiner la flamme couchée, sinon remettre souffle à 0 et dessiner la flamme avec une pointe au hasard entre -3 et 3 ; si souffle = 4, affecter à allumee faux et dessiner ; sinon si le bouton A a été appuyé, rallumer ; attendre 60 millisecondes" />

## Comprendre le programme

- **Comment la carte sent-elle le souffle ?** Elle ne le sent pas, elle l'**entend** : l'air qui frappe le microphone fait un bruit fort.
- **Pourquoi un claquement ne suffit-il pas ?** Il est fort, mais très bref. La variable `souffle` compte les tours où le bruit dépasse 75 dB, et revient à 0 dès que le silence revient. La flamme s'éteint au quatrième tour de suite.
- **La flamme s'éteint toute seule ?** La pièce est trop bruyante : augmenter le nombre 75.
- **Pourquoi la flamme danse-t-elle ?** Sa pointe se déplace au hasard à chaque dessin.

**Défi** : demander un souffle deux fois plus long.

<details>
<summary>Une solution</summary>

Remplacer 4 par 8 dans **souffle = 4**.

</details>

**Différence avec MicroPython** : le programme en texte dessine aussi la fumée. Voir la page [en MicroPython](/docs/software/micropython/projets/objets/bougie).

**Pour comprendre** : [Le niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau).
