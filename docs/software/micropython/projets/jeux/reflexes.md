---
title: Le jeu de réflexes
sidebar_position: 9.5
description: 'Pencher, appuyer ou couvrir : la carte donne un ordre et mesure le temps mis pour obéir.'
---

<!-- cspell:ignore activites projets reflexes -->

# Le jeu de réflexes

La carte donne un ordre : pencher, appuyer ou couvrir. Il faut le lire, choisir le bon geste et le faire, le plus vite possible. Après dix manches, elle calcule la moyenne.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Essayer

[![Les trois ordres. PENCHER, avec une pente : incliner la carte du côté indiqué. APPUYER, avec une flèche : appuyer sur la flèche indiquée de la croix. COUVRIR, avec un disque : approcher la main du capteur de distance](/img/diagrams/projet-reflexes.svg)](pathname:///img/diagrams/projet-reflexes.svg)

1. Lancer le programme et poser la carte à plat.
2. Appuyer sur A, puis attendre, la carte à plat et les mains à côté.
3. Un ordre apparaît : obéir aussitôt. L'écran donne le temps, en millisecondes.
4. Sans réponse au bout de 5 secondes, la manche compte 5000 ms.
5. Après dix manches, lire la moyenne et le meilleur temps, puis passer la carte à quelqu'un d'autre et comparer.

## À l'écran

<video src="/img/software/micropython/projets/reflexes-video.webm" poster="/img/software/micropython/projets/reflexes-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : des ordres se suivent, couvrir le capteur, pencher à droite, appuyer en bas ; après chaque geste, l'écran écrit Bravo et le temps, puis la moyenne des dix manches"></video>

Chaque ordre a sa couleur et son dessin : une pente jaune pour pencher, une flèche verte pour appuyer, un disque bleu pour couvrir.

## Dans la console

Une ligne par manche, par exemple `Manche 1 : PENCHER à gauche, 640 ms`, puis la moyenne et le meilleur temps.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/reflexes/main.py simuler consigne="Appuyer sur A et attendre l'ordre. PENCHER : le curseur Inclinaison gauche / droite. APPUYER : la croix. COUVRIR : le curseur Distance sous 100 mm. Tout remettre à plat et loin ensuite."

```

## Comprendre le programme

- **Pourquoi attendre un temps différent à chaque manche ?** Avec une attente toujours égale, on finirait par la deviner et par bouger avant l'ordre.
- **Peut-on tricher en gardant la carte penchée ?** Non. `attendre_repos()` recommence l'attente tant que la carte n'est pas à plat, les mains à côté.
- **Pourquoi est-ce plus lent qu'un simple appui ?** Il faut d'abord reconnaître l'ordre, puis choisir le geste. Ce choix prend du temps : comparer avec [Le chronomètre de réaction](/docs/software/micropython/projets/jeux/reaction-timer), où il n'y a qu'un seul geste.
- **Les temps sont-ils exacts ?** Pas tout à fait. Le capteur de distance mesure environ 25 fois par seconde : le temps de COUVRIR peut compter jusqu'à 40 ms de trop.

**Défi** : compter 5000 ms aussi quand on appuie sur la mauvaise flèche.

<details>
<summary>Une solution</summary>

Ajouter `ticks_add` à l'import de `time` :

```python norun
from time import sleep_ms, ticks_add, ticks_diff, ticks_ms
```

Puis, dans `jouer_manche()`, ajouter ces lignes à la fin de la boucle `while`. Une mauvaise flèche recule le départ de 5 secondes :

```python norun
        if action == 'APPUYER':
            for nom in FLECHES:
                if nom != cote and boutons.was_pressed(nom):
                    debut = ticks_add(debut, -LIMITE_MS)
```

</details>

**Dossier** : <LienSample id="projets/reflexes" />.

**Voir aussi** : [Le jeu de Simon](/docs/software/micropython/projets/jeux/simon), pour jouer avec sa mémoire.

**En Arduino** : [Le jeu de réflexes](/docs/software/arduino/projets/jeux/reflexes).

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer) et [Orientation et chute](/docs/software/micropython/explorer/mouvement/orientation).
