---
title: Écouter du Morse
sidebar_position: 11
description: 'La carte écoute avec son microphone et écrit les lettres reçues.'
---

<!-- cspell:ignore activites projets crete -->

# Écouter du Morse

Une carte joue du Morse, une autre l'écoute et le traduit. Il n'y a ni fil ni radio entre elles : seulement du son.

**Matériel** : la carte, et de quoi faire des sons courts et longs. Le mieux est une deuxième carte ; un sifflet ou la voix conviennent aussi.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le décodeur dans la page.

## Essayer

[![Le niveau du son au fil du temps : un son de 100 ms est un point, un son de 300 ms un trait ; après 1 seconde de silence, la carte écrit la lettre A. Un son compte s'il dépasse de 10 dB le bruit de la pièce](/img/diagrams/projet-morse-micro.svg)](pathname:///img/diagrams/projet-morse-micro.svg)

1. Sur la deuxième carte, lancer [Envoyer du Morse](/docs/software/micropython/projets/musique/envoyer-du-morse) : A joue un point, B un trait. Poser les deux cartes l'une à côté de l'autre.
2. Lancer le programme sur la première carte et rester silencieux pendant une seconde, jusqu'à lire `J'écoute`.
3. Appuyer sur A : la LED verte s'allume le temps du son. Si elle reste éteinte, rapprocher les cartes, ou relancer le programme : un bruit pendant la première seconde rend la carte moins sensible.
4. Attendre une seconde : la carte écrit E, la lettre qui s'écrit avec un seul point.
5. Envoyer SOS, trois points, trois traits, trois points, en laissant deux secondes entre les lettres. Avec des pauses plus courtes, les lettres se mélangent et la carte écrit `?`.

Trois secondes de silence ajoutent une espace entre deux mots. Seules les lettres de A à Z sont connues : un autre code donne `?`.

## À l'écran

<video src="/img/software/micropython/projets/morse-micro-video.webm" poster="/img/software/micropython/projets/morse-micro-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la LED verte clignote avec les sons, puis l'écran écrit S, O et S, l'une après l'autre, et le texte SOS en bas"></video>

En haut, les points et les traits reçus ; au centre, la lettre ; en bas, la fin du texte. L'écran change une fois la lettre terminée.

## Dans la console

Le seuil choisi, en décibels, puis chaque signe dès qu'il est entendu, par exemple `Trait -> .-`, la lettre trouvée, `Lettre : A`, et le texte, `Texte  : A`.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/morse-micro/main.py simuler consigne="Attendre J'écoute, puis monter le curseur Bruit et le redescendre : un trait, ou un point si le geste est très rapide. Une seconde plus tard, la lettre s'affiche."

```

## Comprendre le programme

- **Comment la carte sait-elle qu'elle entend un signal ?** Au départ, elle mesure le bruit de la pièce. Un son compte ensuite s'il est plus fort de 10 décibels : c'est `MARGE_DB`.
- **Comment mesure-t-elle sa durée ?** Le microphone donne un niveau toutes les 20 millisecondes. La carte compte ces mesures : 5 mesures fortes de suite font 100 millisecondes, un point ; 15 font 300 millisecondes, un trait. La limite est à 200.
- **Et l'écho ?** Dans une pièce, un son traîne un peu après sa fin, et un point pourrait devenir un trait. Le programme garde donc le niveau le plus fort de la lettre, `crete` : dès que le son baisse de 10 décibels, il est fini.
- **Pourquoi l'écran attend-il la fin de la lettre ?** Le dessiner prend plusieurs dizaines de millisecondes. Pendant ce temps, la carte pourrait manquer un point. La LED, elle, réagit tout de suite.

**Défi** : à la voix, il est difficile de savoir si le son dure assez longtemps. Faire passer la LED du vert au bleu quand le point devient un trait.

<details>
<summary>Une solution</summary>

Remplacer la ligne `led.on(Led.GREEN)` par ces deux lignes :

```python norun
            led.off()
            led.on(Led.BLUE if son >= TRAIT_MS else Led.GREEN)
```

</details>

**Dossier** : <LienSample id="projets/morse-micro" />.

**Voir aussi** : [Le décodeur Morse](/docs/software/micropython/projets/musique/morse-code), où les points et les traits se saisissent avec la croix.

**En Arduino** : [Écouter du Morse](/docs/software/arduino/projets/musique/morse-micro).

**Pour comprendre** : [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau) et [Compter des claquements](/docs/software/micropython/explorer/son/microphone/claquements).
