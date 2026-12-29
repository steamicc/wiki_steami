---
title: Exemples VL53L1X
sidebar_label: VL53L1X (distance)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples VL53L1X : capteur de distance

Le VL53L1X mesure la distance de ce qui se trouve devant lui par **temps de vol** (_time of flight_, ToF) : il envoie de brèves impulsions de lumière infrarouge invisible et chronomètre le temps qu'elles mettent à revenir après s'être réfléchies sur l'objet. La lumière parcourt 30 cm par nanoseconde : pour un objet à 15 cm, l'aller-retour dure une nanoseconde. Le capteur fait ce calcul lui-même et donne directement une distance en millimètres.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Sa portée va jusqu'à 4 m dans de bonnes conditions. Elle diminue avec un objet sombre ou en plein soleil (le soleil contient aussi de l'infrarouge), mais la distance mesurée dépend peu de la couleur de l'objet. Le capteur ne vise pas un point : il voit un cône d'environ 27°, et la distance donnée est celle de ce qui occupe ce cône. Ses caractéristiques, sa fiche technique et son schéma sont sur la page [Capteur de distance VL53L1X](/docs/hardware/main-components/sensors/vl53l1x).

Le VL53L1X est monté sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)) : les trois exemples de cette page marchent sur toutes les cartes. Il se trouve sur la face avant, sur le bord de la partie ronde, juste à droite de l'écran : c'est le petit boîtier à deux fenêtres marqué U11, l'une pour l'émetteur, l'autre pour le récepteur. À travers une webcam, on voit son émetteur infrarouge briller pendant les mesures, alors qu'il reste invisible à l'œil nu.

