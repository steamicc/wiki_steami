---
title: Un thermomètre mini-maxi
sidebar_position: 3
description: 'La température, et ses extrêmes depuis le départ.'
---

<!-- cspell:ignore activites projets -->

# Un thermomètre mini-maxi

Savoir jusqu'où la température est descendue et montée, même sans avoir regardé. La carte retient la valeur la plus basse et la plus haute, comme un thermomètre de jardin.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le thermomètre dans la page.

## Essayer

[![La température monte et descend. Le maximum ne la suit que lorsqu'elle monte plus haut que lui ; le minimum, que lorsqu'elle descend plus bas](/img/diagrams/projet-mini-maxi.svg)](pathname:///img/diagrams/projet-mini-maxi.svg)

1. Démarrer le programme : le minimum et le maximum valent la première mesure.
2. Réchauffer le capteur en soufflant doucement sur la carte : le maximum monte.
3. Attendre que la carte refroidisse : la température redescend, mais le maximum reste à sa place.
4. Laisser la carte près d'une fenêtre pendant quelques heures, puis lire les deux valeurs.
5. Appuyer sur le **bouton A** pour tout recommencer à partir de la température du moment.

## À l'écran

<video src="/img/software/micropython/projets/thermometre-mini-maxi-video.webm" poster="/img/software/micropython/projets/thermometre-mini-maxi-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la température descend à 6 °C puis monte à 33 °C ; l'aiguille bleue reste au plus bas, la rouge au plus haut, puis le bouton A les remet sur la température du moment"></video>

Le cadran va de -10 à 50 °C et porte trois aiguilles :

- **blanche** : la température en ce moment ;
- **bleue** : la plus basse ;
- **rouge** : la plus haute.

En bas, la température, puis le minimum et le maximum.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/thermometre-mini-maxi/main.py simuler consigne="Monter puis baisser la Température : les deux extrêmes restent marqués. A les efface."

```

## Comprendre le programme

- **Comment garder le minimum ?** `min(mini, temperature)` donne le plus petit des deux nombres. Le minimum ne change donc que si la nouvelle mesure est plus basse que lui. `max()` fait l'inverse pour le maximum.
- **Pourquoi partir de la première mesure ?** En partant de 0, le minimum resterait bloqué à 0 dans une pièce chauffée : aucune mesure ne descendrait plus bas.
- **Tracer une courbe** : la console écrit un nom devant chaque nombre. L'onglet [Courbes](/docs/software/micropython/outils/steami-python/courbes) de STeaMi Python peut donc les tracer.

**Défi** : faire biper la carte quand la température dépasse 30 °C.

<details>
<summary>Une solution</summary>

Importer `tone`, puis ajouter une condition dans la boucle :

```python norun
from steami import Buttons, Screen, Temperature, tone
```

```python norun
    if temperature > 30:
        tone(880, 200)
        print('Trop chaud !')
```

</details>

**Dossier** : <LienSample id="projets/thermometre-mini-maxi" />.

**En Arduino** : [Un thermomètre mini-maxi](/docs/software/arduino/projets/instruments/thermometre-mini-maxi).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/micropython/explorer/environnement/mesurer).
