---
title: 'Solide, liquide, gaz'
sidebar_position: 1
description: 'Des particules qui bougent plus quand il fait chaud.'
---

<!-- cspell:ignore deplacer -->

# Solide, liquide, gaz

Voir ce qui change dans la matière quand elle passe de solide à liquide, puis à gaz. L'écran montre des particules imaginaires qui réagissent à la température mesurée par la carte.

**Matériel** : la carte seule.

## Essayer

1. Regarder les particules au départ : à moins de 26 °C, elles forment un **solide**.
2. Réchauffer la carte entre ses mains, ou souffler doucement dessus. Dans le simulateur, déplacer le curseur de température.
3. Au-dessus de 26 °C, la matière fond : c'est un **liquide**.
4. Continuer jusqu'à 30 °C : elle bout et devient un **gaz**.
5. Laisser refroidir la carte et observer le chemin inverse.

S'il fait chaud dans la pièce, la matière peut être déjà liquide au départ : augmenter 26 et 30 dans le programme.

## À l'écran

<video src="/img/software/blocs/projets/etats-matiere-video.webm" poster="/img/software/blocs/projets/etats-matiere-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la température monte de 19 à 34 °C ; les particules bleues tremblent sur place, puis deviennent blanches et se déplacent au fond, puis rouges et filent dans toute la place"></video>

![Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz](/img/software/blocs/ecrans/matiere.webp)

- **Solide**, en bleu : chaque particule tremble autour de sa place, sans la quitter.
- **Liquide**, en blanc : les particules se déplacent au hasard, mais restent au fond du récipient.
- **Gaz**, en rouge : elles filent tout droit, rebondissent sur les bords et occupent toute la place.

Compter les particules dans chaque état : leur **nombre** ne change jamais.

## Le programme

<Blocs sample="projets/etats-matiere" alt="Programme en blocs : au démarrage, créer quatre listes de 15 valeurs, les positions les_x et les_y et les vitesses les_vx et les_vy ; répéter indéfiniment : affecter à etat Solide sous 26 °C, Liquide sous 30 °C, sinon Gaz, avec une couleur ; déplacer chaque particule, puis dessiner le récipient, les particules, l'état et la température ; définir deplacer avec i et etat : autour de sa place pour un solide, au hasard au fond pour un liquide, en ligne droite avec des rebonds pour un gaz" />

## Comprendre le programme

- **Un état, une façon de bouger** : le programme choisit l'état d'après la température, puis déplace chaque particule selon la règle de cet état.
- **Quatre listes pour quinze particules** : deux listes gardent leur position, deux autres leur vitesse. Le rang `i` désigne la même particule dans les quatre.
- **Ce n'est qu'un modèle** : cette matière n'existe pas. Dans la réalité, les particules sont bien plus nombreuses, se cognent entre elles et s'attirent.

**Défi** : faire trembler le solide plus fort au-dessus de 20 °C.

<details>
<summary>Une solution</summary>

Au début du cas Solide de **deplacer**, affecter à `force` la valeur 1, puis 3 si **temperature > 20**. Dans les deux tirages au hasard, remplacer −1 par **0 − force** et 1 par **force**.

</details>

**Pour comprendre** : [Mesurer la température, l'humidité et la pression](/docs/software/blocs/explorer/environnement/mesurer).
