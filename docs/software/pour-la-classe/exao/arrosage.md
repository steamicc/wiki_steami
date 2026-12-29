---
title: 'Comment arroser une plante sans la noyer ?'
sidebar_label: Arrosage automatique
sidebar_position: 16
description: "Une sonde dans la terre, une petite pompe et deux seuils : construire un arrosage automatique, et suivre l'humidité du pot sur une courbe."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Jacdac jacdac KittenBot Dexter arrosage humidite_sol_pct hystérésis immergeable exao -->

# Comment arroser une plante sans la noyer ?

![Trois plantes en pot : la première manque d'eau, la deuxième en reçoit juste assez, la troisième est noyée](/img/software/exao/arrosage-banniere.webp)

Au retour des vacances, la plante du salon est toute sèche. Le voisin trop gentil, lui, l'a arrosée chaque jour : ses racines baignent dans l'eau. Entre les deux, il faut mesurer, verser un peu, attendre, puis mesurer encore.

Une carte peut-elle s'en charger ? Avant de commencer, faire parier la classe. L'eau vient d'être versée : combien de temps faut-il pour que la sonde, plantée dans la terre, la remarque ? **Aussitôt**, **quelques secondes** ou **plusieurs minutes** ? Tout le réglage de l'arrosage dépend de cette réponse.

:::info En bref

- **Pour qui** : au collège, suivre une boucle « mesurer, décider, agir » ; au lycée, étudier une régulation et ses réglages.
- **Disciplines** : technologie, sciences de l'ingénieur, SVT, physique-chimie.
- **Durée** : 2 h 30, dont 45 minutes de montage et d'essais. L'arrosage lui-même prend près d'une heure, avec beaucoup d'attente.
- **Modules Jacdac** : le **Moisture Sensor** (sonde d'humidité du sol) du Climate Action Kit de Forward Education ; les modules **Relay** (relais) et **Power avec son chargeur** du kit B de KittenBot ; leurs câbles.
- **Pour la pompe** : une petite pompe à eau **immergeable** (qui se pose dans l'eau), de 5 V et 200 mA au plus, et son tuyau ; une diode 1N4007 ; un boîtier de trois piles AA **avec interrupteur** ; du fil et des dominos d'électricien pour les raccords.
- **Le reste** : une carte STeaMi, une plante en pot dont la terre a séché, un second pot du même terreau arrosé la veille, une réserve d'un demi-litre au plus, un bac plus grand que la réserve, un verre gradué, une pince à linge, une caisse.

:::

Vu le matériel, un seul montage pour toute la classe convient très bien. Un élève surveille l'interrupteur de la pompe, un autre lit l'écran, un troisième note les heures.

Le petit projet [Arrosage automatique](../../micropython/parcours/jacdac/demos/arrosage.md) construit déjà un appareil semblable. Cette fiche y ajoute un relevé dans un fichier, et l'étude des réglages : pourquoi deux seuils, et pourquoi attendre.

:::note Une fiche à essayer avant la classe

Le programme n'a tourné que dans une simulation : il n'a pas encore été essayé sur une carte avec les vrais modules. Les mesures données en exemple sont simulées. **Aucune pompe n'a encore été commandée par cette fiche.** L'adulte fait seul tout le montage avant la séance, à blanc puis avec de l'eau, en suivant les précautions ci-dessous.

:::

<TOCInline toc={toc} maxHeadingLevel={2} />

## L'idée : verser peu, attendre, recommencer

La sonde donne un nombre entre 0, sec, et 100, mouillé. Le programme le compare à deux limites, appelées **seuils**.

[![À gauche, une boucle : mesurer, décider, arroser 3 secondes, attendre 10 minutes, puis mesurer à nouveau. À droite, l'échelle d'humidité et ses deux seuils : des doses pendant la montée jusqu'à 40 %, aucune pendant la descente jusqu'à 15 %](/img/diagrams/exao-arrosage-idee.svg)](pathname:///img/diagrams/exao-arrosage-idee.svg)

- Sous le **seuil bas**, 15 % au départ, la terre est trop sèche : l'arrosage commence.
- La pompe tourne 3 secondes. C'est une **dose**. Puis le programme attend 10 minutes, le temps que l'eau descende dans la terre.
- Il recommence, dose après dose, jusqu'au **seuil haut**, 40 %. Ensuite, il ne fait plus rien tant que la terre n'est pas revenue sous 15 %.

La pompe est donc soit en marche, soit à l'arrêt, jamais à moitié : c'est une régulation **tout ou rien**. L'écart entre les deux seuils s'appelle l'**hystérésis**. À 30 %, la même mesure peut mener à une dose ou à rien : tout dépend si la terre est en train de se mouiller ou de sécher.

La carte ne commande pas la pompe directement. Elle parle au module Relay, un interrupteur qui s'ouvre et se ferme sur ordre.

## Avant de brancher : pouvoir toujours arrêter l'eau

:::danger La carte ne peut pas toujours arrêter la pompe

Si la carte s'arrête, ou si le câble du relais est retiré pendant une dose, **la pompe peut continuer à tourner**. Le programme n'y peut rien. Il faut donc un interrupteur pour couper la pompe à la main, et une réserve dont **toute l'eau peut couler sans dégât**.

**Ne jamais laisser la pompe en service sans quelqu'un à côté**, même le temps d'une récréation : couper d'abord son interrupteur.

:::

Six précautions, à vérifier avant de verser la première goutte :

1. **Une petite réserve dans un grand bac.** Un demi-litre au plus. Pour s'assurer que le bac suffit, y verser une fois toute la réserve, avec un pot vide dedans : rien ne doit déborder.
2. **Un interrupteur sur l'alimentation de la pompe**, à portée de main. C'est lui, l'arrêt d'urgence, et non le bouton de la carte. Le couper aussi avant de relancer le programme, de débrancher la carte ou de ranger.
3. **Jamais le secteur.** Le relais accepte au plus 5 V et 1 A, selon KittenBot. Au démarrage, un moteur demande plusieurs fois son courant habituel : une pompe annoncée à 200 mA au plus laisse de la marge. Trois piles AA donnent 4,5 V ; quatre piles neuves dépasseraient 5 V.
4. **L'électronique en hauteur, loin de l'eau.** La carte, les modules, les piles, mais aussi l'ordinateur, le chargeur et leur multiprise.
5. **Le bout du tuyau plus haut que l'eau de la réserve.** Plus bas, l'eau pourrait continuer à couler toute seule, pompe arrêtée. C'est le **siphon**, bien connu de ceux qui vident un aquarium avec un tuyau.
6. **Laisser de côté le Breakout Board du Climate Action Kit.** Il sait commander une pompe, mais il a sa propre batterie. Ne pas le brancher sur la STeaMi : la réunion des deux alimentations n'a pas été étudiée.

## Le montage

### Le pot, le bac et la réserve

[![Vu de côté. À gauche, sur une caisse : la carte, les modules Power et Relay, les piles et leur interrupteur. À droite, dans un bac : le pot avec la sonde, et la réserve avec la pompe. Le bout du tuyau est au-dessus de la terre, plus haut que l'eau de la réserve](/img/diagrams/exao-arrosage-montage.svg)](pathname:///img/diagrams/exao-arrosage-montage.svg)

{/*
EN ATTENTE : photo du montage
*/}

1. **Poser le pot et la réserve dans le bac**, et la pompe au fond de la réserve. Ne pas verser d'eau pour l'instant.
2. **Choisir la place de la sonde**, entre la plante et le bord du pot. Elle s'y plantera après les essais, sans dépasser le trait « max » : au-dessus, les composants doivent rester au sec.
3. **Fixer le bout du tuyau** avec la pince à linge, au-dessus de la terre, à quelques centimètres de la place de la sonde. Juste au-dessus, l'eau coulerait le long de la lame, et la sonde croirait tout le pot mouillé.
4. **Installer le reste sur une caisse**, à l'écart du bac. Laisser pendre le câble de la sonde et les fils de la pompe avant de les faire remonter : une goutte qui glisse dessus tombe en bas de la boucle, pas sur la carte.

### Les branchements

[![En haut, les câbles Jacdac : la sonde sur un connecteur de la carte ; le module Power et son chargeur sur l'autre, puis le module Relay. En bas, le circuit de la pompe : le fil + passe par l'interrupteur, puis par les deux vis du relais, avant la pompe ; le fil − revient directement. La diode relie les deux fils de la pompe, bague du côté du +](/img/diagrams/exao-arrosage-cablage.svg)](pathname:///img/diagrams/exao-arrosage-cablage.svg)

**Les modules.** Brancher la sonde sur un des deux connecteurs Jacdac de la carte, et le module Power sur l'autre. Relier le module Relay à la seconde prise du Power. Le relais peut demander plus de courant que la carte n'en garantit : c'est le Power qui le fournit, **son chargeur branché** et son interrupteur du bon côté.

**La pompe.** Laisser les piles hors du boîtier pendant le câblage.

1. Relier le fil **+** du boîtier de piles à une vis du bornier vert du Relay. Peu importe laquelle. Les signes + et − gravés près des trous dorés du module ne concernent pas ces vis ; aucun fil de la pompe ne doit toucher ces trous.
2. Relier l'autre vis au fil **+** de la pompe, souvent rouge.
3. Relier directement le fil **−** de la pompe au fil **−** du boîtier.
4. Relier la **diode** entre les deux fils de la pompe, **sa bague du côté du +**. Faire ces raccords dans des dominos, au sec, sur la caisse : aucun fil nu ne doit dépasser.

À quoi sert cette diode ? Un moteur que l'on coupe d'un coup renvoie une brève surtension, qui use le contact du relais et peut gêner l'électronique. La diode lui offre un autre chemin. On l'appelle **diode de roue libre**. À l'envers, elle mettrait les piles en court-circuit : faire vérifier le sens par une autre personne avant de remettre les piles.

La pompe n'est jamais reliée à la carte : elle a ses propres piles, et le relais ne fait qu'ouvrir ou fermer leur circuit.

{/*
EN ATTENTE : vérifier sur les vrais modules les deux prises du Power et du Moisture Sensor, la position de l'interrupteur du Power, le bornier du Relay, et la mise en marche de la pompe avec trois piles
*/}

## Premier essai

Pour découvrir le programme sans carte, [l'ouvrir dans STeaMi Python](https://python.steami.cc/?exemple=exao/arrosage) et le lancer [dans le simulateur](./index.md#simulateur).

### À blanc, sans une goutte d'eau

Réserve vide, interrupteur de la pompe **coupé**, sonde propre et sèche posée à côté du pot.

```python file=.external/micropython-steami-sample/examples/exao/arrosage/main.py replie confirm="Commande une pompe : suivre d'abord les précautions de la page. Nomme le fichier du disque USB ARROSE.CSV et y ajoute une ligne par minute et deux par dose après un appui sur A ; avec le bouton B tenu au démarrage, efface d'abord son contenu"

```

1. Brancher le chargeur du Power, puis la carte à l'ordinateur. Cliquer sur **Essayer sur la carte**, puis sur **Lancer quand même** : la page prévient que le programme écrit dans le fichier de mesures. La première fois, ce bouton installe aussi la bibliothèque `jacdac`, qui permet à la carte de parler aux modules.
2. Lire l'écran : « Arrosage », un pourcentage proche de 0, et les deux seuils, « 15 à 40 % ».
3. Appuyer sur le **bouton A** de la carte. Il faut cinq mesures de suite sous le seuil bas pour déclencher une dose : compter une dizaine de secondes.
4. Écouter. L'écran affiche « Pompe : marche », le relais fait un premier clic, puis un second 3 secondes plus tard.
5. Appuyer de nouveau sur **A** : le programme se met en pause.

**Ce qu'on doit voir** : après les deux clics, « Doses : 1 ». La pompe n'a pas tourné, puisque son interrupteur est coupé.

<video src="/img/software/exao/arrosage-video.webm" poster="/img/software/exao/arrosage-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo : la terre du pot est à 12 %. Un appui sur A, et la pompe verse une dose de 3 secondes ; l'humidité ne bouge pas tout de suite. En accéléré, cinq doses espacées de dix minutes font monter la courbe par vagues. Elle passe le seuil de 40 %, monte encore jusqu'à 44 %, et la pompe reste arrêtée"></video>

_Le vrai programme, avec une terre et une pompe simulées. Les 75 minutes sont très accélérées ; en vrai, quelqu'un reste à côté de la pompe._

### Avec l'eau, dans un verre gradué

1. Remplir la réserve. Laisser la sonde sèche à côté du pot. Tenir le bout du tuyau dans le **verre gradué**, plus haut que l'eau de la réserve.
2. Cliquer de nouveau sur **Essayer sur la carte**, sinon la dose suivante n'arriverait que dix minutes après la première. Attendre l'affichage des deux seuils, puis mettre l'interrupteur de la pompe en marche. **La pompe doit rester arrêtée.** Si elle tourne déjà, couper l'interrupteur et ne pas continuer : le relais ne commande pas la pompe comme prévu.
3. Appuyer sur **A**.
4. Après la dose, appuyer sur **A** pour la pause. Attendre une minute : **plus rien ne doit couler.** Sinon, le bout du tuyau est trop bas.
5. Couper l'interrupteur, vider le verre, relancer le programme et recommencer. **Noter le volume de cette seconde dose** : la première a aussi rempli le tuyau.
6. **Essayer l'arrêt d'urgence.** Couper, relancer une dernière fois, et couper l'interrupteur pendant la dose : la pompe doit s'arrêter aussitôt. Le laisser coupé.

L'appui sur **A** arrête aussi une dose en cours, mais seulement si la carte et le relais répondent.

{/*
EN ATTENTE : rien n'est encore essayé sur une carte avec les vrais modules, ni avec une pompe : contact du bornier ouvert au repos (la source de KittenBot ne le dit pas), lecture de la sonde dans l'air, durée réelle d'une dose, volume versé, perturbation du bus au démarrage de la pompe, état du relais quand la carte s'arrête ou quand son câble est retiré pendant une dose
*/}

## L'expérience

Les seuils de 15 et 40 % sont des valeurs de départ, à régler pour chaque pot. La première étape sert à les choisir.

1. **Partir d'un fichier vide.** Interrupteur de la pompe coupé, relancer le programme en tenant le **bouton B** jusqu'au message « Effacement » (voir [Les gestes communs](./index.md#les-gestes-communs)).
2. **Mesurer une terre arrosée, puis la terre sèche.** Sans appuyer sur A, planter la sonde dans le second pot, arrosé la veille, et lire l'écran. Essuyer la lame, la planter à sa place dans le pot sec, et lire à nouveau. Ne plus la déplacer ensuite : à une autre profondeur, la mesure change.
3. **Régler les seuils avec la croix de la carte.** Haut et bas les déplacent de 1 point, droite et gauche de 5. Les deux bougent ensemble et gardent leur écart de 25. Placer le seuil bas juste au-dessus de la valeur sèche, et vérifier que le seuil haut reste sous la valeur arrosée. Sinon, réduire `ECART` en haut du programme, dans STeaMi Python.
4. **Faire un pari écrit.** Combien de doses avant le seuil haut ? Au bout de combien de temps la première dose se verra-t-elle ?
5. **Démarrer.** Tuyau fixé au-dessus du pot, réserve remplie, interrupteur en marche, appuyer sur **A**. Le premier clic marque l'heure zéro.
6. **Suivre la première dose à la montre.** Noter le pourcentage toutes les minutes pendant 10 minutes. Cette partie répond au pari du début.
7. **Laisser faire, sans quitter la salle.** Noter ensuite l'humidité à chaque dose. Le programme s'arrête d'arroser au seuil haut.
8. **Attendre encore 15 minutes après la dernière dose**, sans rien toucher. L'humidité a-t-elle fini de monter ?
9. **Finir dans l'ordre.** Appuyer sur **A** pour la pause, couper l'interrupteur de la pompe, puis seulement débrancher.

Les seuils réglés avec la croix reviennent à 15 et 40 % quand le programme redémarre. La croix ne répond qu'en pause. Un tableau à recopier :

| Dose | Heure | Humidité avant (%) | Humidité avant la dose suivante (%) | Hausse (points) |
| :--: | :---: | :----------------: | :---------------------------------: | :-------------: |
|  1   |       |                    |                                     |                 |
|  2   |       |                    |                                     |                 |
|  3   |       |                    |                                     |                 |
|  …   |       |                    |                                     |                 |

## Un exemple, du début à la fin

Les nombres de cette partie et de la suivante sont **simulés** : le vrai programme a tourné avec une terre et une pompe calculées. Ils montrent la démarche ; un vrai pot réagira autrement, plus vite ou plus lentement.

[Télécharger cette séance (CSV)](/docs/exao/arrosage-simulee.csv) : 85 lignes, pour s'exercer au tableur sans pompe et sans eau.

{/*
EN ATTENTE : remplacer par la courbe et le CSV relevés
*/}

Imaginons un groupe dont le pot est sec, avec les seuils de départ. Il laisse la carte travailler une heure et quart, puis [récupère le fichier](./index.md#recuperer-les-mesures) `ARROSE.CSV`. En voici deux passages :

```text
temps_s;humidite_sol_pct;pompe;doses
0;11.8;0;0
8;12.6;1;1
11;12.0;0;1
62;11.7;0;1
120;13.6;0;1
181;14.9;0;1
241;15.2;0;1
…
540;16.9;0;1
600;16.7;0;1
620;17.7;1;2
623;17.9;0;2
```

Le fichier contient une ligne par minute, et deux de plus pour chaque dose. Dans la colonne `pompe`, 1 marque le début d'une dose et 0 un relais ouvert.

**Lire le début.** La première dose part à 8 secondes et finit à 11 secondes. À 62 secondes, la sonde lit 11,7 % : elle n'a encore rien remarqué ! Il faut attendre 4 minutes pour dépasser 15 %. Sans patience, on aurait déjà versé une deuxième fois.

[![Mesures simulées sur 75 minutes. L'humidité part de 12 % et monte par vagues avec cinq doses, espacées de dix minutes environ. Elle passe 40 % peu après la cinquième dose, monte encore jusqu'à 44 %, puis se stabilise](/img/diagrams/exao-arrosage-seance.svg)](pathname:///img/diagrams/exao-arrosage-seance.svg)

**Comparer les doses.** Le groupe relève l'humidité au début de chacune. Pour la dernière, il prend la moyenne des dix dernières lignes du fichier, une fois la courbe redevenue plate :

| Dose | Heure (min) | Humidité avant (%) | Humidité ensuite (%) | Hausse (points) |
| :--: | :---------: | :----------------: | :------------------: | :-------------: |
|  1   |     0,1     |        12,6        |         17,7         |       5,1       |
|  2   |    10,3     |        17,7        |         23,2         |       5,5       |
|  3   |    20,6     |        23,2        |         29,4         |       6,2       |
|  4   |    30,8     |        29,4        |         37,5         |       8,1       |
|  5   |    41,0     |        37,5        |         44,2         |       6,7       |

La première dose semble la moins efficace. En fait, une partie de son eau n'était pas encore arrivée dix minutes plus tard : elle compte dans la hausse de la suivante.

**Regarder la fin.** L'humidité dépasse 40 % quatre minutes après la cinquième dose. Le programme n'arrose plus, et pourtant elle continue jusqu'à 44 % : c'est le **dépassement**. L'eau déjà versée poursuit son chemin.

**Le résultat du groupe** : cinq doses ont fait gagner 44,2 − 12,6 = 31,6 points, soit environ 6,3 points par dose. Pour remonter de 15 à 40 %, il en faudrait donc 25 ÷ 6,3 ≈ 4. S'il a mesuré 40 mL par dose dans le verre gradué, cet arrosage a demandé 5 × 40 = 200 mL. La réserve d'un demi-litre suffit. Avec 100 mL par dose, elle serait vide à la cinquième : mieux vaudrait alors raccourcir la dose, avec `DOSE_S`, que prendre une réserve plus grande.

## Pourquoi deux seuils, et pourquoi attendre

Deux réglages, écrits en haut du programme, font toute la différence. Pour les changer, choisir **Ouvrir dans STeaMi Python**. Les relevés de cette partie sont simulés, avec le même pot.

### Et avec un seul seuil ?

Un seul seuil paraît plus simple : arroser sous 15 %, arrêter au-dessus. Mais une mesure n'est jamais parfaitement stable. Dans l'exemple, une fois la terre au repos, les dix dernières valeurs vont de 43,8 à 44,7 %. Autour d'un seuil unique, une telle mesure passerait sans cesse d'un côté à l'autre. Une pompe qui lui obéirait à chaque instant n'arrêterait pas de démarrer et de s'arrêter.

Le programme s'en protège déjà : il demande cinq mesures de suite sous le seuil, et attend après chaque dose. Que reste-t-il alors du seuil unique ? L'écart se règle avec `ECART`. Même à 0, le programme garde 1 point, soit des seuils de 15 et 16 %. Voici une semaine **calculée** ; ne pas la refaire en laissant une vraie pompe seule :

[![Deux relevés simulés de sept jours. Avec les seuils 15 et 40 %, trois arrosages de quatre ou cinq doses. Avec les seuils 15 et 16 %, sept arrosages d'une dose, et une terre qui reste entre 14 et 23 %](/img/diagrams/exao-arrosage-semaine.svg)](pathname:///img/diagrams/exao-arrosage-semaine.svg)

Les deux semaines sont à télécharger : [seuils 15 et 40 % (CSV)](/docs/exao/arrosage-semaine-simulee.csv) et [seuils 15 et 16 % (CSV)](/docs/exao/arrosage-semaine-seuil-unique-simulee.csv).

- **Avec deux seuils éloignés**, la terre est bien arrosée tous les trois jours, puis elle sèche.
- **Avec deux seuils collés**, elle reçoit une petite gorgée chaque jour ou presque, et reste toujours assez sèche : 18 % en moyenne, contre 27 %.

Aucun des deux n'est faux : cela dépend de la plante. Un cactus et une fougère ne demandent pas la même chose. Les seuils traduisent ce choix en nombres.

### Et sans attendre ?

Le réglage s'appelle `ATTENTE_S`, en secondes. Il vaut 600, soit 10 minutes.

[![Trois relevés simulés de 75 minutes. Avec 10 minutes d'attente, cinq doses et 44 % à la fin. Avec 3 minutes, six doses et 49 %. Avec 30 secondes, le programme s'arrête après trois doses, alors que l'humidité monte ensuite à 31 %](/img/diagrams/exao-arrosage-attente.svg)](pathname:///img/diagrams/exao-arrosage-attente.svg)

À comparer avec [la séance de l'exemple (CSV)](/docs/exao/arrosage-simulee.csv) : [3 minutes d'attente (CSV)](/docs/exao/arrosage-attente-3-min-simulee.csv) et [30 secondes d'attente (CSV)](/docs/exao/arrosage-attente-30-s-simulee.csv).

- **Avec 3 minutes**, la sixième dose part à 16 minutes, alors que l'eau des précédentes est encore en route. L'humidité finit à 49 % : le dépassement a doublé, de 4 à 9 points.
- **Avec 30 secondes**, trois doses partent en moins de deux minutes, avant que la sonde ait vu une hausse nette. Le programme croit la réserve vide, s'arrête et demande « Vérifier l'eau ». L'eau était pourtant bien là : l'humidité monte ensuite à 31 %.

C'est la leçon de toute régulation : agir plus vite que l'on ne peut mesurer l'effet de ses actes, c'est agir à l'aveugle. On connaît cela sous une douche dont l'eau chaude tarde à venir : on ouvre trop, puis on se brûle.

## Exploiter les mesures

### Au collège

Une fois le fichier [ouvert dans le tableur](./index.md#ouvrir-le-fichier-dans-un-tableur), ici avec des lignes 2 à 86 :

1. En `E2`, convertir le temps en minutes : `=A2/60`, puis recopier vers le bas.
2. Tracer l'humidité (colonne B) en fonction de ces minutes, avec un graphique en nuage de points.
3. Compter les doses : `=NB.SI(C2:C86;1)`. Le résultat doit être le même que le dernier nombre de la colonne `doses`.
4. Calculer l'humidité finale : `=MOYENNE(B77:B86)`, la moyenne des dix dernières lignes. L'exemple donne 44,2.

Faire aussi dessiner la boucle de l'appareil : la sonde **mesure**, le programme **décide**, le relais et la pompe **agissent**, et la terre renvoie l'effet à la sonde.

### Au lycée : juger une régulation

Trois grandeurs se lisent sur la courbe :

- le **retard** : le temps entre une dose et le début de la hausse, entre une et deux minutes dans l'exemple ;
- le **dépassement** : 44 − 40 = 4 points ;
- la **vitesse de séchage**, sur un relevé de plusieurs jours. Dans la semaine simulée, l'humidité passe de 41,2 % à 14,2 % en 2,9 jours : (41,2 − 14,2) ÷ 2,9 ≈ 9,3 points par jour.

Une question à débattre ensuite : quel réglage réduit le dépassement ? Attendre plus longtemps, verser moins à la fois ou baisser le seuil haut ? Chaque solution a un prix.

### Questions pour la classe

1. Au bout de combien de temps la sonde a-t-elle remarqué l'eau ? Qui a gagné le pari ?
2. La terre est à 30 %. Le programme va-t-il arroser ?
3. Comment la carte peut-elle deviner que la réserve est vide ? Elle n'a pas de capteur dans l'eau.
4. Pourquoi ne pas simplement programmer une dose chaque matin, sans sonde ?
5. Où trouve-t-on une régulation tout ou rien à la maison ?
6. Dans la semaine simulée à deux seuils, l'appareil a versé 13 doses. Avec 40 mL par dose, une réserve d'un demi-litre suffit-elle ?

<details>
<summary>Réponses attendues</summary>

1. Dans l'exemple, plusieurs minutes. Rien n'est visible à 1 minute, la hausse se devine à 2 minutes, et les 15 % sont dépassés à 4 minutes. La réponse dépend de la terre et de la distance entre le tuyau et la sonde.
2. On ne peut pas le dire sans connaître la suite des événements. Si un arrosage est en cours, oui : il continue jusqu'à 40 %. Si la terre est en train de sécher, non : il faut attendre 15 %. C'est l'hystérésis.
3. Elle surveille l'effet de ses doses. Après trois doses sans une hausse d'au moins 2 points, elle s'arrête. La réserve est peut-être vide, mais le tuyau peut aussi être débranché, ou la sonde sortie du pot.
4. La dose serait la même un jour de canicule et un jour de pluie, et personne ne s'apercevrait d'une erreur. Avec la sonde, l'appareil corrige selon ce qu'il mesure : on parle de **boucle fermée**. Un simple programmateur travaille en **boucle ouverte**.
5. Le réfrigérateur, le fer à repasser ou un radiateur à thermostat simple : ils chauffent ou refroidissent à fond, puis s'arrêtent, entre deux températures proches.
6. Pas tout à fait : 13 × 40 = 520 mL. Mieux vaut la remplir en route que d'en prendre une plus grande, car toute son eau doit pouvoir couler sans dégât.

</details>

## Si ça ne marche pas

| Ce que montre l'écran                 | Ce qui se passe                                                                  | Que faire                                                                                                                     |
| ------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| « Relais absent », « Pompe à couper » | Le relais ne confirme pas qu'il est ouvert : la pompe tourne peut-être encore    | **Couper tout de suite l'interrupteur de la pompe**, puis vérifier le câble du Relay                                          |
| « Arrêt », « Pompe à couper »         | Le programme s'est arrêté sans pouvoir ouvrir le relais                          | Couper l'interrupteur de la pompe, puis relancer                                                                              |
| « Arrêt », « Vérifier l'eau »         | Trois doses n'ont pas fait monter l'humidité de 2 points                         | Couper l'interrupteur, vérifier la réserve, le tuyau, les piles et la sonde, puis le remettre et appuyer sur **A**            |
| « Capteur absent », et `--`           | La sonde ne répond pas ; aucune dose ne part                                     | Vérifier son câble : l'arrosage reprend seul                                                                                  |
| « Limite 24 h »                       | Douze doses en 24 heures, le maximum prévu                                       | Attendre, ou chercher pourquoi la terre boit autant : l'eau traverse le pot sans mouiller la terre, ou le seuil est trop haut |
| « Arrêt », « Relais ouvert »          | Le programme s'est arrêté, et le relais a confirmé qu'il est ouvert              | Relancer le programme                                                                                                         |
| Aucune dose, sans message             | La terre est au-dessus du seuil bas, ou les 10 minutes ne sont pas finies        | Attendre, ou monter les seuils avec la croix, en pause                                                                        |
| Des clics, mais pas d'eau             | L'interrupteur est coupé, ou la pompe est mal câblée                             | Vérifier l'interrupteur, les piles et les fils de la pompe                                                                    |
| L'eau coule, pompe arrêtée            | C'est un siphon                                                                  | Couper l'interrupteur, et remonter le bout du tuyau plus haut que l'eau de la réserve                                         |
| « Autre fichier »                     | La carte garde les mesures d'une autre activité                                  | Les [copier](./index.md#recuperer-les-mesures), relancer, puis appuyer sur **B** pour les effacer                             |
| « fichier plein »                     | Il n'y a plus de place, après au moins 14 heures de relevé ; l'arrosage continue | Copier le fichier, puis l'effacer avec **B** au démarrage                                                                     |
| « sans fichier »                      | L'arrosage marche, mais n'est pas enregistré                                     | Au démarrage : relancer. Pendant le relevé : le programme réessaie seul                                                       |

Après une coupure de courant, l'arrosage ne reprend jamais tout seul : il faut un appui sur **A**. C'est voulu, pour qu'une pompe ne se mette pas en marche sans personne à côté.

## Jusqu'où croire la mesure

- **Le pourcentage n'est pas une quantité d'eau.** 40 % ne veut pas dire 40 % d'eau dans la terre. C'est l'échelle de la sonde, et deux terres différentes peuvent donner deux valeurs. Ne comparer que des mesures faites dans le même pot, sans déplacer la sonde.
- **La sonde ne connaît que son voisinage.** Tout près du tuyau, elle voit l'eau trop tôt ; loin de lui, trop tard. Garder la même distance d'un essai à l'autre.
- **Une hausse de 1 point ne prouve rien.** Dans l'exemple, la mesure varie déjà de 0,9 point sur une terre au repos. Avant de choisir les seuils, regarder pendant quelques minutes de combien elle bouge toute seule.
- **Deux doses de 3 secondes ne sont pas égales.** Le volume dépend des piles, de la hauteur du tuyau et du niveau de la réserve. Refaire la mesure au verre gradué à la fin de la séance.
- **Le relais annonce son état, pas celui de la pompe.** Le chiffre 1 du fichier dit que l'ordre d'arroser est parti, pas que l'eau a coulé. Seule la hausse d'humidité le confirme.

{/*
EN ATTENTE : variations de la vraie sonde dans une terre au repos, hausse par dose et temps de stabilisation dans un vrai pot, pour confirmer ou changer les seuils, la dose et l'attente
*/}

## Pour aller plus loin

- **Suivre la terre pendant plusieurs jours, sans la pompe.** Copier d'abord `ARROSE.CSV`, couper l'interrupteur, retirer les piles de la pompe et vider la réserve. La fiche [Assèchement d'un sol](./assechement-sol.md) prend alors la suite : la carte y note l'humidité jour et nuit, et il n'y a rien à inonder. Au retour, un nouvel arrosage, avec quelqu'un à côté.
- **Changer de terre.** Refaire la première dose dans du sable, puis dans du terreau. Où l'eau atteint-elle la sonde le plus vite ?
- **Se passer de pompe.** La fiche d'origine arrose avec une paille pliée, qu'un petit moteur fait basculer comme une cuillère. Quelle quantité verse-t-elle à chaque passage ? Plus besoin de relais, mais comment éviter les gouttes à côté ?
- **Regarder les modules de plus près** : [la sonde d'humidité du sol](../../micropython/parcours/jacdac/humidite-sol.md), [le relais](../../micropython/parcours/jacdac/relais.md) et [le module Power](../../micropython/parcours/jacdac/power.md).

**Dossier du programme** : <LienSample id="exao/arrosage" />.

## Avec Arduino {#arduino}

Un croquis Arduino fait la même expérience, avec les mêmes boutons et le même fichier de mesures. [Ce qui change avec Arduino](./index.md#arduino) est expliqué sur l'accueil.

:::danger Pas de bouton pour ce croquis

Il commande une pompe et n'a tourné que sur un ordinateur. Personne n'a encore vérifié ce que fait le relais quand un programme est envoyé pendant une dose. Suivre d'abord toutes les précautions de cette page, essayer sans eau, et **couper l'interrupteur de la pompe avant chaque envoi**. La pompe ne reste jamais en service sans quelqu'un à côté.

:::

- Pour l'essayer, l'ouvrir dans [l'Arduino IDE ou un Codespace](./index.md#arduino-reglages). `DOSE_S` et `ATTENTE_S` se règlent au même endroit.
- Il n'a pas de page finale « Arrêt ». Si le programme se bloque, la carte redémarre seule.

<details>
<summary>Voir le croquis</summary>

```cpp file=.external/arduino-steami-sample/examples/exao/arrosage/arrosage.ino norun

```

</details>

**Dossier du croquis** : <LienSample id="exao/arrosage" langage="arduino" />.

_Adapté de la fiche [Automatiser l'arrosage d'une plante](https://wiki.labaixbidouille.com/ressources/thedexterlab/beau-jardin-21-siecle) du projet The Dexter Lab (Erasmus+), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
