---
title: Écouter du Morse
sidebar_position: 11
description: 'La carte écoute avec son microphone et écrit les lettres reçues.'
---

<!-- cspell:ignore crete Novmicro -->

# Écouter du Morse

Une carte joue du Morse, une autre l'écoute et le traduit. Il n'y a ni fil ni radio entre elles : seulement du son.

**Matériel** : la carte, et de quoi faire des sons courts et longs. Le mieux est une deuxième carte ; un sifflet ou la voix conviennent aussi.

## Essayer

[![Le niveau du son au fil du temps : un son de 100 ms est un point, un son de 300 ms un trait ; après 1 seconde de silence, la carte écrit la lettre A. Un son compte s'il dépasse de 10 dB le bruit de la pièce](/img/diagrams/projet-morse-micro.svg)](pathname:///img/diagrams/projet-morse-micro.svg)

1. Sur la deuxième carte, lancer [Envoyer du Morse](/docs/software/blocs/projets/musique/envoyer-du-morse) : A joue un point, B un trait. Poser les deux cartes l'une à côté de l'autre.
2. Lancer le programme sur la première carte et rester silencieux pendant une seconde, jusqu'à lire `Ecoute`.
3. Appuyer sur A : la LED verte s'allume le temps du son. Si elle reste éteinte, rapprocher les cartes, ou relancer le programme : un bruit pendant la première seconde rend la carte moins sensible.
4. Attendre une seconde : la carte écrit E, la lettre qui s'écrit avec un seul point.
5. Envoyer SOS, trois points, trois traits, trois points, en laissant deux secondes entre les lettres. Avec des pauses plus courtes, les lettres se mélangent et la carte écrit `?`.

Seules les lettres de A à Z sont connues : un autre code donne `?`. Le bas de l'écran a la place d'une dizaine de lettres ; pour un nouveau message, relancer le programme.

## À l'écran

<video src="/img/software/blocs/projets/morse-micro-video.webm" poster="/img/software/blocs/projets/morse-micro-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la LED verte clignote avec les sons, puis l'écran écrit S, O et S, l'une après l'autre, et le texte SOS en bas"></video>

En haut, les points et les traits reçus ; au centre, la lettre ; en bas, le texte. L'écran change une fois la lettre terminée.

## Le programme

Il est long à cause de ses deux listes de 26 éléments : mieux vaut l'ouvrir dans l'éditeur que l'assembler bloc par bloc.

<Blocs sample="projets/morse-micro" alt="Programme en blocs : au démarrage, affecter à lettres les 26 lettres et à codes leurs 26 codes, mesurer le niveau sonore sur 20 millisecondes, garder dans seuil le plus fort de 50 mesures, puis ajouter 10 ; répéter indéfiniment : si niveau dépasse seuil et crete moins 10, allumer la LED verte et ajouter 20 à son ; sinon, éteindre la LED, ajouter un trait à signe si son vaut au moins 200, un point s'il vaut au moins 40, puis ajouter 20 à silence ; quand silence vaut 1000, chercher la lettre et l'afficher ; définir mesurer, message et decoder" />

## Comprendre le programme

- **Comment la carte sait-elle qu'elle entend un signal ?** Au départ, elle mesure 50 fois le bruit de la pièce et garde le plus fort dans `seuil`. Elle ajoute 10 : un son compte s'il dépasse ce bruit de 10 décibels.
- **Comment mesure-t-elle sa durée ?** Le microphone donne un niveau toutes les 20 millisecondes, et chaque mesure forte ajoute 20 à `son`. Cinq mesures de suite font 100 millisecondes, un point ; quinze font 300 millisecondes, un trait. La limite est à 200.
- **Et l'écho ?** Dans une pièce, un son traîne un peu après sa fin, et un point pourrait devenir un trait. Le programme garde donc le niveau le plus fort de la lettre dans `crete` : dès que le son baisse de 10 décibels, il est fini.
- **Comment trouve-t-elle la lettre ?** Les listes `lettres` et `codes` sont dans le même ordre. La fonction **decoder** cherche le code entendu, puis prend la lettre de même rang.
- **Pourquoi l'écran attend-il la fin de la lettre ?** Le dessiner prend du temps, et la carte pourrait manquer un point. La LED, elle, réagit tout de suite.

**Défi** : à la voix, il est difficile de savoir si le son dure assez longtemps. Faire passer la LED du vert au bleu quand le point devient un trait.

<details>
<summary>Une solution</summary>

À la place du bloc <Selon vittascience="[LED] allumer la LED vert" makecode="mettre la LED verte à ON" />, placer un bloc **si … alors … sinon** avec la condition `son` ≥ 200 :

- **alors** : éteindre la LED, puis allumer la LED bleue ;
- **sinon** : allumer la LED verte.

</details>

**Différence avec MicroPython** : le programme en texte ajoute une espace entre deux mots après trois secondes de silence, et ne montre que la fin d'un long message. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/morse-micro) ou [en Arduino](/docs/software/arduino/projets/musique/morse-micro).

**Pour la classe** : l'étape 4 de la fiche [Envoyer des messages en code Morse](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i06-code-morse) du Wiki@LAB utilise ce programme, avec deux cartes par groupe.

**Voir aussi** : [Écrire en Morse](/docs/software/blocs/projets/musique/morse-code), où les points et les traits se saisissent avec la croix.

**Pour comprendre** : [Le niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau) et [Compter des claquements](/docs/software/blocs/explorer/son/microphone/claquements).
