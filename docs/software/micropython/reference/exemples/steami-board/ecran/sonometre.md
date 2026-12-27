---
title: 'Exemple sound_level_demo.py : sonomètre'
sidebar_position: 14
sidebar_label: 'Sonomètre'
description: 'Exemple sound_level_demo.py de la bibliothèque steami_screen de MicroPython : un sonomètre qui affiche le niveau sonore du microphone sur une jauge en anneau.'
---

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple sound_level_demo.py : sonomètre

Exemple `sound_level_demo.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : afficher le niveau sonore mesuré par le microphone sur une jauge en anneau et en grands chiffres, avec le rouge au-dessus de 85 dB.

## Ce qu'on observe

Un anneau gris foncé, ouvert en bas, suit le bord de l'écran, de `30` à `100` : il se remplit de gris clair en proportion du niveau sonore, et passe au rouge au-dessus de 85 dB. À l'intérieur, `Sound level` en haut, le niveau en grands chiffres blancs, par exemple `55.3`, avec `dB` en dessous, et `IMP34DT05` en gris foncé en bas. L'image est refaite moins de cinq fois par seconde : la pause de 200 ms s'ajoute au temps de dessiner l'image et de l'envoyer, environ 74 ms pour l'envoi seul sur une V1c. Une voix près de la carte remplit l'anneau ; dans le silence, il redescend. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, et le rouge y devient un gris à peine différent du gris clair : le passage des 85 dB s'y voit mal.

<video src="/img/software/micropython/exemples/sonometre-video.webm" poster="/img/software/micropython/exemples/sonometre-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran : le bruit augmente et l'anneau se remplit ; au-dessus de 85 dB il devient rouge, puis il redescend avec le bruit"></video>

Le niveau est une estimation en dB SPL, corrigée seulement si la carte a reçu un étalonnage du microphone (voir [Ce que vaut l'estimation](/docs/software/micropython/explorer/son/microphone/niveau#ce-que-vaut-lestimation)). Le commentaire de l'exemple donne 30 à 50 dB pour une pièce calme ; sur une V1c posée à côté d'un ordinateur allumé, le calme donne plutôt 50 à 53 dB.

L'exemple n'écrit rien dans la console. Seule la bibliothèque y écrit la ligne de la release, puis, si le microphone n'envoie aucun son, `[STeaMi] Microphone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)` : l'anneau reste alors vide, et l'écran affiche `--` à la place du niveau, sans nom en bas.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/sound_level_demo.py

```

## Comment ça marche

`Microphone` utilise le [microphone IMP34DT05](/docs/hardware/main-components/sensors/imp34dt05), présent sur les trois releases (voir [Microphone](../../../../explorer/son/microphone/index.md)). L'écran est créé et démarré avant le microphone, qui réserve lui aussi de la mémoire vive pour ses tampons (voir [La mémoire et l'arrêt](../../../../explorer/son/microphone/index.md#la-mémoire-et-larrêt)). `set_window(200)` mesure ensuite le niveau sur des fenêtres de 200 ms.

À chaque tour, le programme lit une seule fois le niveau, dans `db` : l'anneau et le nombre viennent de la même mesure. `read()` n'attend pas, sauf au premier appel : il rend le niveau de la dernière fenêtre terminée, ou `nan` sans microphone.

Le widget est décrit dans [Jauge](../../../../explorer/ecran/widgets/jauge.md) ; voici ce que cet exemple y règle.

- `gauge(db, min_val=30, max_val=100, color=…)` trace l'anneau, avant le texte, qui s'écrit par-dessus. La couleur se choisit à chaque image : `RED if db > 85 else LIGHT` vaut le rouge au-dessus de 85 dB, le gris clair sinon. Sous 30 dB, l'anneau reste vide ; au-dessus de 100 dB, il reste plein. `nan` le laisse vide.
- `value(round(db, 1), unit="dB")` écrit le niveau avec un chiffre après le point, et `--` pour `nan`.
- `subtitle(microphone.chip())` écrit `IMP34DT05` en bas ; quand le microphone manque, `chip()` renvoie un texte vide, qui n'affiche rien.

Le microphone tourne en continu, y compris pendant que l'écran se dessine : sa conversion, faite à chaque interruption du DMA, prend un peu de temps au processeur. Au clic sur **Arrêter**, le bloc `finally` efface l'écran.

## En Arduino

Le même exemple s'appelle [ScreenSoundLevel](../../../../../arduino/reference/exemples/steami-board/ecran/sonometre.md) dans la bibliothèque Arduino, avec le même écran.
