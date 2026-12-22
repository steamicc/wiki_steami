---
title: Exemples LIS2MDL
sidebar_label: LIS2MDL (magnétomètre)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore minmax ecart -->

# Exemples LIS2MDL : magnétomètre et boussole

Le LIS2MDL est un **magnétomètre** : il mesure le champ magnétique qui le traverse, sur trois axes perpendiculaires x, y et z, et le driver donne chaque composante en microteslas (µT). Loin des aimants et du métal, ce champ est celui de la Terre, qui vaut de 25 à 65 µT selon le lieu. Il est dirigé vers le nord magnétique et, en France, il plonge vers le sol : sa composante verticale y est même plus forte que sa composante horizontale. Une boussole électronique se sert de la composante horizontale pour trouver le nord.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le LIS2MDL est monté sur les trois releases de la carte, **V1c, V1b et V1a** (voir [Révisions de la carte](/docs/hardware/revisions)) : les dix exemples de cette page mesurent sur toutes les cartes. `tilt_compensated_heading.py` lit aussi l'accéléromètre ISM330DL, monté lui aussi sur les trois releases (voir [Mouvement](../../explorer/mouvement/index.md)). `compass_display.py` dessine une boussole sur l'écran avec `steami.Screen`, qui pilote l'écran rond GC9A01 de la V1c comme l'écran SSD1327 des V1a et V1b (voir [Écran](../../explorer/ecran/index.md)). `field_logger.py` enregistre ses mesures dans le fichier du disque USB, par l'intermédiaire du DAPLink. Sur la V1a, le bus I²C interne arrive au STM32F103 du DAPLink par d'autres broches que sur les V1b et V1c (voir [Bus I2C interne](/docs/hardware/pin-mapping/internal-bus#bus-i2c-interne-i2c1)) : le fonctionnement de cet exemple sur une V1a n'a pas été vérifié. Les neuf exemples autres que `compass_display.py` n'utilisent pas l'écran : il garde l'image du programme précédent, ce qui n'est pas une panne. Les caractéristiques du capteur, sa fiche technique et son schéma sont sur la page [Magnétomètre LIS2MDL](/docs/hardware/main-components/sensors/lis2mdl).

Le capteur mesure tout le champ qui le traverse, pas seulement celui de la Terre : celui des pièces aimantées de la carte elle-même, des aimants, des objets en fer ou en acier et des câbles proches s'y ajoute. Sans calibration, une V1c posée à plat a ainsi lu environ 182 µT au total avec le croquis Arduino [BasicReader](../../../arduino/reference/exemples/lis2mdl.md#basicreader), qui lit le même capteur avec la même conversion. C'est pourquoi les quatre exemples qui calculent un cap, `compass_display.py`, `calibrate_2d.py`, `magnet_compass.py` et `tilt_compensated_heading.py`, commencent par une **calibration**, qui mesure ce champ propre à la carte pour le retirer, puis vérifient qu'elle a réussi. Les autres exemples affichent ou enregistrent le champ sans calibration.

Cette page présente deux familles d'exemples :

- sept exemples du driver `lis2mdl`, ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/lis2mdl/examples`}><code>lib/lis2mdl/examples</code></a> : `basic_read.py`, `field_map.py`, `low_power_one_shot.py`, `door_sensor.py`, `calibrate_2d.py`, `magnet_compass.py` et `tilt_compensated_heading.py` ; ils écrivent leurs messages en anglais ;
- trois programmes du dépôt d'exemples [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), chacun dans son dossier, que le lien **Dossier** sous son code ouvre : `compass_display.py`, `field_logger.py` et `metal_detector.py` (les dossiers portent les mêmes noms avec des tirets, par exemple `compass-display`) ; ils écrivent leurs messages en français.

Les exemples qui affichent la température notent les degrés Celsius `C`, sans le signe °. La page [Boussole](../../explorer/mouvement/boussole.md) donne la façon la plus simple de lire le cap et le champ, avec les classes `Compass` et `Magnetometer` de la couche `steami`, qui appliquent d'elles-mêmes une calibration enregistrée sur la carte ; ici, les exemples créent leur propre driver, `LIS2MDL(I2C("I2CINT"))` (`LIS2MDL(Steami.i2c())` dans les trois programmes du sample), qui ne la reçoit pas.

Chaque exemple a un bouton **Essayer sur la carte** (voir [Premier essai pas à pas](../../demarrer/premier-essai.md)). Seul `field_logger.py` s'arrête de lui-même, au bout d'une minute ; les neuf autres tournent jusqu'à un clic sur **Arrêter**, qui interrompt le programme comme Ctrl-C, puis redémarre MicroPython. Le message `Press Ctrl+C to stop.` (`Ctrl-C pour arrêter.` dans `metal_detector.py`) de certains exemples vise Thonny ou `mpremote` : depuis le wiki, cliquer sur **Arrêter**. `field_logger.py` demande en plus une confirmation, car il écrit dans le fichier du disque USB de la carte.

## Le driver en bref

Les exemples créent tous le driver de la même façon :

- `LIS2MDL(I2C("I2CINT"))` crée le driver sur le [bus I²C interne](../../explorer/broches/i2c.md#bus-interne-i2c1) de la carte, où le capteur répond à l'adresse `0x1E`. À sa création, le driver redémarre le capteur, attend 10 ms, puis le règle en **mode continu** à 10 mesures par seconde, avec la compensation en température du capteur activée. Après la création, le capteur mesure déjà, tout seul. Le driver ne vérifie pas l'identité du capteur : `device_id()` la lit (`0x40` pour un LIS2MDL), mais aucun exemple ne s'en sert. Si le capteur ne répond pas, la création s'arrête sur une `OSError`.
- `set_continuous(hz)` choisit le nombre de mesures par seconde (10, 20, 50 ou 100) et laisse le capteur en mode continu. Toute autre valeur lève une `ValueError`, sans changer le réglage.

Pour lire les mesures :

- `magnetic_field_ut()` lit les trois composantes x, y et z et les convertit en µT : chaque unité brute du capteur vaut 0,15 µT. `magnetic_field()` donne les mêmes composantes en unités brutes. Ces valeurs ne sont pas calibrées : elles contiennent le champ propre de la carte.
- `magnitude_ut()` fait sa propre lecture et renvoie l'intensité du champ, la longueur du vecteur : √(x² + y² + z²), en µT, sans calibration non plus.
- `temperature()` lit le thermomètre interne du capteur, qui lui sert à compenser ses mesures. Le driver compte 8 unités brutes par degré et fait correspondre la valeur brute 0 à 25 °C, un choix tiré de l'observation : la fiche technique ne garantit pas ce point de départ, et la température lue est indicative. `set_temp_offset()` et `calibrate_temperature()` la corrigent, mais les exemples ne s'en servent pas.

En mode continu, ces lectures n'attendent pas de nouvelle mesure : elles renvoient la dernière que le capteur a rangée dans ses registres. `data_ready()` dit si une nouvelle mesure est arrivée, mais les exemples ne s'en servent pas : ils lisent à leur propre rythme, avec `sleep_ms()`. Un programme qui lit plus vite que le capteur ne mesure obtient donc plusieurs fois la même valeur. C'est pourquoi `compass_display.py`, qui calibre avec une lecture toutes les 20 ms, règle le capteur à 50 mesures par seconde. `calibrate_2d.py`, `magnet_compass.py` et `tilt_compensated_heading.py` calibrent eux aussi avec une lecture toutes les 20 ms, mais gardent les 10 mesures par seconde de la création : chaque mesure y est lue plusieurs fois, ce qui ne change ni le minimum ni le maximum relevés, seulement le nombre de mesures différentes.

Pour mesurer seulement de temps en temps :

- `power_off()` met le capteur au repos (mode _idle_) : il ne mesure plus, et consomme moins.
- `read_one_shot()` lui fait faire une seule mesure (mode _single_), attend qu'elle soit prête, un peu plus de 100 ms au plus, et renvoie les trois composantes en unités brutes, sans conversion en µT. Si la mesure n'arrive pas à temps, elle lève une `OSError` (`LIS2MDL one-shot data ready timeout`). Après une mesure unique, le capteur revient de lui-même au repos.
- `magnetic_field_ut()`, `magnitude_ut()` et `temperature()` font de même quand elles trouvent le capteur au repos : elles lui font d'abord faire une mesure unique, puis la lisent.

Pour la boussole :

- `calibrate_minmax_2d(samples, delay_ms)` et `calibrate_minmax_3d(samples, delay_ms)` calibrent le capteur pendant que la carte tourne, en relevant le minimum et le maximum de chaque axe. Ils rangent le résultat dans des attributs du driver, `x_off`, `y_off`, `z_off` (le décalage de chaque axe, en unités brutes) et `x_scale`, `y_scale`, `z_scale` (l'échelle de chaque axe) ; la version 2D ne touche pas à ceux de z. La calibration reste en mémoire vive : elle se perd au redémarrage du programme. Sans paramètres, `calibrate_minmax_2d()` lit 300 mesures et `calibrate_minmax_3d()` 600, une toutes les 20 ms. Si une lecture échoue, la calibration lève une `OSError` sans rien changer : la calibration précédente est gardée, et les exemples écrivent `Read error: calibration not changed.` (`Erreur de lecture : calibration inchangée.` dans `compass_display.py`). [`compass_display.py`](#digitalcompass) et [`magnet_compass.py`](#magnetcompass) détaillent ce que chacune corrige. `read_calibration()` renvoie les six valeurs, et `set_calibrate_step()` les remplace.
- `unturned_axis()` vérifie la dernière calibration : elle renvoie la lettre du premier axe, `"X"`, `"Y"` ou `"Z"`, dont l'étendue (le maximum moins le minimum, deux fois l'échelle) reste sous 200 unités brutes, soit 30 µT, et `None` quand les trois axes sont plausibles. Sur une carte tournée dans tous les sens, le champ terrestre fait varier chaque axe d'environ 600 unités brutes ; sur une carte qui n'a pas tourné, seul le bruit de mesure le fait varier. `unturned_axis(flat=True)` ne vérifie que x et y, après `calibrate_minmax_2d()`, qui ne touche pas à z ; comme cette calibration donne à x et à y la même échelle, la moyenne des deux, c'est cette moyenne qui est vérifiée. Quand un axe n'a pas assez tourné, les exemples écrivent `An axis was not turned enough: reset the board and try again.` (`Un axe n'a pas assez tourné : réinitialiser la carte et recommencer.` dans `compass_display.py`) : la calibration a quand même été remplacée, et le cap calculé avec elle est faux.
- `calibrate_quality(samples_check, delay_ms)` relit le champ en lui appliquant la calibration en cours et renvoie des indicateurs de qualité : voir [`calibrate_2d.py`](#magneticcalibration).
- `heading_flat_only()` lit le champ, lui applique la calibration et renvoie le **cap** de la carte posée à plat, en degrés : 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord magnétique, puis 90 à l'est, 180 au sud et 270 à l'ouest, jamais 360. D'après un commentaire du driver, cette convention a été mesurée sur une V1c.
- `direction_label(cap)` renvoie la direction la plus proche parmi huit, `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` et `NW` (W pour _west_, l'ouest). Chacune couvre 45° centrés sur elle : `N` va de 337,5° à 22,5°.
- `set_heading_filter(alpha)` lisse le cap renvoyé par `heading_flat_only()` et par `heading_with_tilt_compensation()` : voir [`compass_display.py`](#digitalcompass).
- `heading_with_tilt_compensation(lire_accel)` donne le même cap, corrigé de l'inclinaison de la carte, à partir de l'accélération mesurée par l'ISM330DL, en g : `lire_accel` est une fonction qui renvoie cette accélération (voir [`tilt_compensated_heading.py`](#tiltcompensatedheading)).
- `set_declination(degres)` ajoute au cap la déclinaison magnétique du lieu, pour viser le nord géographique, et `set_heading_offset(degres)` un décalage choisi ; les exemples ne s'en servent pas.

Le capteur peut signaler chaque nouvelle mesure sur une ligne d'interruption reliée au microcontrôleur (`INT_MAG`, broche PD1). Le driver ne l'active que si on le crée avec `drdy_enable=True`, et les exemples ne s'en servent pas.

## `basic_read.py` {#basicreader}

**Ce qu'on observe** : la console écrit `LIS2MDL basic read example` et `Press Ctrl+C to stop.`, puis deux lignes par seconde, de la forme `Magnetic field: X=… uT  Y=… uT  Z=… uT  |B|=… uT  Temp=… C` : le champ sur x, y et z en µT, son intensité en µT et la température du capteur en °C, chaque nombre avec deux décimales. Pour une V1c posée à plat, les valeurs relevées étaient de l'ordre de X = −103,20 µT, Y = 20,25 µT, Z = −148,65 µT, |B| = 182,09 µT et 20,87 °C. Carte immobile, les valeurs varient d'environ 1 µT d'une ligne à l'autre. Quand on tourne la carte, les trois composantes changent ; quand on approche un aimant, elles bondissent.

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/basic_read.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [BasicReader](../../../arduino/reference/exemples/lis2mdl.md#basicreader). Le capteur mesure tout seul depuis la création du driver, dix fois par seconde. Toutes les 500 ms, `magnetic_field_ut()` lit la dernière mesure, `temperature()` le thermomètre du capteur et `magnitude_ut()` l'intensité du champ. `magnitude_ut()` ne reprend pas les trois composantes déjà lues : elle fait sa propre lecture du capteur, qui tombe presque toujours sur la même mesure. Le programme n'intercepte aucune erreur : une lecture qui échoue l'arrête sur une `OSError`.

Ces valeurs ne sont pas calibrées : elles contiennent le champ propre de la carte, et l'intensité affichée peut dépasser de loin les 25 à 65 µT du champ terrestre. Ce champ propre tourne avec la carte, alors que le champ terrestre garde sa direction : selon l'orientation, les deux s'ajoutent plus ou moins, et l'intensité change elle aussi quand on tourne la carte. Aucune fonction de ce driver ne renvoie un champ calibré en µT. La classe `Magnetometer` de la couche `steami` le fait (voir [Le champ magnétique](../../explorer/mouvement/boussole.md#le-champ-magnétique)) : une fois le champ propre retiré, l'intensité reste à peu près constante, autour de 25 à 65 µT.

## `field_map.py` {#fieldmap}

**Ce qu'on observe** : la console écrit `Field map example` et `Move the board around and watch how the field changes.`, puis une ligne de titres soulignée de tirets, et deux lignes par seconde. Chaque ligne donne, en µT, le champ sur x, y et z, son intensité (colonne `|B|(uT)`), puis pour chaque axe l'intervalle `[min, max]` des valeurs vues depuis le lancement (colonnes `X range`, `Y range` et `Z range`). Carte immobile, les intervalles restent étroits. En tournant la carte lentement dans tous les sens, ils s'élargissent, puis cessent de grandir quand chaque axe a vu son minimum et son maximum.

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/field_map.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [FieldMap](../../../arduino/reference/exemples/lis2mdl.md#fieldmap). Toutes les 500 ms, le programme lit le champ avec `magnetic_field_ut()` et calcule lui-même l'intensité, √(x² + y² + z²), à partir de ces trois valeurs : contrairement à `magnitude_ut()`, il ne refait pas de lecture. `update_minmax()` renvoie le nouveau minimum et le nouveau maximum d'un axe. Ils partent de 10⁹ et de −10⁹ : la première mesure les remplace tous les deux. Les colonnes sont alignées par les largeurs données à `format()`, comme `{:8.2f}` (8 caractères, 2 décimales). Une lecture qui échoue arrête le programme sur une `OSError`.

Ces minimums et maximums sont ceux que relève `calibrate_minmax_3d()` (voir [`magnet_compass.py`](#magnetcompass)), ici en µT. Une fois la carte tournée dans tous les sens, le milieu de chaque intervalle est le décalage dû au champ propre de la carte sur cet axe, et la moitié de sa largeur est à peu près l'intensité du champ terrestre. Les valeurs n'étant pas calibrées, les intervalles ne sont donc pas centrés sur 0. Pour repartir d'intervalles vides, cliquer sur **Arrêter**, puis relancer le programme.

## `field_logger.py` {#fieldlogger}

**Ce qu'on observe** : sans message de départ, la console écrit la ligne de titres `secondes,x_ut,y_ut,z_ut,norme_ut,temperature_c`, puis une ligne par seconde environ avec six nombres séparés par des virgules : les secondes depuis le début de l'enregistrement, le champ sur x, y et z en µT, son intensité en µT et la température du capteur en °C. Chaque ligne est aussi ajoutée au fichier **LIS2MDL.CSV** du lecteur **STEAMI**. Au bout d'une minute environ, après la première ligne qui compte 60 secondes ou plus, la console écrit `Enregistrement terminé.` et `Le fichier CSV est disponible sur le disque USB du DAPLink.`, et le programme s'arrête.

```python file=.external/micropython-steami-sample/examples/lis2mdl/field-logger/main.py confirm="Renomme le fichier du disque USB de la carte en LIS2MDL.CSV, puis y ajoute une ligne de titres et une ligne par seconde pendant 60 secondes : les lignes déjà écrites restent"

```

**Dossier** : <LienSample id="lis2mdl/field-logger" />.

**Comment ça marche** : l'équivalent Arduino, [FieldLogger](../../../arduino/reference/exemples/lis2mdl.md#fieldlogger), écrit les mêmes titres et les mêmes messages. Le programme crée trois objets sur le bus I²C interne, `Steami.i2c()` : le driver du LIS2MDL, le pont vers le DAPLink, `DaplinkBridge`, et le driver du fichier, `DaplinkFlash`, qui passe par ce pont (voir [Le fichier du disque USB](../../explorer/fichiers/disque-usb.md)).

`set_filename("LIS2MDL", "CSV")` nomme le fichier **LIS2MDL.CSV**, à chaque lancement. Le disque USB n'a qu'un fichier : cet exemple le renomme, sans effacer les lignes qu'il contient. Le programme écrit ensuite la ligne de titres sur la console et l'ajoute au fichier, elle aussi à chaque lancement : dans le fichier, chaque série commence par elle.

Dans la boucle, le programme compte les secondes entières écoulées, lit le champ, l'intensité (par une seconde lecture, avec `magnitude_ut()`) et la température, puis assemble la ligne avec `format()`. Il l'écrit sur la console et l'ajoute à la fin du fichier avec `write_line()`. Dès que la ligne écrite compte 60 secondes (`DUREE_S`) ou plus, il quitte la boucle ; sinon, il attend une seconde. Comme chaque écriture attend que le DAPLink soit prêt, l'intervalle entre deux lignes est un peu plus long qu'une seconde, et la première colonne peut sauter une valeur de temps en temps.

Le programme ne vérifie rien : si le DAPLink ne répond pas, `set_filename()` l'arrête sur une `OSError`, avant toute écriture, et une écriture qui échoue, par exemple dans un fichier plein, l'arrête de la même façon. Les valeurs ne sont pas calibrées, comme dans [`basic_read.py`](#basicreader).

Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton **Reset** ne suffit pas. Lancé depuis le wiki, le programme n'est pas enregistré sur la carte : le rebranchement ne le relance pas. Le fichier s'ouvre ensuite avec un tableur, où chaque série commence par sa ligne de titres et repart de 0 seconde.

La constante `EFFACER_AU_DEMARRAGE` vaut `False`. En la passant à `True` dans une copie du programme, celui-ci efface tout le fichier avec `clear_flash()` à chaque lancement, avant de le nommer, et écrit `Flash effacée.` : l'effacement prend jusqu'à une vingtaine de secondes selon la taille du fichier, et les mesures précédentes sont perdues. La section [Le fichier du disque USB](../../explorer/fichiers/disque-usb.md) de la page Stockage donne les règles de ce fichier.

## `low_power_one_shot.py` {#lowpoweroneshot}

**Ce qu'on observe** : la console écrit `Low-power one-shot example`, `The sensor stays in idle mode between readings.` et `One sample every 10 seconds.`. Dix secondes plus tard, puis toutes les dix secondes environ, elle écrit une ligne `One-shot read:` avec le champ sur x, y et z (`X=`, `Y=`, `Z=`) et son intensité (`|B|=`) en µT, puis la température du capteur (`Temp=`) en °C, chaque nombre avec deux décimales.

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/low_power_one_shot.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [LowPowerOneShot](../../../arduino/reference/exemples/lis2mdl.md#lowpoweroneshot). Au début de chaque tour de boucle, `power_off()` met le capteur au repos, puis le programme attend 10 secondes, en cent pauses de 100 ms (d'après son commentaire, pour que Ctrl-C reste rapide). `read_one_shot()` fait alors faire une seule mesure au capteur et renvoie les trois composantes en unités brutes : le programme les convertit lui-même en µT, en les multipliant par 0,15, puis calcule l'intensité, √(x² + y² + z²). Après la mesure, le capteur est revenu au repos : `temperature()` lui fait faire sa propre mesure unique pour lire la température. Si la mesure n'arrive pas à temps, `read_one_shot()` arrête le programme sur une `OSError`, là où le croquis Arduino affiche un champ nul.

Entre deux lectures, le capteur ne mesure pas : c'est l'intérêt de ce mode pour une carte alimentée par sa batterie. L'économie ne porte toutefois que sur le capteur : le programme ne met en veille ni le microcontrôleur ni le reste de la carte. Les valeurs ne sont pas calibrées, comme dans [`basic_read.py`](#basicreader).

## `metal_detector.py` {#metaldetector}

**Ce qu'on observe** : la console écrit `Exemple de détecteur de métaux LIS2MDL` et `Garder la carte loin de tout métal pendant la mesure de référence.` ; pendant un peu plus de trois secondes, la carte doit rester immobile, loin de tout objet métallique. Elle écrit ensuite le champ de référence, `Intensité de référence : … uT`, puis `Approcher un objet métallique du capteur.` et `Ctrl-C pour arrêter.`. Ensuite, environ cinq fois par seconde, elle écrit une ligne `CALME` avec l'intensité du champ (`|B|=`), l'écart à la référence (`ecart=`), en µT, et une barre de 20 caractères, par exemple `[--------------------]`, qui se remplit de `#` en proportion de l'écart, un `#` par 3 µT, et qui est pleine à 60 µT. Quand on approche un aimant ou un objet en fer ou en acier (ciseaux, tournevis) tout près de la carte, l'écart grandit ; à partir de 8 µT, les lignes commencent par `ALERTE` et le buzzer bipe, d'autant plus aigu et plus long que l'écart est grand.

**Matériel** : un aimant, ou un objet en fer ou en acier (ciseaux, tournevis).

```python file=.external/micropython-steami-sample/examples/lis2mdl/metal-detector/main.py

```

**Dossier** : <LienSample id="lis2mdl/metal-detector" />.

**Comment ça marche** : ce détecteur ne cherche pas le métal lui-même : il guette une **variation de l'intensité du champ magnétique**. Un aimant ajoute son propre champ ; un objet en fer ou en acier concentre et dévie le champ terrestre autour de lui. L'aluminium, le cuivre, l'or ou l'acier inoxydable de certains couverts ne modifient pratiquement pas un champ qui ne varie pas : ce détecteur ne les voit pas.

Au démarrage, le programme fait la moyenne de 30 intensités lues avec `magnitude_ut()`, une toutes les 100 ms : c'est la référence, le champ sans objet. Dans la boucle, il calcule l'écart entre chaque intensité et cette référence, en valeur absolue. `faire_barre()` remplit la barre en proportion de cet écart, jusqu'à 60 µT (`ECART_ALERTE_MAX_UT`), où elle est pleine. Le seuil d'alerte est fixe : 8 µT (`ECART_ALERTE_MIN_UT`). C'est l'équivalent du croquis Arduino [MetalDetector](../../../arduino/reference/exemples/lis2mdl.md#metaldetector), qui écrit les mêmes messages.

À partir du seuil, `bip_alerte()` joue un bip avec `tone()` de la couche `steami` (voir [Buzzer](../../explorer/son/buzzer.md)). Sa fréquence monte d'environ 1090 Hz au seuil de 8 µT jusqu'à 3000 Hz pour un écart de 60 µT ou plus, et sa durée d'environ 50 ms à 120 ms : la formule part de 800 Hz et 40 ms pour un écart nul, qui ne déclenche pas de bip. `tone()` arrête le bip tout seul, sans bloquer le programme : `bip_alerte()` attend quand même la fin du bip, puis la boucle attend encore 100 ms. Chaque bip est ainsi suivi d'un silence, et les bips ne se fondent jamais en un son continu. Sans alerte, la boucle attend 200 ms avant la mesure suivante.

Le champ n'est pas calibré : la référence contient le champ propre de la carte. Comme dans [`basic_read.py`](#basicreader), l'intensité mesurée change avec l'orientation de la carte, puisque ce champ propre n'est pas retiré. Pencher ou retourner la carte, surtout, fait bouger par rapport à elle la forte composante verticale du champ terrestre, et peut suffire à déclencher l'alerte sans aucun objet. Pour que la détection ait un sens, garder la carte dans l'orientation qu'elle avait pendant la mesure de la référence et approcher l'objet d'elle. L'effet d'un objet en fer diminue très vite avec la distance : l'approcher tout près de la carte, en cherchant l'endroit où la réaction est la plus forte.

## `door_sensor.py` {#doorsensor}

**Ce qu'on observe** : la console écrit `Door sensor example`, demande de placer la carte porte fermée, avec l'aimant à sa place (`Place the board with the door closed and the magnet in its normal closed position.`), puis `Measuring closed-door baseline...`. Six secondes plus tard, elle écrit le champ de référence, `Closed baseline: … uT`, puis `Monitoring door state changes...`. Ensuite, elle n'écrit plus rien tant que l'état de la porte ne change pas. À l'ouverture, elle écrit une ligne `Door opened`, à la fermeture une ligne `Door closed`, chacune précédée du temps écoulé depuis la mesure de référence, par exemple `[t+12.4s]`, et suivie de l'intensité du champ (`|B|=`) et de sa baisse par rapport à la référence (`drop=`), en µT.

**Matériel** : un aimant, fixé sur la partie qui bouge (une porte, un tiroir, le couvercle d'une boîte), et la carte fixée sur la partie fixe, aussi près que possible de l'aimant quand la porte est fermée.

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/door_sensor.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [DoorSensor](../../../arduino/reference/exemples/lis2mdl.md#doorsensor), avec les mêmes seuils et les mêmes messages. Au démarrage, le programme fait la moyenne de 60 intensités lues avec `magnitude_ut()`, une toutes les 100 ms : c'est la référence, le champ porte fermée, aimant compris. Dans la boucle, toutes les 200 ms, il calcule la **baisse** de l'intensité par rapport à cette référence. Tant que la porte est tenue pour fermée, le programme la déclare ouverte dès que la baisse atteint 10 µT (`OPEN_DROP_UT`) ; une fois ouverte, il la déclare fermée quand la baisse redescend à 6 µT ou moins (`CLOSE_RECOVER_UT`). Entre les deux seuils, l'état ne change pas : quand l'aimant s'arrête près d'une limite, la petite variation des mesures ne fait pas alterner les messages. Un seuil d'entrée différent du seuil de sortie s'appelle une **hystérésis**. Le programme n'écrit une ligne qu'à chaque changement d'état. Une lecture qui échoue l'arrête sur une `OSError`.

Le programme ne guette qu'une baisse : il suppose qu'en s'éloignant, l'aimant fait diminuer l'intensité mesurée. Le champ de l'aimant s'ajoute pourtant à celui que le capteur mesure déjà, en tenant compte des directions : selon le sens de l'aimant, il peut au contraire faire baisser l'intensité quand il est proche. L'ouverture fait alors monter l'intensité, et la console n'écrit rien. Dans ce cas, retourner l'aimant, porte fermée, puis cliquer sur **Arrêter** et relancer le programme pour refaire la mesure de référence.

Le champ n'est pas calibré : comme pour [`metal_detector.py`](#metaldetector), la référence n'a de sens que si la carte ne bouge pas. Fixée sur la partie fixe, elle garde son orientation.

## `compass_display.py` {#digitalcompass}

**Ce qu'on observe** : l'écran affiche `BOUSSOLE` en haut, `Calibration...` au centre et `Tourner` et `à plat` en bas. Une seconde plus tard, la console demande `Faire tourner la carte à plat sur un tour complet pour la calibration, pendant environ 25 secondes...`. Il faut alors faire tourner la carte posée à plat, écran vers le haut, sur plusieurs tours complets, jusqu'au message `Calibration terminée.`. Pendant la calibration, la console n'écrit rien d'autre. Si la carte n'a pas assez tourné, la console écrit `Un axe n'a pas assez tourné : réinitialiser la carte et recommencer.` à la place de `Calibration terminée.`, et `Erreur de lecture : calibration inchangée.` si une lecture a échoué. Elle rappelle ensuite `Faire tourner la carte à plat sur un tour complet pour un meilleur résultat.`, écrit la ligne de titres `cap_deg,direction`, puis environ quatre lignes par seconde avec le cap en degrés et la direction, par exemple `92.4,E`.

L'écran affiche en même temps une rose des vents, avec les lettres `N`, `E`, `S` et `W` et une aiguille. Quand on tourne la carte, la rose tourne dans l'autre sens : le `N` et l'aiguille restent tournés vers le nord magnétique.

```python file=.external/micropython-steami-sample/examples/lis2mdl/compass-display/main.py

```

**Dossier** : <LienSample id="lis2mdl/compass-display" />.

**Comment ça marche** : quand la carte tourne à plat, seules les composantes x et y du champ terrestre changent : le point (x, y) décrit un cercle. Le champ propre de la carte, lui, tourne avec elle : il s'ajoute toujours de la même façon à x et à y, et déplace tout le cercle loin de l'origine. C'est ce qu'on appelle l'effet **fer dur** (_hard iron_). Sans correction, le cap calculé est faux.

`calibrate_minmax_2d(samples=1000, delay_ms=20)` lit le champ 1000 fois, une fois toutes les 20 ms (d'où le réglage à 50 mesures par seconde avec `set_continuous(50)`), soit 20 secondes de pauses plus le temps des lectures, environ 25 secondes comme l'annonce le message, en notant le minimum et le maximum de x et de y. Le milieu de chaque intervalle donne le centre du cercle : ce sont les décalages `x_off` et `y_off`, que le driver retire ensuite de chaque mesure. Le driver calcule aussi une échelle, la moitié de l'étendue de chaque axe, mais il donne aux deux axes la moyenne des deux : x et y sont divisés par le même nombre, ce qui ne change pas l'angle. Cette calibration ne corrige donc que le décalage. Il faut des tours complets : sans eux, le minimum ou le maximum manque, et le centre est mal placé. `unturned_axis(flat=True)` vérifie ensuite que x et y ont assez varié pendant la calibration (voir [Le driver en bref](#le-driver-en-bref)). Pour recommencer la calibration, cliquer sur **Arrêter**, puis relancer le programme.

Ensuite, toutes les 250 ms, `heading_flat_only()` retire le décalage, puis calcule l'angle entre le haut de l'écran et la composante horizontale du champ à partir de x et de y. `direction_label()` traduit ce cap en direction. Le cap n'est juste que carte à plat : une carte penchée mélange au calcul une part de la composante verticale du champ, qui est forte en France. Il est compté par rapport au nord magnétique, pas au nord géographique (voir [Boussole](../../explorer/mouvement/boussole.md)).

`set_heading_filter(0.2)` lisse le cap : chaque nouvel angle ne compte que pour 20 % dans le cap renvoyé, le reste vient des précédents. Le cap affiché tremble moins, mais il met quelques secondes à rattraper un changement d'orientation. Le driver ne fait pas la moyenne des angles eux-mêmes, mais des directions qu'ils représentent : une moyenne de 359° et de 1° donnerait 180°, le sud, alors que le filtre donne un cap proche de 0°, autour du nord.

L'écran est piloté par `steami.Screen`, qui marche sur les trois releases : l'écran rond GC9A01 de la V1c comme l'écran SSD1327 des V1a et V1b. Le programme crée l'écran et appelle `screen.begin()` avant tout le reste : son image demande un grand bloc de mémoire vive, plus facile à trouver au début du programme (voir [Écran](../../explorer/ecran/index.md)). Dans la boucle, `screen.compass(cap_deg)` dessine le widget [Boussole](../../explorer/ecran/widgets/boussole.md) : deux cercles, les quatre lettres et un trait tous les 45°, tournés d'autant que le cap, pour que le `N` montre le nord, et une aiguille claire vers le nord, dont l'autre moitié est sombre. `screen.show()` envoie l'image à l'écran.

Quand le programme est interrompu, l'exception `KeyboardInterrupt` est interceptée, et le bloc `finally` efface en principe l'écran : un second Ctrl-C reçu pendant cet effacement l'interromprait à son tour, et l'écran garderait la dernière boussole.

Le croquis Arduino [DigitalCompass](../../../arduino/reference/exemples/lis2mdl.md#digitalcompass) fait la même calibration et écrit les mêmes messages sur la console, mais il dessine sur l'écran SSD1327 seulement, donc sur les V1a et V1b : sur une V1c, il n'écrit que sur la console. Il y affiche le cap et la direction en texte, sans rose des vents.

## `calibrate_2d.py` {#magneticcalibration}

**Ce qu'on observe** : la console écrit `2D hard-iron calibration example`, `Keep the board flat on a table.` et `Slowly rotate it through full circles.`, puis aussitôt `Checking heading quality before calibration...`. Le programme ne laisse pas de temps pour se préparer : dès le lancement, faire tourner lentement la carte posée à plat sur une table, sur des tours complets, et continuer sans s'arrêter jusqu'au message `Live heading preview after calibration`, une dizaine de secondes plus tard. Entre-temps, la console écrit les indicateurs de qualité avant la calibration (`Before calibration:`), `Starting 2D calibration now...`, `Calibration done.`, les quatre valeurs de calibration (`Calibration values:`), `Checking heading quality after calibration...`, puis les indicateurs après la calibration (`After calibration:`). Si la carte n'a pas assez tourné, la console écrit `An axis was not turned enough: reset the board and try again.` à la place de `Calibration done.`, et `Read error: calibration not changed.` si une lecture a échoué. Ensuite, cinq fois par seconde, elle écrit le cap et la direction, sous la forme `Heading: … deg  Direction: …`.

Pour recommencer la calibration, cliquer sur **Arrêter**, puis relancer le programme.

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/calibrate_2d.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [MagneticCalibration](../../../arduino/reference/exemples/lis2mdl.md#magneticcalibration). Le programme reprend la calibration à plat de [`compass_display.py`](#digitalcompass), en plus court, et mesure sa qualité avant et après. Il se déroule en trois temps, sans pause entre eux :

1. `calibrate_quality(samples_check=120, delay_ms=15)` lit le champ 120 fois, une fois toutes les 15 ms, pendant un peu moins de deux secondes, et lui applique la calibration en cours. Avant la calibration, il n'y en a pas : les valeurs sont en unités brutes.
2. `calibrate_minmax_2d(samples=300, delay_ms=20)` lit le champ 300 fois, une fois toutes les 20 ms, soit 6 secondes plus le temps des lectures, en notant le minimum et le maximum de x et de y. Les décalages `x_off` et `y_off` sont le centre du cercle ; les échelles `x_scale` et `y_scale` sont égales, la moyenne des deux demi-étendues, et ne changent donc pas l'angle. Cette calibration ne touche pas à l'axe z. `unturned_axis(flat=True)` vérifie ensuite que x et y ont assez varié (voir [Le driver en bref](#le-driver-en-bref)).
3. `calibrate_quality(samples_check=120, delay_ms=15)` refait la même mesure, cette fois avec la calibration.

`print_quality()` écrit les indicateurs que renvoie `calibrate_quality()`. Ils n'ont de sens que si la carte tourne à plat pendant la mesure :

- `mean_xy` : la moyenne de x et celle de y, c'est-à-dire le centre des points. Avant la calibration, il est loin de (0, 0), à cause du champ propre de la carte ; après des tours complets, il en est proche si le décalage est bien corrigé.
- `std_xy` : la dispersion de x et celle de y autour de ce centre.
- `mean_z` et `std_z` : la moyenne et la dispersion de z, qui restent en unités brutes, puisque la calibration 2D ne touche pas à cet axe. Carte à plat, z mesure la composante verticale du champ, qui ne change presque pas.
- `r_mean_xy` et `r_std_xy` : dans le plan x, y, la distance moyenne à l'origine (0, 0) et sa dispersion. Après la calibration, l'échelle est le rayon du cercle : si la carte a fait des tours complets, la distance moyenne est proche de 1, et une dispersion faible veut dire que les points forment un cercle bien centré.
- `anisotropy_xy` : le rapport entre la plus grande et la plus petite dispersion de x et de y. Proche de 1, le cercle est rond ; nettement plus grand, il est aplati, ou la carte n'a pas tourné régulièrement. Comme la calibration divise x et y par le même nombre, elle ne change pas ce rapport : un écart entre avant et après vient du mouvement de la carte pendant chaque mesure.

Ensuite, toutes les 200 ms, `heading_flat_only()` calcule le cap avec cette calibration, et `direction_label()` le traduit en direction. Le format `{:7.2f}` écrit le cap sur 7 caractères, avec deux décimales. Le cap n'est pas filtré : il suit tout de suite la carte. Il n'est juste que carte à plat, et compté par rapport au nord magnétique.

La calibration reste dans le driver, en mémoire vive, et se perd à l'arrêt du programme. Les valeurs écrites peuvent être recopiées dans un autre programme et passées à `set_calibrate_step(x_off, y_off, 0, x_scale, y_scale, 1)` après la création du driver, pour la réutiliser sans la refaire. Pour une calibration enregistrée sur la carte, `calibrate(12, save=True)` mesure une calibration en trois dimensions et l'écrit dans la zone de configuration (voir [Enregistrer la calibration](../../explorer/mouvement/boussole.md#enregistrer-la-calibration)) ; `Compass` et `Magnetometer` l'appliquent d'elles-mêmes.

## `magnet_compass.py` {#magnetcompass}

**Ce qu'on observe** : au démarrage, la console demande `Calibrate the magnetometer by moving it in a figure-eight pattern.`. Décrire alors dans l'air des huit avec la carte, en la tournant dans tous les sens, jusqu'au message `Calibration complete.`, qui arrive au bout de 12 secondes de pauses, plus le temps des lectures. Le programme n'annonce pas cette durée. Si un axe n'a pas assez tourné, la console écrit `An axis was not turned enough: reset the board and try again.` à la place de `Calibration complete.`, et `Read error: calibration not changed.` si une lecture a échoué. Poser ensuite la carte à plat, écran vers le haut : environ dix fois par seconde, la console écrit le cap en degrés, avec une décimale, et la direction, sous la forme `Heading: … deg - …`, par exemple `Heading: 92.4 deg - E`.

Pour recommencer la calibration, cliquer sur **Arrêter**, puis relancer le programme.

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/magnet_compass.py

```

**Comment ça marche** : c'est la boussole la plus courte de la page, sans écran, l'équivalent du croquis Arduino [MagnetCompass](../../../arduino/reference/exemples/lis2mdl.md#magnetcompass). `calibrate_minmax_3d()`, sans paramètres, lit le champ 600 fois, une fois toutes les 20 ms. Le capteur reste à 10 mesures par seconde : chaque mesure est lue plusieurs fois, ce qui ne gêne pas la calibration (voir [Le driver en bref](#le-driver-en-bref)). Quand la carte tourne dans tous les sens, le point (x, y, z) parcourt une sphère, dont le rayon est l'intensité du champ terrestre, et le champ propre de la carte, l'effet fer dur, déplace le centre de cette sphère. La calibration note le minimum et le maximum de chaque axe :

- le **décalage** d'un axe (`x_off`, `y_off`, `z_off`) est le milieu entre son minimum et son maximum : c'est le centre de la sphère, retiré ensuite de chaque mesure ;
- l'**échelle** d'un axe (`x_scale`, `y_scale`, `z_scale`) est la moitié de son étendue, et les mesures calibrées sont divisées par elle. Ici, chaque axe garde sa propre échelle : si un axe réagit plus fort que les autres, la sphère est étirée le long de cet axe, et cette division la ramène à une sphère de rayon 1.

Ces échelles corrigent une partie de l'effet **fer doux** (_soft iron_) : des pièces de la carte qui ne sont pas aimantées, mais qui dévient le champ terrestre et changent la sphère en ellipsoïde. La correction ne vaut que pour un ellipsoïde allongé le long des axes x, y et z : le driver n'a pas de correction pour un ellipsoïde penché, qui demanderait un calcul plus complet. Si la carte n'a pas été tournée dans tous les sens, un axe n'atteint pas son vrai minimum ou maximum, et son décalage et son échelle sont faux. Le mouvement en huit fait passer la carte par beaucoup d'orientations différentes, pour que chaque axe atteigne son minimum et son maximum. `unturned_axis()` vérifie ensuite les trois axes (voir [Le driver en bref](#le-driver-en-bref)). Si une lecture échoue, la calibration n'est pas faite : le cap est alors calculé sans elle, et il est faux.

Dans la boucle, toutes les 100 ms, `heading_flat_only()` calcule le cap à partir de x et de y, avec leur décalage et chacun sa propre échelle, et `direction_label()` le traduit en direction. Le programme ne règle pas de filtre : le cap affiché suit tout de suite la carte, mais tremble un peu plus que celui de [`compass_display.py`](#digitalcompass). Il n'est juste que carte à plat ; [`tilt_compensated_heading.py`](#tiltcompensatedheading) corrige l'inclinaison.

## `tilt_compensated_heading.py` {#tiltcompensatedheading}

**Ce qu'on observe** : la console écrit `Tilt-compensated heading example`, `This example uses LIS2MDL + ISM330DL.` et `Rotate the board in all directions for 3D magnetometer calibration.`. Tourner alors la carte lentement dans tous les sens, comme pour [`magnet_compass.py`](#magnetcompass), jusqu'au message `Calibration done.`, qui arrive au bout de 8 secondes de pauses, plus le temps des lectures. Si un axe n'a pas assez tourné, la console écrit `An axis was not turned enough: reset the board and try again.` à la place, et `Read error: calibration not changed.` si une lecture a échoué. Ensuite, la console écrit `Press Ctrl+C to stop.`, puis, environ cinq fois par seconde, le cap (`Heading=`), la direction (`Dir=`), puis le **tangage** (`Pitch=`) et le **roulis** (`Roll=`) de la carte, en degrés avec deux décimales. Carte à plat, le tangage et le roulis restent proches de 0. En penchant la carte, le cap reste à peu près le même, alors que celui de [`magnet_compass.py`](#magnetcompass) s'en écarte.

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/tilt_compensated_heading.py

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [TiltCompensatedHeading](../../../arduino/reference/exemples/lis2mdl.md#tiltcompensatedheading). Le programme crée deux drivers sur le bus I²C interne, celui du LIS2MDL et celui de l'accéléromètre ISM330DL (voir [Avec le pilote ISM330DL](../../explorer/mouvement/index.md#avec-le-pilote-ism330dl)). `calibrate_minmax_3d(samples=400, delay_ms=20)` lit le champ 400 fois, une fois toutes les 20 ms, avec le capteur à 10 mesures par seconde. La calibration doit couvrir les trois axes : sur une carte penchée, l'axe z participe au cap. Une calibration à plat, comme celle de [`calibrate_2d.py`](#magneticcalibration), laisserait z sans calibration, et le cap compensé n'aurait pas de sens. `unturned_axis()` vérifie ensuite les trois axes (voir [Le driver en bref](#le-driver-en-bref)). `set_heading_filter(0.2)` lisse ensuite le cap, comme dans [`compass_display.py`](#digitalcompass).

Dans la boucle, toutes les 200 ms, le programme lit l'accélération en g avec `acceleration_g()`. Carte immobile, l'accéléromètre mesure 1 g dirigé vers le haut : il donne la direction de la verticale, quelle que soit l'inclinaison de la carte. `heading_with_tilt_compensation()` attend une fonction qui renvoie l'accélération : `lambda a=accel: a` renvoie celle qui vient d'être lue, si bien que le cap, le tangage et le roulis viennent de la même mesure. Le driver lit le champ, lui applique la calibration, puis le projette sur le plan horizontal, perpendiculaire à cette verticale : la direction de l'est est perpendiculaire au champ et à la verticale, celle du nord perpendiculaire à l'est et à la verticale, et le cap est l'angle, dans ce plan, entre ce nord et la projection du haut de l'écran. Il suit la même convention que `heading_flat_only()`, et lui est égal carte à plat. Le driver tient compte de l'orientation des axes des deux capteurs, qui ne sont pas les mêmes sur la carte ; d'après un commentaire du driver, le sens de l'axe z du LIS2MDL a été mesuré sur une V1c. Le commentaire annonce un cap valable jusqu'à environ 60° d'inclinaison.

Le tangage et le roulis ne servent qu'à l'affichage : `pitch_roll_from_accel()` les calcule à partir de la même accélération, avec les axes de l'ISM330DL décrits en commentaire (x vers le bas de l'écran, y vers la gauche, z vers le dos de la carte). Le tangage est positif quand le haut de l'écran (le bord du connecteur USB) monte, le roulis quand le bord droit de l'écran monte. Le programme n'intercepte aucune erreur de lecture : une lecture qui échoue après la calibration l'arrête sur une exception.

Quand la carte bouge, l'accéléromètre mesure aussi l'accélération du mouvement, qui fausse la verticale : lire le cap carte immobile, ou déplacée lentement. La page [Boussole](../../explorer/mouvement/boussole.md#carte-tenue-inclinée) donne la même correction avec la classe `Compass`.
