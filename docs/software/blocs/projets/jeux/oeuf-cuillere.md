---
title: "La course à l'œuf"
sidebar_position: 9
description: "Avancer sans faire tomber l'œuf, la carte tenue à plat."
---

# La course à l'œuf

Marcher avec un œuf dans une cuillère, sans le faire tomber. La cuillère, c'est la carte ; l'œuf roule du côté où elle penche.

**Matériel** : la carte, alimentée par sa batterie.

## Essayer

[![Pencher la carte à droite change la vitesse de l'œuf : il accélère vers la droite. Sa vitesse change sa position : il avance vers la droite. Le programme refait ces trois étapes à chaque image](/img/diagrams/projet-oeuf.svg)](pathname:///img/diagrams/projet-oeuf.svg)

1. Tenir la carte à plat, écran vers le haut.
2. Appuyer sur le **bouton A** : l'œuf part du centre.
3. Marcher en gardant l'œuf dans le cercle. S'il roule à droite, pencher un peu la carte à gauche.
4. Si l'œuf sort du cercle, c'est perdu : « Splash ! ».
5. Appuyer de nouveau sur le **bouton A** et essayer de battre son record.

## À l'écran

<video src="/img/software/blocs/projets/oeuf-cuillere-video.webm" poster="/img/software/blocs/projets/oeuf-cuillere-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : l'œuf glisse dans son cercle selon l'inclinaison de la carte, le temps passe, puis l'œuf sort du cercle et l'écran Splash ! donne 12 secondes"></video>

L'œuf dans son cercle et, en bas, le temps tenu en secondes. Avant une partie, l'écran rappelle le record.

## Le programme

<Blocs sample="projets/oeuf-cuillere" alt="Programme en blocs : au démarrage, affecter à record la valeur 0 ; répéter indéfiniment : afficher l'accueil, attendre un appui sur A, mettre x, y, vx et vy à 0 ; tant que l'œuf est dans le cercle, ajouter à vx et vy l'inclinaison multipliée par 2, les multiplier par 0,97, ajouter vx à x et vy à y, dessiner ; ensuite garder le meilleur temps, jouer un son grave et afficher Splash ! avec le temps ; définir dessiner avec x, y et temps ; définir accueil avec record" />

## Comprendre le programme

- **Pourquoi l'œuf ne s'arrête-t-il pas tout de suite ?** Pencher la carte ne change pas directement sa place (`x`, `y`), mais sa **vitesse** (`vx`, `vy`). Quand la carte redevient plate, l'œuf garde son élan.
- **Pourquoi multiplier la vitesse par 0,97 ?** Pour imiter le frottement : à chaque image, l'œuf perd 3 % de sa vitesse. Sans cela, il ne ralentirait jamais.

**Défi** : rendre l'œuf de plus en plus vif pendant la partie.

<details>
<summary>Une solution</summary>

Dans les deux calculs de vitesse, remplacer le nombre 2 par **2 + temps / 10**. Au bout de vingt secondes, l'œuf est deux fois plus vif.

</details>

**Pour comprendre** : [Accélération](/docs/software/blocs/explorer/mouvement/acceleration).