Ces exemples, [BasicDistance](#basicdistance), [ObjectCounter](#objectcounter) et [GestureDetection](#gesturedetection), sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → VL53L1X** de l'Arduino IDE ; ils écrivent leurs messages en anglais. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La page [Distance](../../explorer/distance/index.md) donne la façon la plus simple de lire la distance, avec la classe `SteamiDistance` ; ici, les exemples utilisent directement le driver du composant.

## Le pilote en bref {#le-driver-en-bref}

Les trois exemples suivent le même schéma et n'utilisent que quatre fonctions du driver `SteamiVL53L1X` :

- `SteamiVL53L1X sensor(Steami.wire());` crée le driver sur le [bus I²C interne](../../explorer/broches/i2c/index.md#le-bus-ic-interne) de la carte, où le capteur répond à l'adresse `0x29`.
- `begin()` redémarre le capteur, vérifie qu'il répond avec son identifiant (`0xEACC`), puis lui envoie la configuration par défaut fournie par STMicroelectronics : mode longue distance et toute la surface du récepteur. Cette configuration se termine par l'ordre de démarrer les mesures : après `begin()`, le capteur mesure déjà. Si le capteur ne répond pas, `begin()` renvoie `false` et les exemples écrivent `VL53L1X not detected. Check the internal I2C bus.` puis s'arrêtent.
- `startRanging()` demande des mesures en continu. Juste après `begin()`, il ne change rien, puisque le capteur mesure déjà : il rend ce démarrage explicite dans le programme, et sert surtout à relancer les mesures après un `stopRanging()`. Le capteur mesure ensuite tout seul, à son propre rythme : environ cinq mesures par seconde avec cette configuration.
- `dataReady()` demande au capteur si une nouvelle mesure est prête depuis la dernière lecture.
- `distanceMm()` lit la dernière mesure, en millimètres, puis l'acquitte : `dataReady()` reste faux jusqu'à la mesure suivante. Si aucune mesure n'est prête, la fonction relance d'abord les mesures, comme `startRanging()`, puis en attend une, jusqu'à une seconde environ, et renvoie `0` si rien n'arrive. Une autre forme, `distanceMm(valeur)`, range la distance dans la variable donnée et renvoie `false` si aucune mesure n'est arrivée. Après un `stopRanging()`, un simple appel à `distanceMm()` remet donc le capteur en mesure.

Avec chaque distance, le capteur fournit un état de la mesure, qui dit si elle est valable. `distanceMm()` lit cet état avec la distance et renvoie `0` quand la mesure n'est pas valable, par exemple quand rien n'est à portée ou que le signal renvoyé est trop faible. `rangeStatus()` donne l'état de la dernière mesure, numéroté comme dans le driver de STMicroelectronics : `0` pour une mesure valable, `1` quand l'incertitude estimée de la mesure est trop grande, `2` quand le signal renvoyé est trop faible, `7` quand la cible est trop loin pour que la distance soit certaine, `255` avant toute mesure ou quand l'attente expire. Les exemples traitent tout `0` comme une absence de mesure, et `read()` de la classe `SteamiDistance` le renvoie sous la forme `-1`.

Les exemples gardent les réglages de la configuration par défaut. Pour suivre un objet qui bouge, `setFast()`, appelée après `begin()`, fait passer le capteur à environ 26 mesures par seconde, jusqu'à 1,3 m environ. Pour choisir soi-même, `setContinuous(durée, période, mode)` prend la durée d'une mesure (20, 33, 50, 100, 200 ou 500 ms, et 15 ms en mode court), le temps entre deux mesures (1000 ms au plus) et le mode, `SteamiVL53L1X::DistanceMode::LONG` ou `SHORT`. Une mesure plus longue est plus stable et porte plus loin ; le mode court, limité à 1,3 m environ, résiste mieux à une lumière vive. De près, préférer le mode court : en mode long, une mesure de 20 ms sous-estime la distance (66 à 82 mm pour un objet à 120 mm, sur une V1c). Par exemple, `setContinuous(200, 500)` donne deux mesures par seconde. Ces réglages durent jusqu'à `begin()`, `reset()` ou `powerOff()`. Le driver ne permet pas de choisir la partie du récepteur utilisée.

Le capteur signale aussi chaque nouvelle mesure sur une ligne d'interruption reliée au microcontrôleur (`INT_DIST`, broche PB12). Le driver ne s'en sert pas : `dataReady()` lit l'état de cette ligne dans un registre du capteur, par le bus I²C.

## BasicDistance {#basicdistance}

**Ce qu'on observe** : la console écrit `VL53L1X basic distance example`, puis la distance à chaque nouvelle mesure, environ cinq fois par seconde, par exemple `Distance: 182 mm`. Quand la main s'approche puis s'éloigne du capteur, la valeur suit. Si rien n'est à portée, la mesure n'est pas valable et la console écrit `Distance: 0 mm`.

[![La main à 45 cm : Distance: 452 mm. La main plus près : Distance: 182 mm. Rien en face : Distance: 0 mm.](/img/diagrams/pilote-vl53l1x-distance-arduino.svg)](pathname:///img/diagrams/pilote-vl53l1x-distance-arduino.svg)

```cpp file=.external/arduino-steami/examples/VL53L1X/BasicDistance/BasicDistance.ino

```

**Comment ça marche** : c'est le squelette des trois exemples. Dans `setup()`, `begin()` vérifie et configure le capteur, qui mesure déjà, et `startRanging()` rend ce démarrage explicite. Dans `loop()`, le programme vient voir toutes les 50 ms si une mesure est prête, et ne la lit que dans ce cas.

Le capteur et le programme ont chacun leur rythme. Sans le test `dataReady()`, `distanceMm()` trouverait le plus souvent la mesure déjà lue : elle relancerait les mesures et attendrait la suivante, et le programme resterait bloqué dans cette attente au lieu de faire autre chose. Avec le test, chaque mesure est lue une seule fois, au premier tour de `loop()` qui suit son arrivée, et la console reçoit une ligne par mesure.

<EssayerExemple id="VL53L1X/BasicDistance" />

## ObjectCounter {#objectcounter}

**Ce qu'on observe** : poser la carte face à un mur ou à un meuble, à quelques dizaines de centimètres, et ne rien passer devant le capteur au démarrage, jusqu'à ce que la console affiche la distance du fond, par exemple `Background: 640 mm. Counting objects...` (quelques secondes). Ensuite, chaque passage de la main, ou d'un objet, entre le capteur et le fond ajoute 1 au compteur, `Object detected! Count: 3`.

[![La carte vise un mur à 640 mm : c'est le fond. Un objet passe entre les deux, la distance devient plus courte et le compteur augmente.](/img/diagrams/pilote-vl53l1x-compteur-arduino.svg)](pathname:///img/diagrams/pilote-vl53l1x-compteur-arduino.svg)

Si le fond est trop proche (5 cm ou moins) ou n'a pas pu être mesuré, l'exemple l'écrit et s'arrête : dégager le champ devant le capteur et appuyer sur le bouton Reset de la carte.

```cpp file=.external/arduino-steami/examples/VL53L1X/ObjectCounter/ObjectCounter.ino

```

**Comment ça marche** : le programme ne cherche pas un objet à une distance fixe, mais quelque chose de plus proche que le fond. Il commence par une **calibration** : `measureBackground()` fait la moyenne de 20 mesures, en ignorant les `0`. Cette fonction appelle `distanceMm()` sans tester `dataReady()` : ici, c'est voulu, car quand aucune mesure n'est prête, `distanceMm()` relance les mesures puis attend elle-même la suivante. Le comptage s'adapte ainsi à la pièce : il marche aussi bien face à un mur proche que face à un meuble plus loin.

Un objet est compté quand la distance passe sous `fond - 50 mm`, et il n'est considéré comme reparti que quand elle remonte au-dessus de `fond - 30 mm`. Ces deux seuils différents forment une **hystérésis** : entre les deux, rien ne change. Avec un seul seuil, un objet tout juste à la limite ferait varier la mesure de quelques millimètres d'une lecture à l'autre, et serait compté plusieurs fois. La variable `objectPresent` fait que l'objet n'est compté qu'à son arrivée, pas à chaque mesure tant qu'il reste devant.

Comme le capteur voit un cône et non un fin faisceau, un objet peut être compté en passant sur le côté, sans couper l'axe du capteur : ce n'est pas une barrière lumineuse précise.

<EssayerExemple id="VL53L1X/ObjectCounter" />

## GestureDetection {#gesturedetection}

**Ce qu'on observe** : quand la main passe devant le capteur, à moins de 15 cm, et se retire aussitôt, la LED RGB s'allume en bleu et la console écrit `Wave: LED on`. Un deuxième passage l'éteint, `Wave: LED off`. Une main qui reste devant le capteur ne fait rien : il faut la retirer au-delà de 25 cm moins de 0,6 s après l'avoir approchée.

[![La main descend à moins de 15 cm puis remonte : la LED s'allume en bleu et la console écrit Wave: LED on. Le même geste l'éteint : Wave: LED off.](/img/diagrams/pilote-vl53l1x-geste-arduino.svg)](pathname:///img/diagrams/pilote-vl53l1x-geste-arduino.svg)

```cpp file=.external/arduino-steami/examples/VL53L1X/GestureDetection/GestureDetection.ino

```

**Comment ça marche** : le capteur ne reconnaît pas de geste, il ne donne qu'une distance. C'est le programme qui reconnaît le passage de la main dans la suite des distances, avec deux états : main proche (`handNear` vrai) ou non.

- Proche veut dire moins de 150 mm (`NEAR_MM`) sur deux mesures de suite (`NEAR_READINGS`) : une seule mesure aberrante ne déclenche rien.
- Loin veut dire plus de 250 mm (`FAR_MM`), ou une lecture à `0`, comptée comme une absence de mesure. De 150 à 250 mm, l'état ne change pas : c'est la même hystérésis que dans [ObjectCounter](#objectcounter).
- Le passage de proche à loin bascule la LED seulement s'il arrive au plus 600 ms (`WAVE_MAX_MS`) après la première mesure proche. Au-delà, la main est considérée comme posée devant le capteur, pas comme un geste.

À environ cinq mesures par seconde, les deux mesures proches et la mesure loin occupent déjà 0,4 s environ : la fenêtre de 600 ms laisse peu de marge, et un geste trop rapide passe entre deux mesures sans être vu. C'est pourquoi le programme lit chaque mesure dès qu'elle est prête : il n'attend 10 ms que quand aucune mesure n'est disponible. `LED_BLUE` est le canal bleu de la LED RGB (voir [Noms des broches](../../explorer/led-boutons/index.md#noms-des-broches)).

<EssayerExemple id="VL53L1X/GestureDetection" />

## Pour aller plus loin

D'autres croquis, plus complets, se servent de ce composant :

- [Une alarme de proximité](/docs/software/arduino/explorer/distance/alarme) : le buzzer sonne quand la main s'approche ;
- [Une jauge de distance à l'écran](/docs/software/arduino/explorer/distance/jauge) : la distance à l'écran, avec un anneau qui se remplit ;
- [Le radar de recul](/docs/software/arduino/projets/instruments/parking-sensor) : des bips de plus en plus rapides à mesure que la main se rapproche.
