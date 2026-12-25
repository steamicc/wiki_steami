---
title: Réseau de cartes qui partagent leur distance
sidebar_position: 6
description: 'Chaque carte annonce sa mesure et affiche celles des autres.'
---

<!-- cspell:ignore activites projets -->

# Réseau de cartes qui partagent leur distance

Lire sur une carte la distance mesurée par les autres, sans aucun fil.

**Matériel** : au moins deux cartes, avec la [pile radio](/docs/software/preparer/pile-radio) et le même programme sur chacune.

## Essayer

[![Trois cartes. Chacune mesure sa propre distance, l'annonce par radio, et affiche aussi celles des deux autres](/img/diagrams/projet-reseau-distances.svg)](pathname:///img/diagrams/projet-reseau-distances.svg)

1. Démarrer les cartes à quelques mètres les unes des autres.
2. Passer la main au-dessus d'une carte : sa distance change sur son écran.
3. Regarder l'écran des autres : la même distance arrive peu après.

## À l'écran

<video src="/img/software/blocs/projets/ble-steami-adv-video.webm" poster="/img/software/blocs/projets/ble-steami-adv-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : trois cartes affichent leur distance et celles des deux autres ; une main approche d'une carte et sa nouvelle distance arrive aussitôt sur les autres"></video>

Le nom de la carte en haut, `STeaMi-` et quatre caractères. En dessous, `Moi :` suivi de sa distance en millimètres, puis celles des quatre cartes au signal le plus fort.

## Le programme

<Blocs sample="activites/ble-steami-adv" alt="Programme en blocs : une fonction centrer_x qui renvoie l'abscisse d'un texte centré ; au démarrage, nom_carte reçoit le nom par défaut de la carte, écrit dans la console, diffuser toutes les 150 ms, démarrer l'écoute des appareils ; répéter indéfiniment, distance_locale reçoit la distance en mm, diffuser le nom nom_carte et la valeur distance_locale sur 2 octets, cartes reçoit les appareils dont le nom commence par STeaMi ; pour chaque nom de cartes, si nouvelle diffusion de nom reçue et valeur diffusée par nom non nulle, écrire dans la console Reçu de, le nom, la valeur et mm ; lignes reçoit, pour les 4 premières cartes qui ont une valeur, les 4 derniers caractères du nom et la distance ; effacer l'écran, écrire nom_carte en haut, Moi : et distance_locale, puis chaque ligne, actualiser l'écran, attendre 200 millisecondes" />

## Comprendre le programme

- **Les cartes se connectent-elles entre elles ?** Non. Chacune envoie de petites **annonces** Bluetooth que toutes les autres peuvent entendre, comme une personne qui parle à voix haute dans une pièce.
- **Pourquoi un peu de retard ?** La radio ne peut pas parler et écouter en même temps : elle alterne, et une distance met quelques secondes au plus à arriver.
- **Comment une carte disparaît-elle de l'écran ?** Quand rien n'a été entendu d'elle depuis 3 secondes.

**Différence avec MicroPython** : l'écran du programme en texte garde les dernières cartes entendues, et non celles au signal le plus fort. Voir la page [en MicroPython](/docs/software/micropython/projets/plusieurs/ble-steami-adv).

**Pour comprendre** : [Mesurer la distance](/docs/software/blocs/explorer/distance/mesurer) et [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio).
