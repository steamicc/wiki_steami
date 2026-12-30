---
title: Une alarme de mouvement
sidebar_position: 6
description: "La carte sonne si quelqu'un la bouge ou s'en approche."
---

<!-- cspell:ignore Novmicro -->

# Une alarme de mouvement

La porte d'un magasin s'ouvre devant un client, une sirène se déclenche la nuit : un capteur a remarqué un changement. La STeaMi peut faire de même avec deux capteurs. L'**accéléromètre** sent qu'elle bouge. Le **capteur de distance** voit que quelque chose approche.

**Matériel** : la carte seule, aucun montage. **Durée** : environ 10 minutes.

## Le programme

Le bouton Menu arme l'alarme, un second appui la désarme. Une fois armée, elle sonne si un objet passe à moins de 20 cm de l'écran ou si la carte bouge. La console écrit la raison.

<Blocs sample="inovmicro/i12-alarme-mouvement" alt="Programme en blocs définissant la fonction sonner_alarme, puis répétant dans une boucle infinie le basculement de l'alarme avec le bouton MENU suivi d'une pause de 1000 ms, le calcul de la variation d'accélération sur les trois axes et le déclenchement de l'alarme en cas de présence à moins de 200 mm ou de mouvement supérieur à 0,3 g." />

<div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem 0 1.25rem' }}>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/fiches/accelerometre.webp'} alt="Le dos de la carte STeaMi : un trait part de l'accéléromètre, un petit composant près du centre, vers l'étiquette Accéléromètre" loading="lazy" style={{ width: '300px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}>L'accéléromètre, au dos de la carte</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/fiches/mouvement.webp'} alt="La face avant de la carte STeaMi : un trait part du capteur de distance, à droite de l'écran, vers l'étiquette Capteur de distance" loading="lazy" style={{ width: '300px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}>Le capteur de distance, à côté de l'écran</figcaption>
  </figure>
</div>

## Comment ça marche

- **Armer et désarmer** : la variable `alarme_armee` vaut vrai ou faux. Le bloc **non** donne le contraire : chaque appui sur Menu change l'état. La pause d'une seconde laisse le temps de retirer la main.
- **La proximité** : <Selon vittascience="[VL53L1X] objet à moins de 200 mm" makecode="objet à moins de 200 mm" /> répond vrai si un objet est assez près. Si rien n'est devant la carte, la réponse est faux.
- **Le mouvement** : les variables `x`, `y` et `z` reçoivent l'accélération dans trois directions, en **g**. Le programme les compare à celles du tour précédent, gardées dans `x_avant`, `y_avant` et `z_avant`, et additionne les trois écarts dans `variation`. Le bloc **valeur absolue** retire leur signe.
- **La première mesure** après un appui sur Menu sert seulement de point de départ : `premiere_mesure` évite une fausse alerte.
- **La fonction `sonner_alarme`** écrit la raison et joue un son aigu d'une demi-seconde.

<Vittascience>

- **Dans tous les cas** contient le bloc qui coupe le son quand le programme s'arrête.

</Vittascience>

Pourquoi comparer deux mesures ? Même posée sur une table, la carte sent la pesanteur, environ 1 g. Seul un **changement** montre qu'elle a bougé. Un déplacement très lent peut donc passer inaperçu.

## À essayer

1. Rendre l'alarme plus sensible, en donnant 0,1 à `SEUIL_MOUVEMENT`, puis moins sensible, avec 1. Trop sensible, elle peut sonner pour une table qui tremble.
2. Surveiller moins loin : mettre 100 dans le bloc <Selon vittascience="[VL53L1X] objet à moins de … mm" makecode="objet à moins de … mm" />.
3. Se donner cinq secondes pour s'éloigner : remplacer 1000 par 5000 dans la pause qui suit l'appui sur Menu.
4. Tenter de voler la carte sans la faire sonner.

**Défi** : allumer la LED rouge pendant l'alarme, pour les personnes qui n'entendent pas le son. Tout se passe dans la fonction `sonner_alarme` (voir [Faire clignoter la LED](/docs/software/blocs/apprendre/premiers-programmes/led)).

## Pour comprendre

- [Détecteur de mouvement](https://fr.wikipedia.org/wiki/D%C3%A9tecteur_de_mouvement) : les autres façons de repérer un mouvement.
- [Système d'alarme](https://fr.wikipedia.org/wiki/Syst%C3%A8me_d%27alarme) : comment est faite l'alarme d'une maison.
- [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration) : les mesures de l'accéléromètre de la carte.

**Pour la classe, avec MakeCode** : la fiche [Créer une alarme de mouvement](https://wiki.labaixbidouille.com/ressources/lets-steam/r1as12-detecteur-mouvement) du projet Let's STEAM, avec un coffre en carton à protéger. Elle contient des notes pour l'enseignant, les corrigés et une version à imprimer.

_D'après la fiche [Créer une alarme de mouvement](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i12-alarme-mouvement) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
