---
title: Un programme, toutes les cartes, tous les langages
sidebar_label: Un programme, tous les langages
sidebar_position: 1.5
description: Le même programme STeaMi tourne sur toutes les cartes et s'écrit presque pareil en MicroPython, en Arduino et en blocs, grâce aux classes par fonction de la bibliothèque.
---

import ParcoursLangages from '@site/src/components/ParcoursLangages';

export const codeJaugeMicroPython = `while True:
    h = humidite.read()
    screen.clear()
    screen.gauge(h, min_val=0, max_val=100, color=BLUE)
    screen.title('Humidité')
    screen.value(round(h, 1), unit='%')
    screen.show()`;

export const codeJaugeArduino = `void loop() {
  float h = humidite.read();
  ecran.clear();
  ecran.gauge(h, 0, 100, STEAMI_BLUE);
  ecran.title("Humidité");
  ecran.value(h, "%");
  ecran.show();
}`;

export const parcoursJauge = [
{
titre: 'En blocs',
niveau: 'MakeCode · Vittascience',
texte: "Le programme en blocs, à essayer sur la carte ou à ouvrir dans MakeCode ou Vittascience.",
lien: '/docs/software/blocs/explorer/ecran/widgets/jauge',
apercus: [
{
id: 'makecode',
label: 'MakeCode',
// cspell:disable-next-line
image: '/blocs/makecode/ecran__jauge.svg',
largeur: 756,
hauteur: 283,
alt: "Programme en blocs MakeCode : toujours effacer l'écran, dessiner une jauge de l'humidité de 0 à 100, afficher le titre Humidité et la valeur arrondie en %, attendre 1 seconde",
},
{
id: 'vittascience',
label: 'Vittascience',
// cspell:disable-next-line
image: '/blocs/ecran__jauge.svg',
largeur: 684,
hauteur: 522,
alt: "Programme en blocs Vittascience : répéter indéfiniment effacer l'écran, dessiner le titre Humidité, dessiner une jauge de l'humidité arrondie de 0 à 100, actualiser l'écran, attendre 1 seconde",
},
],
},
{
titre: 'En MicroPython',
niveau: 'Python',
texte: 'Le programme complet, expliqué, avec le bouton Essayer sur la carte.',
lien: '/docs/software/micropython/explorer/ecran/widgets/jauge',
code: codeJaugeMicroPython,
langage: 'python',
},
{
titre: 'En Arduino',
niveau: 'C++',
texte: 'Le croquis complet, expliqué, avec le bouton Essayer sur la carte.',
lien: '/docs/software/arduino/explorer/ecran/widgets/jauge',
code: codeJaugeArduino,
langage: 'cpp',
},
];

# Un programme, toutes les cartes, tous les langages

Un programme STeaMi demande une fonction, par exemple l'humidité, à une classe de la bibliothèque, et la classe choisit le composant qui la sert sur la carte : le WSEN-HIDS sur une V1b, le BME280 sur une V1c. Le même programme tourne donc sur toutes les cartes, et il s'écrit presque de la même façon en MicroPython, en Arduino et en blocs.

Cette page le montre sur un exemple : l'humidité, affichée sur une jauge en anneau de 0 à 100 %.

## Le même programme, ligne à ligne

Les quatre étapes du programme, dans l'ordre : créer l'objet, lire l'humidité, dessiner la jauge, envoyer l'image à l'écran. En blocs, l'objet n'a pas besoin d'être créé.

<div className="tableau-code-sur-une-ligne">

| MicroPython        | Arduino            | Blocs                                          |
| ------------------ | ------------------ | ---------------------------------------------- |
| `Humidity()`       | `SteamiHumidity`   | aucun bloc                                     |
| `read()`           | `read()`           | <Bloc type="sensors_steami_getHumidityData" /> |
| `gauge(h, 0, 100)` | `gauge(h, 0, 100)` | <Bloc type="display_steami_showGauge" />       |
| `show()`           | `show()`           | <Bloc type="display_steami_refreshScreen" />   |

</div>

D'un langage à l'autre, les classes gardent le même nom, précédé de `Steami` en Arduino, et leurs fonctions le même nom et le même rôle. Les programmes complets, plus bas, démarrent aussi l'écran et le capteur avec `begin()`, et ajoutent un titre, la valeur au centre et une pause entre deux mesures.

## Toutes les cartes

Le même programme, sur l'écran en niveaux de gris d'une V1b et sur l'écran couleur d'une V1c :

