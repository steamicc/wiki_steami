---
title: 'Un niveau à bulle'
sidebar_position: 9
description: "Une bulle qui suit l'inclinaison de la carte."
---

# Un niveau à bulle

Vérifier si une table ou une étagère est bien horizontale, comme avec un niveau de maçon.

**Matériel** : la carte seule.

## Essayer

[![Carte à plat, la bulle est au centre. Carte penchée, la bulle va vers le côté le plus haut](/img/diagrams/projet-niveau.svg)](pathname:///img/diagrams/projet-niveau.svg)

1. Poser la carte à plat, écran vers le haut : la bulle est dans le carré et la LED s'allume en vert.
2. Pencher la carte : la bulle s'éloigne du centre.
3. La poser sur le meuble à vérifier. Si la LED est verte, il est horizontal.

## À l'écran

<video src="/img/software/blocs/projets/spirit-level-video.webm" poster="/img/software/blocs/projets/spirit-level-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte s'incline et la bulle part du côté le plus haut ; à plat, elle revient dans le carré et la LED verte s'allume"></video>

Un carré au centre et la bulle.

## Le programme

<Blocs sample="ism330dl/spirit-level" alt="Programme en blocs : répéter indéfiniment : affecter à ax l'accélération X et à ay l'accélération Y ; si les valeurs absolues de ax et de ay sont inférieures à 0.05, allumer la LED verte, sinon l'éteindre ; effacer l'écran, dessiner un carré vide au centre et un cercle plein à la position 64 - 50 × ay, 64 + 50 × ax ; attendre 20 millisecondes" />

## Comprendre le programme

- **Comment la carte sent-elle la pente ?** L'accéléromètre mesure la pesanteur, qui tire toujours vers le bas. À plat, les accélérations X et Y valent 0. Dès que la carte penche, une partie de la pesanteur apparaît sur ces axes.
- **Comment placer la bulle ?** Le centre de l'écran est à 64. La bulle s'en écarte de 50 fois l'accélération mesurée.
- **À quoi sert la valeur absolue ?** Elle retire le signe : pencher à gauche ou à droite compte pareil.

**Défi** : faire un bip court quand la carte est à plat.

<details>
<summary>Une solution</summary>

Ajouter <Selon vittascience="[Buzzer STeaMi] jouer 880 Hz pendant 20 ms" makecode="jouer 880 Hz pendant 20 ms" /> sous le bloc qui allume la LED verte. Le bip se répète tant que la carte reste à plat.

</details>

**Différence avec MicroPython** : le programme en texte mesure d'abord le défaut du capteur, carte immobile, puis le corrige. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/spirit-level).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration).
