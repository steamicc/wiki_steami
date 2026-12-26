---
title: Le niveau à bulle
sidebar_position: 9
description: 'Une bulle qui se centre quand la carte est à plat.'
---

<!-- cspell:ignore activites projets -->

# Le niveau à bulle

Vérifier si une table ou une étagère est bien horizontale, comme avec un niveau de maçon.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le niveau dans la page.

## Essayer

[![Carte à plat, la bulle est au centre. Carte penchée, la bulle va vers le côté le plus haut](/img/diagrams/projet-niveau.svg)](pathname:///img/diagrams/projet-niveau.svg)

1. Poser la carte sur une surface bien horizontale, écran vers le haut, puis démarrer le programme. Ne pas la bouger pendant une seconde : cette position devient le zéro.
2. Pencher la carte : la bulle part vers le côté le plus haut.
3. La poser sur le meuble à vérifier. Si la bulle est dans le carré, il est horizontal.

## À l'écran

<video src="/img/software/micropython/projets/spirit-level-video.webm" poster="/img/software/micropython/projets/spirit-level-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte s'incline et la bulle part du côté le plus haut ; à plat, elle revient au centre et le fond s'éclaircit"></video>

Une croix, un carré au centre et la bulle. Quand la carte est à plat, le fond passe du noir au gris foncé.

## Le programme

```python file=.external/micropython-steami-sample/examples/ism330dl/spirit-level/main.py simuler consigne="Attendre une seconde, puis bouger les deux inclinaisons : la bulle se déplace."

```

## Comprendre le programme

- **Comment la carte sent-elle la pente ?** L'accéléromètre mesure la pesanteur, qui tire toujours vers le bas. À plat, elle n'agit que dans un sens, à travers l'écran. Dès que la carte penche, une partie apparaît sur les côtés.
- **Que fait la carte pendant la première seconde ?** Elle fait la moyenne de 20 mesures : c'est son zéro, qu'elle retire des mesures suivantes. Démarrée sur une table penchée, elle croit donc que cette pente est horizontale.
- **Quelle précision ?** La carte est jugée à plat quand elle penche de moins de 3 degrés environ (0,05 g).

**Dossier** : <LienSample id="ism330dl/spirit-level" />.

**En Arduino** : [Le niveau à bulle](/docs/software/arduino/projets/instruments/spirit-level) attend un appui sur A pour se mettre à zéro, et affiche l'angle.

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
