---
title: 'Quel matériau arrête le mieux le bruit ?'
sidebar_position: 6
description: 'Comparer des isolants avec le microphone.'
---

<!-- cspell:ignore ecart ecarts -->

# Quel matériau arrête le mieux le bruit ?

Mousse, carton, tissu : quel matériau choisir pour ne plus entendre un bruit ? Le microphone de la carte mesure le bruit d'une enceinte, d'abord seule, puis enveloppée dans un matériau. La différence entre les deux mesures dit combien de bruit ce matériau a arrêté.

**Matériel** : la carte, une source de bruit régulier (une petite enceinte ou un téléphone qui joue un bruit continu) et des matériaux à comparer.

## Faire l'expérience

[![Étape 1, bouton A : l'enceinte est seule et la carte mesure 80 dB, la référence. Étape 2, bouton B : l'enceinte est enveloppée dans un matériau, à la même distance, et la carte ne mesure plus que 74 dB. Le matériau a retiré 80 − 74 = 6 dB : c'est la hauteur de la barre](/img/diagrams/isolant-phonique.svg)](pathname:///img/diagrams/isolant-phonique.svg)

1. Poser la carte et l'enceinte sur une table, à 30 cm l'une de l'autre par exemple. Elles ne doivent plus bouger, et le volume ne doit plus changer.
2. Appuyer sur le **bouton A** et rester silencieux trois secondes. La carte mesure le bruit **sans isolant** : c'est la **référence**, écrite en haut de l'écran.
3. Envelopper l'enceinte dans un premier matériau.
4. Appuyer sur le **bouton B** et rester silencieux trois secondes. La carte mesure le bruit **avec l'isolant**, et une barre apparaît.
5. Changer de matériau et appuyer de nouveau sur **B**. Chaque matériau ajoute une barre ; l'écran garde les six dernières.

Appuyer sur **A** efface les barres et recommence avec une nouvelle référence.

## Lire le résultat

<video src="/img/software/blocs/projets/isolant-phonique-video.webm" poster="/img/software/blocs/projets/isolant-phonique-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le bouton A mesure le bruit sans rien, puis le bouton B mesure trois isolants, et une barre s'ajoute à chaque fois"></video>

Une barre montre combien de décibels (dB) le matériau a retirés. **Plus la barre est haute, plus le matériau isole.** Toutes les barres sont vertes, et la dernière à droite est celle du dernier matériau essayé.

Sur le schéma, le bruit passe de 80 dB à 74 dB : le matériau a retiré 6 dB, et le bas de l'écran affiche `-6 dB` après le numéro du matériau. À l'oreille, 10 dB de moins donnent un son à peu près deux fois moins fort.

## L'effet de l'épaisseur

Une deuxième couche du même matériau arrête-t-elle encore plus de bruit ? Pour le savoir, garder le même matériau et ne changer que le nombre de couches.

1. Laisser l'enceinte seule et appuyer sur **A** pour mesurer la référence.
2. Envelopper l'enceinte dans **une couche** du matériau.
3. Appuyer trois fois sur **B**, en attendant la fin de chaque mesure. Noter aussitôt dans le tableau, sans le signe moins, la valeur écrite en bas de l'écran : il y aura neuf essais en tout, et l'écran ne garde que six barres. Si la valeur affichée n'a pas de signe moins et n'est pas 0, la carte a mesuré plus de bruit qu'avec l'enceinte seule : la noter alors avec un signe moins.
4. Ajouter une **deuxième couche** du même matériau autour de l'enceinte, sans la déplacer, et refaire trois essais. Recommencer avec une **troisième couche**.
5. Calculer la moyenne des trois essais de chaque ligne.

Ne pas appuyer de nouveau sur **A** pendant la série : tous les essais doivent être comparés à la même référence.

| Nombre de couches | Essai 1 (dB) | Essai 2 (dB) | Essai 3 (dB) | Moyenne (dB) |
| :---------------: | :----------: | :----------: | :----------: | :----------: |
|         1         |              |              |              |              |
|         2         |              |              |              |              |
|         3         |              |              |              |              |

Tracer ensuite le graphique : le nombre de couches sur l'axe horizontal, l'atténuation moyenne en décibels, c'est-à-dire le bruit retiré, sur l'axe vertical.

**Question** : deux couches retirent-elles deux fois plus de décibels qu'une seule ? Et trois couches, trois fois plus ?

## Le programme

<Blocs sample="projets/isolant-phonique" alt="Programme en blocs : au démarrage, affecter à reference la valeur 0 et à ecarts une liste vide, écrire Isolant et A : sans rien ; répéter indéfiniment : si A est appuyé, affecter à reference la mesure Sans rien, vider ecarts et afficher ; si B est appuyé et si reference est positive, ajouter à ecarts la référence moins la mesure Avec isolant, retirer la première valeur s'il y en a plus de 6, et afficher ; définir mesurer avec titre : faire la moyenne de 60 niveaux sonores ; définir signaler_panne : dire que le microphone ne répond pas ; définir afficher avec reference, ecarts et numero : dessiner une barre par écart, et écrire le numéro du dernier essai" />

## Comprendre le programme

- **Pourquoi trois secondes ?** Le niveau d'un bruit change sans cesse. La fonction **mesurer** fait beaucoup de mesures pendant ce temps et garde leur moyenne.
- **Pourquoi une référence ?** La carte n'est pas un sonomètre étalonné : son « 80 dB » est une estimation. L'écart entre deux mesures faites avec la même carte est plus fiable, et c'est lui que montrent les barres.
- **Pourquoi ne rien déplacer ?** Une source plus éloignée s'entend moins, même sans isolant. Pour que seul le matériau explique l'écart, il doit être la seule chose qui change.

**Défi** : montrer le meilleur matériau d'une autre couleur.

<details>
<summary>Une solution</summary>

Dans la boucle de **afficher**, ajouter un **si … sinon** : si <Selon vittascience="ecart = maximum de la liste ecarts" makecode="ecart = le plus grand de ecarts" />, dessiner la barre en vert, sinon la même en jaune.

</details>

**Pour comprendre** : [Le niveau sonore](/docs/software/blocs/explorer/son/microphone/niveau).

_L'étude de l'épaisseur est adaptée des fiches [Tester des matériaux isolants acoustiques](https://wiki.labaixbidouille.com/ressources/steamcity/whisper-walls) (projet SteamCity) et [Mesurer l'atténuation du son selon les matériaux](https://wiki.labaixbidouille.com/ressources/thedexterlab/attenuation-son-materiau) (The Dexter Lab) du Wiki@LAB, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Ces fiches placent autrement le matériau : la première le met entre la source et le microphone, la seconde enferme le microphone dans une boîte. Ici, il enveloppe l'enceinte._
