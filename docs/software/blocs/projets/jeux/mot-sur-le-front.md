---
title: 'Deviner le mot sur son front'
sidebar_position: 5
description: 'Tenir la carte contre son front et faire deviner.'
---

# Deviner le mot sur son front

Faire deviner un mot à la personne qui porte la carte sur le front. Elle ne voit pas l'écran ; les autres décrivent le mot, sans le dire.

**Matériel** : la carte, alimentée par sa batterie, et au moins deux joueurs.

## Essayer

[![La carte est posée contre le front, l'écran vers les autres. Tête droite, les autres décrivent le mot. Tête baissée, écran vers le sol : mot trouvé, un point. Tête levée, écran vers le plafond : mot passé. Se redresser entre deux mots](/img/diagrams/projet-mot-sur-le-front.svg)](pathname:///img/diagrams/projet-mot-sur-le-front.svg)

1. Appuyer sur le **bouton A**, puis tenir la carte contre son front, l'écran vers les autres joueurs.
2. Écouter les descriptions et proposer des mots.
3. Mot trouvé : **baisser la tête**, l'écran vers le sol. Un son aigu confirme le point.
4. Mot trop difficile : **lever la tête**, l'écran vers le plafond. Un son grave l'annonce, sans point.
5. Redresser la tête : le mot suivant s'affiche.
6. La partie dure une minute.

## À l'écran

<video src="/img/software/blocs/projets/mot-sur-le-front-video.webm" poster="/img/software/blocs/projets/mot-sur-le-front-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : les mots se suivent ; la carte bascule écran vers le bas pour un mot trouvé, écran vers le haut pour un mot passé ; à la fin, le nombre de mots trouvés"></video>

« Fais deviner » et le mot. À la fin, le nombre de mots trouvés.

## Le programme

<Blocs sample="projets/mot-sur-le-front" alt="Programme en blocs : au démarrage, affecter à mots une liste de dix mots ; définir afficher avec titre et texte ; répéter indéfiniment : afficher Sur le front et A : jouer, attendre le bouton A, affecter 0 à trouves et noter l'heure ; répéter tant que 60000 millisecondes ne sont pas passées : tirer un mot au hasard et l'afficher, attendre que la carte soit redressée, puis qu'elle soit écran vers le bas ou vers le haut ; vers le bas, ajouter 1 à trouves et jouer un son aigu, sinon un son grave ; à la fin, jouer un son long, afficher Mots trouvés et le score, attendre 4 secondes" />

## Comprendre le programme

- **Pourquoi faut-il se redresser ?** Sans cette étape, une tête restée baissée compterait des mots trouvés sans arrêt.
- **Pourquoi la partie dure-t-elle parfois un peu plus d'une minute ?** Le programme vérifie le temps entre deux mots seulement : le dernier peut donc se finir après.
- **Changer les mots** : remplacer ceux de la liste `mots` par des animaux, des métiers ou les notions d'un cours.

**Défi** : remplacer les mots par ceux d'un thème : les animaux, les métiers ou les notions du cours.

<details>
<summary>Une solution</summary>

Changer les textes de <Selon vittascience="liste avec les éléments" makecode="tableau de" />. Le **+** de ce bloc ajoute un emplacement : la liste peut être plus longue.

</details>

**Différence avec MicroPython** : le programme en texte montre le temps qui reste et ne redonne pas un mot déjà passé. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/mot-sur-le-front).

**Pour comprendre** : [Orientation de la carte](/docs/software/blocs/explorer/mouvement/orientation).
