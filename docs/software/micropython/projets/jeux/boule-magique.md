---
title: Une boule magique
sidebar_position: 3
description: 'Poser une question, retourner la carte, lire la réponse.'
---

<!-- cspell:ignore activites projets reponse retournee -->

# Une boule magique

Poser une question à la carte et recevoir une réponse au hasard, comme avec une boule magique.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance la boule magique dans la page.

## Essayer

[![La carte est d'abord posée écran vers le bas, puis retournée écran vers le haut : la réponse s'affiche. Il faut les deux positions, dans cet ordre](/img/diagrams/projet-boule-magique.svg)](pathname:///img/diagrams/projet-boule-magique.svg)

1. Penser à une question dont la réponse est oui ou non.
2. Poser la carte écran vers le bas.
3. La retourner, écran vers le haut : une réponse apparaît peu à peu.
4. Pour une autre question, recommencer à l'étape 1.

## À l'écran

<video src="/img/software/micropython/projets/boule-magique-video.webm" poster="/img/software/micropython/projets/boule-magique-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la carte est retournée écran vers le bas, puis redressée, et une réponse apparaît dans un triangle bleu, trois fois de suite"></video>

Au démarrage, « Retourne-moi ». Ensuite, un triangle bleu et la réponse, qui s'éclaircit peu à peu comme si elle remontait à la surface.

## Le programme

```python file=.external/micropython-steami-sample/examples/projets/boule-magique/main.py simuler consigne="Penser à une question, puis appuyer deux fois sur Retourner : la réponse apparaît."

```

## Comprendre le programme

- **Comment la carte sait-elle qu'elle est retournée ?** L'accéléromètre sent la pesanteur, donc où est le bas. Il donne un mot : `SCREEN_DOWN` quand l'écran est vers le bas, `SCREEN_UP` quand il est vers le haut.
- **À quoi sert la variable `retournee` ?** Elle se souvient que l'écran a été vers le bas. Sans elle, une carte simplement posée écran vers le haut donnerait des réponses sans arrêt.
- **D'où vient la réponse ?** Le programme en tire une au hasard dans une liste. La carte ne connaît pas la question !

**Défi** : ne jamais donner deux fois de suite la même réponse.

<details>
<summary>Une solution</summary>

Créer `reponse = None` avant la boucle principale, puis tirer de nouveau tant que la réponse est la même :

```python norun
        ancienne = reponse
        while reponse == ancienne:
            reponse = choice(REPONSES)
```

</details>

**Dossier** : <LienSample id="projets/boule-magique" />.

**En Arduino** : [Une boule magique](/docs/software/arduino/projets/jeux/boule-magique).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
