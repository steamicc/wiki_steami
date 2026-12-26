---
title: Une bougie à souffler
sidebar_position: 2
description: 'Souffler sur la carte éteint la flamme.'
---

<!-- cspell:ignore activites projets -->

# Une bougie à souffler

Éteindre une bougie dessinée à l'écran en soufflant sur la carte, comme une vraie.

**Matériel** : la carte seule, dans une pièce calme.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, montre la bougie dans la page.

## Essayer

[![Un claquement de mains dépasse 75 dB pendant une seule image : la flamme reste allumée. Un souffle dépasse 75 dB pendant quatre images de suite : la flamme s'éteint](/img/diagrams/projet-bougie.svg)](pathname:///img/diagrams/projet-bougie.svg)

1. Attendre que la flamme danse à l'écran.
2. Souffler sur la carte, de près, pendant une seconde : la flamme se couche, puis s'éteint.
3. Regarder la fumée monter, puis appuyer sur le **bouton A** pour rallumer.
4. Essayer de l'éteindre en claquant des mains une fois : la flamme résiste.

## À l'écran

<video src="/img/software/micropython/projets/bougie-video.webm" poster="/img/software/micropython/projets/bougie-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la flamme danse, un souffle l'éteint, un filet de fumée monte, puis le bouton A la rallume"></video>

La bougie et sa flamme. Une fois éteinte, un filet de fumée, puis « A : rallumer ».

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/bougie/main.py simuler consigne="Monter Bruit au-dessus de 75 dB pour souffler la bougie, puis le baisser. A la rallume."

```

## Comprendre le programme

- **Comment la carte sent-elle le souffle ?** Elle ne le sent pas, elle l'**entend** : l'air qui frappe le microphone fait un bruit fort.
- **Pourquoi un claquement ne suffit-il pas ?** Il est fort, mais très bref. La flamme s'éteint seulement si le bruit dépasse 75 dB (`SEUIL_DB`) pendant quatre images de suite.
- **La flamme s'éteint toute seule ?** La pièce est trop bruyante : augmenter `SEUIL_DB`.

**Défi** : fabriquer une bougie farceuse, qui se rallume toute seule au bout de quelques secondes.

<details>
<summary>Une solution</summary>

`etape` compte déjà les images depuis l'extinction :

```python norun
        if boutons.was_pressed('A') or etape > 40:
            allumee = True
            images_fortes = 0
            print('Allumée')
```

</details>

**Dossier** : <LienSample id="projets/bougie" />.

**En Arduino** : [Une bougie à souffler](/docs/software/arduino/projets/objets/bougie).

**Pour comprendre** : [Le niveau sonore](/docs/software/micropython/explorer/son/microphone/niveau).