<div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem 0 1.25rem' }}>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/micropython/jumelles/ecran-jauge-v1b.webp'} alt="Écran rond de 128 pixels d'une V1b : le titre Humidité, sans accent sur cet écran, une jauge en arc gris clair remplie sur le premier tiers, de 0 à 100, et 31.2 % au centre" loading="lazy" style={{ width: '220px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1b</strong><br />128 pixels, niveaux de gris</figcaption>
  </figure>
  <figure style={{ textAlign: 'center', margin: 0 }}>
    <img src={'/img/software/micropython/jumelles/ecran-jauge-v1c.webp'} alt="Écran rond de 240 pixels d'une V1c : Humidité en titre, une jauge en arc remplie en bleu sur le premier quart, de 0 à 100, et 21.7 % au centre" loading="lazy" style={{ width: '220px', height: 'auto' }} />
    <figcaption style={{ fontSize: '0.85rem' }}><strong>V1c</strong><br />240 pixels, couleur</figcaption>
  </figure>
</div>

La mise en page est la même sur les deux écrans : `Screen` (`SteamiScreen` en Arduino) place chaque élément d'après la taille de l'écran.

## Quand une fonction manque

La V1c n'a pas de capteur de lumière. Sur cette carte, `Light` (`SteamiLight` en Arduino) le signale dans la console par un message codé, `E20`, et son `begin()` renvoie faux ; la lecture vaut alors `0`, et le programme continue. Il teste le résultat de `begin()` pour adapter son affichage : voir [Lumière, couleur et gestes](../micropython/explorer/lumiere/index.md).

## Essayer dans chaque langage

Le programme complet, son explication et le bouton **Essayer sur la carte** se trouvent sur la page Jauge de chaque langage :

<ParcoursLangages parcours={parcoursJauge} />

## Les fonctions

Chaque fonction de la carte suit ce principe. Le tableau donne le nom de la classe en MicroPython ; en Arduino, la classe porte le même nom précédé de `Steami` : `Temperature` devient `SteamiTemperature`. Le nom de la fonction mène à sa page en MicroPython, qui renvoie à ses jumelles en Arduino et en blocs.

| Fonction                                                                | Classe                       | Bloc                                                                               |
| ----------------------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------- |
| [Température, humidité](../micropython/explorer/environnement/index.md) | `Temperature`, `Humidity`    | <Bloc type="sensors_steami_getHumidityData" />                                     |
| [Pression](../micropython/explorer/environnement/index.md)              | `Pressure`                   | <Bloc type="sensors_steami_getPressureData" />                                     |
| [Mouvement](../micropython/explorer/mouvement/index.md)                 | `Accelerometer`, `Gyroscope` | <Bloc type="sensors_steami_ism330dl_readData" />                                   |
| [Boussole](../micropython/explorer/mouvement/boussole/index.md)         | `Compass`, `Magnetometer`    | <Bloc type="sensors_steami_getHeading" />                                          |
| [Distance](../micropython/explorer/distance/index.md)                   | `Distance`, `Proximity`      | <Bloc type="sensors_steami_vl53l1x_read" />                                        |
| [Lumière, couleur, gestes](../micropython/explorer/lumiere/index.md)    | `Light`, `Color`, `Gesture`  | <Bloc type="sensors_steami_apds9960_readData" />                                   |
| [Batterie](../micropython/explorer/batterie/index.md)                   | `Battery`                    | <Bloc type="sensors_steami_bq27441_readData" />                                    |
| [Microphone](../micropython/explorer/son/microphone/index.md)           | `Microphone`                 | <Bloc type="sensors_steami_getSoundLevel" />                                       |
| [Écran](../micropython/explorer/ecran/index.md)                         | `Screen`                     | <Bloc type="display_steami_showTitle" /> <Bloc type="display_steami_showGauge" />… |
| [Boutons](../micropython/explorer/led-boutons/boutons/index.md)         | `Buttons`                    | <Bloc type="io_steami_getButtonState" />                                           |
| [LED](../micropython/explorer/led-boutons/leds.md)                      | `Led`                        | <Bloc type="display_steami_controlLed" />                                          |
| [Pads](../micropython/explorer/led-boutons/pads.md)                     | `Pad`                        | <Bloc type="io_steami_readPad" />                                                  |
| [Radio](../micropython/explorer/radio/index.md)                         | `Radio`                      | catégorie **Radio**                                                                |
| [Fichier du disque USB](../micropython/explorer/fichiers/index.md)      | `UsbFile`                    | <Bloc type="communication_steami_usbWrite" />                                      |

## Voir aussi

- [Reconnaître la carte](../micropython/explorer/avance/carte/index.md) en MicroPython et [en Arduino](../arduino/explorer/avance/carte/index.md) : comment la bibliothèque reconnaît la carte et choisit les composants.
- Capteurs [en MicroPython](../micropython/reference/capteurs.md), [en Arduino](../arduino/reference/capteurs.md) et [en blocs](../blocs/reference/capteurs.md).
- Écran [en MicroPython](../micropython/explorer/ecran/index.md), [en Arduino](../arduino/explorer/ecran/index.md) et [en blocs](../blocs/explorer/ecran/index.md).
