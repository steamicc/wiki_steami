---
title: "Des lucioles qui s'accordent"
sidebar_position: 2
description: 'Chaque carte se règle sur ses voisines, sans chef.'
---

<!-- cspell:ignore projets ecouter -->

# Des lucioles qui s'accordent

Voir des cartes se mettre à briller ensemble, sans chef. Certaines lucioles font de même, la nuit, dans la nature.

**Matériel** : deux cartes ou plus, avec ce même programme et la [pile radio](/docs/software/preparer/pile-radio) sur chacune.

<Vittascience>

Sans carte, ouvrir le programme dans la [page à deux éditeurs](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).

</Vittascience>

<MakeCode>

Sans carte, le simulateur suffit : une ligne, sous la carte simulée, joue une deuxième carte. Y écrire 1, puis 2, puis 3, en validant avec **Entrée** : chaque nouveau nombre est un éclat de cette carte.

</MakeCode>

## Essayer

[![Deux cartes brillent toutes les trois secondes, mais pas en même temps. À chaque éclat de sa voisine, chacune rapproche le sien de 30 % de l'écart. Au bout de quelques éclats, elles brillent presque ensemble](/img/diagrams/projet-lucioles.svg)](pathname:///img/diagrams/projet-lucioles.svg)

1. Démarrer les cartes l'une après l'autre et les poser côte à côte. Chacune brille toutes les trois secondes, à son propre rythme.
2. Regarder sans rien toucher : après quelques éclats, elles se rapprochent.
3. Attendre qu'elles brillent presque en même temps.
4. Redémarrer une carte : elle repart décalée, puis s'accorde de nouveau.

## À l'écran

<video src="/img/software/blocs/projets/lucioles-video.webm" poster="/img/software/blocs/projets/lucioles-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois lucioles côte à côte brillent d'abord chacune à son rythme, puis de plus en plus ensemble"></video>

Une luciole, dont le corps devient jaune quand elle brille ; la LED verte s'allume en même temps. En bas, « Voisines » donne le nombre de cartes entendues.

## Le programme

<Blocs sample="projets/lucioles" alt="Programme en blocs : au démarrage, écouter la radio, mettre eclats et avant à 0 et avance au hasard entre 0 et 3000 ; répéter indéfiniment : faire la somme des valeurs annoncées par les voisines ; affecter à passe le temps écoulé plus avance ; si la somme a changé, ajouter à avance 0,3 fois l'écart avec la voisine ; si passe atteint 3000, ajouter 1 à eclats, l'annoncer et allumer la LED verte ; éteindre au bout de 400 millisecondes ; définir dessiner avec allumee et voisines" />

## Comprendre le programme

- **Comment une carte sait-elle que sa voisine brille ?** Chacune annonce par radio le nombre de fois où elle a brillé. Quand la **somme** de ces nombres change, une voisine vient de briller.
- **Comment se rapprochent-elles ?** À chaque éclat d'une voisine, la carte avance ou recule un peu le sien, de 30 % de l'écart. Comme l'autre fait pareil, l'écart fond vite.
- **Pourquoi pas 100 % d'un coup ?** Avec plusieurs voisines, la carte sauterait de l'une à l'autre à chaque éclat. De petites corrections tiennent compte de toutes.
- **Pourquoi l'accord n'est-il pas parfait ?** Une annonce met un court instant à arriver. Entre deux cartes simulées dans Vittascience, il reste environ deux dixièmes de seconde d'écart.

**Défi** : faire briller la LED en bleu tant que la carte n'entend aucune voisine.

<details>
<summary>Une solution</summary>

Autour du bloc qui allume la LED, ajouter un **si … sinon** : si **longueur de cartes = 0**, allumer en bleu, sinon en vert. À l'extinction, éteindre les deux couleurs.

</details>

**Différence avec MicroPython** : en texte, une voisine trop lointaine ne compte pas. Voir la page [en MicroPython](/docs/software/micropython/projets/plusieurs/lucioles).

**Pour comprendre** : [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
