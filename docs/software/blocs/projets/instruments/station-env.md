---
title: 'Une station climat'
sidebar_position: 7
description: 'Température, humidité et pression, avec un verdict de confort.'
---

# Une station climat

Savoir s'il fait bon dans la pièce. La carte mesure la température, l'humidité et la pression, puis donne son avis.

**Matériel** : la carte seule.

## Essayer

[![Quatre questions dans l'ordre : trop chaud ou trop humide, CHAUD ; sinon trop froid ou trop sec, FROID ; sinon température et humidité agréables, IDEAL ; sinon OK. La carte s'arrête au premier oui](/img/diagrams/projet-climat.svg)](pathname:///img/diagrams/projet-climat.svg)

1. Démarrer le programme et lire l'avis de la carte.
2. Souffler doucement sur la carte, ou la réchauffer entre ses mains : l'avis peut changer.
3. Comparer plusieurs pièces.

Dans le simulateur, déplacer les curseurs de température et d'humidité pour voir les quatre avis.

## À l'écran

<video src="/img/software/blocs/projets/station-env-video.webm" poster="/img/software/blocs/projets/station-env-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la température monte et la jauge passe du vert au rouge avec CHAUD, puis elle descend et l'écran affiche FROID"></video>

Au centre, la température ; en dessous, l'humidité, la pression et l'avis : IDEAL, CHAUD, FROID ou OK. La jauge prend la couleur de l'avis.

## Le programme

<Blocs sample="steami-screen/station-env" alt="Programme en blocs : répéter indéfiniment : affecter à temperature, humidite et pression les mesures arrondies ; affecter à ideal vrai entre 18 et 26 °C, puis faux si l'humidité est hors de 40 à 60 % ; si la température dépasse 30 ou l'humidité 75, verdict CHAUD en rouge ; sinon si la température est sous 15 ou l'humidité sous 25, verdict FROID en bleu ; sinon si ideal, verdict IDEAL en vert ; sinon verdict OK en blanc ; écrire les mesures dans la console, dessiner et attendre 1 seconde ; définir dessiner : une jauge de 0 à 50, le titre, la température et deux lignes de sous-titre" />

## Comprendre le programme

- **Comment la carte décide-t-elle ?** Elle lit les conditions de haut en bas et s'arrête à la première vraie.
- **Pourquoi l'ordre est-il important ?** Une pièce à 22 °C et 80 % d'humidité a une température agréable, mais elle est trop humide : la première question répond déjà oui, et l'avis est CHAUD.
- **Que vaut « agréable » ?** Une température de 18 à 26 °C **et** une humidité de 40 à 60 %.

**Défi** : ne donner IDEAL que si la pression atteint 1000 hPa.

<details>
<summary>Une solution</summary>

Après le premier **si**, en ajouter un autre : si **pression < 1000**, affecter à `ideal` la valeur **faux**.

</details>

**Différence avec MicroPython** : l'avis du programme en texte dépend aussi de la pression. Voir la page [en MicroPython](/docs/software/micropython/projets/instruments/station-env).

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
