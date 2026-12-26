---
title: Mesurer une vitesse sans contact
sidebar_position: 5
description: 'Deux distances et une durée donnent une vitesse.'
---

<!-- cspell:ignore activites projets -->

# Mesurer une vitesse sans contact

Mesurer la vitesse d'une main qui s'approche, sans la toucher. La carte fait comme un radar de bord de route très simple : elle chronomètre un passage entre deux lignes invisibles.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance la mesure dans la page.

## Essayer

[![La carte est posée écran vers le haut et la main descend vers elle. Le chronomètre démarre quand la main passe à 60 cm et s'arrête quand elle passe à 20 cm. Elle a parcouru 40 cm : 0,4 m en 0,5 s donnent 0,8 m/s](/img/diagrams/projet-vitesse.svg)](pathname:///img/diagrams/projet-vitesse.svg)

1. Poser la carte sur une table, écran vers le haut.
2. Placer la main au-dessus, à plus de 60 cm.
3. Descendre la main vers la carte, à vitesse régulière, jusqu'à moins de 20 cm.
4. Lire la vitesse, puis relever la main avant de recommencer.

Deux messages peuvent apparaître :

- **Reculer** : quelque chose est déjà à moins de 60 cm. Dégager la place au-dessus de la carte.
- **Trop vite** : la main est passée en moins de 0,35 seconde, trop peu pour une mesure sérieuse. Recommencer plus lentement.

## À l'écran

<video src="/img/software/micropython/projets/vitesse-video.webm" poster="/img/software/micropython/projets/vitesse-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : une main s'approche trois fois, de plus en plus vite ; la vitesse s'affiche, le record change, et la dernière fois l'écran répond Trop vite"></video>

Au centre, la dernière vitesse, en mètres par seconde (m/s). En bas, en vert, le record.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/vitesse/main.py simuler consigne="Mettre Distance à 1000 mm, puis descendre le curseur sous 200 mm, en une seconde ou deux."

```

## Comprendre le programme

- **D'où vient la vitesse ?** Entre les deux lignes, la main parcourt 40 cm, soit 0,4 m. La carte divise cette distance par le temps du passage.
- **Pourquoi la valeur est-elle approchée ?** Le capteur de distance ne fait que cinq mesures par seconde. La main franchit donc souvent une ligne entre deux mesures, et l'erreur grandit avec la vitesse, surtout au-delà de 0,5 m/s.

**Défi** : afficher la vitesse en km/h.

<details>
<summary>Une solution</summary>

Une heure compte 3 600 secondes et un kilomètre 1 000 mètres : il faut multiplier par 3,6. Seul l'affichage change :

```python norun
    ecran.value('{:.1f}'.format(vitesse * 3.6), unit='km/h')
    ecran.subtitle('Record {:.1f}'.format(record * 3.6), color=GREEN)
```

</details>

**Dossier** : <LienSample id="projets/vitesse" />.

**En Arduino** : [Mesurer une vitesse sans contact](/docs/software/arduino/projets/instruments/vitesse).

**Pour comprendre** : [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer).
