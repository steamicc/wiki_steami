---
title: Sujets avancés
sidebar_position: 5.7
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import TOCInline from '@theme/TOCInline';
import outils from '@site/outils-arduino.json';

<!-- cspell:ignore newlib mallinfo malloc rodata lightsleep deepsleep delai asyncio -->

# Sujets avancés

Cette page rassemble ce qui sert quand un croquis grossit : la mémoire vive (RAM) et la mémoire libre, les timers et les interruptions, la durée d'un calcul, la mise en veille, l'horloge, le chien de garde et plusieurs tâches menées en même temps. Elle reprend, sujet par sujet, la page [Sujets avancés](../micropython/avance) de MicroPython.

Tout ce qui est décrit ici vient du code du cœur STM32duino {outils.stm32duino} (paquet **STM32 MCU based boards**, variante STeaMi), celui qu'installent l'Arduino IDE et PlatformIO pour la carte (voir [Programmer avec PlatformIO](./outils/platformio)). Les croquis n'utilisent que ce cœur et, pour l'écran, la température et les boutons, la bibliothèque STeaMi : ils tournent sur la V1a, la V1b et la V1c. Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs#avant-de-commencer) sur la page Capteurs.

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Chaque programme affiche ses messages dans le moniteur série, à 115200 bauds.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Mémoire

### Ce que contient la RAM

Le STM32WB55RG a 256 Ko de SRAM, en trois blocs : SRAM1 (192 Ko), SRAM2a et SRAM2b (32 Ko chacun). Le cœur radio (Cortex-M0+) se sert de SRAM2 : le croquis n'y a que 10 Ko au début de SRAM2a (zone `RAM_SHARED`), pour les échanges avec lui. Tout le reste du croquis vit dans SRAM1, de l'adresse `0x20000004` à l'adresse `0x20030000`, découpée ainsi par le <a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/variants/STM32WBxx/WB55R(C-E-G)V/ldscript.ld`}>script d'édition de liens</a> de la variante :

| Zone de SRAM1                              | Contenu                                                                                  |
| ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Variables globales, au début de la RAM     | Variables globales et `static` du croquis, des bibliothèques et du cœur                  |
| Tas, qui monte depuis la fin des variables | Blocs réservés pendant l'exécution : `malloc()`, `new`, les `String`, l'image de l'écran |
| Pile, qui descend depuis la fin de la RAM  | Variables locales et appels de fonctions, à partir de `_estack = 0x20030000`             |

À la fin de la compilation, l'Arduino IDE affiche la mémoire dynamique prise par les variables globales, et PlatformIO la ligne `RAM:`, sur un maximum de 196 608 octets (192 Ko). Compilés avec PlatformIO, les croquis de cette page en prennent environ 1,4 Ko sans la bibliothèque STeaMi, et environ 5,7 Ko avec l'écran. Le reste est partagé entre le tas et la pile, qui grandissent l'un vers l'autre.

Le script d'édition de liens demande au moins 512 octets de tas (`_Min_Heap_Size`) et 1 Ko de pile (`_Min_Stack_Size`) : ce n'est qu'une vérification au moment de la compilation, pas une limite. Pendant l'exécution, la fonction `_sbrk()` du cœur, qui agrandit le tas pour `malloc()`, fait deux vérifications : il refuse de dépasser la position actuelle de la pile, et de monter dans le dernier Ko de la RAM, sous `_estack`, gardé pour la pile par `_Min_Stack_Size` (<a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/libraries/SrcWrapper/src/syscalls.c`}>syscalls.c</a>). La pile, elle, n'est pas surveillée : une pile qui descend trop bas (grand tableau local, appels qui s'imbriquent sans fin) écrase le tas, sans message, et le croquis se comporte alors de façon imprévisible.

Il n'y a pas de ramasse-miettes : `free()` et `delete` rendent un bloc tout de suite. Les variables globales et locales elles-mêmes ne sont pas dans le tas : seuls les blocs réservés pendant l'exécution y vont.

### Mesurer la mémoire libre

Le cœur n'a pas de fonction qui donne la mémoire libre, comme `gc.mem_free()` en MicroPython. Ce croquis la calcule avec deux fonctions de la bibliothèque C du compilateur (newlib) et une de CMSIS :

- `mallinfo()` décrit le tas : `arena` est sa taille actuelle, `uordblks` les octets occupés, `fordblks` les octets des blocs libérés qui restent dans le tas ;
- `sbrk(0)` donne l'adresse du haut du tas, et `__get_MSP()` la position actuelle de la pile. Le tas peut encore grandir jusqu'à la plus basse de deux limites, celles que vérifie `_sbrk()` : la pile, et le début du dernier Ko de la RAM (`_estack` moins `_Min_Stack_Size`, deux symboles du script d'édition de liens).

La mémoire libre est la somme des deux. Le croquis la mesure avant et après le `begin()` de l'écran, qui réserve son image :

```cpp sample=avance/memoire-libre
#include <malloc.h>  // mallinfo()
#include <unistd.h>  // sbrk()

#include <SteamiScreen.h>

SteamiScreen ecran;

// Symboles du script d'édition de liens, comme dans _sbrk() du cœur.
extern "C" char _estack;          // fin de la RAM
extern "C" char _Min_Stack_Size;  // 1 Ko gardé pour la pile : son adresse est sa valeur

// Mémoire libre : les blocs libérés dans le tas, plus la place où le tas peut
// encore grandir. _sbrk() ne le fait monter ni au-delà de la pile, ni dans le
// dernier Ko de la RAM : la plus basse de ces deux limites compte.
uint32_t memoireLibre() {
  struct mallinfo infos = mallinfo();
  char* hautDuTas = (char*)sbrk(0);
  char* limite = (char*)__get_MSP();
  char* finDuTas = &_estack - (uint32_t)&_Min_Stack_Size;
  if (finDuTas < limite) {
    limite = finDuTas;
  }
  return infos.fordblks + (limite - hautDuTas);
}

void setup() {
  Serial.begin(115200);
  uint32_t auDepart = memoireLibre();
  Serial.print("Libre au départ : ");
  Serial.print(auDepart);
  Serial.println(" octets");

  ecran.begin();  // réserve l'image de l'écran dans le tas
  uint32_t apresEcran = memoireLibre();
  Serial.print("Libre après ecran.begin() : ");
  Serial.print(apresEcran);
  Serial.println(" octets");
  Serial.print("Pris par l'écran : ");
  Serial.print(auDepart - apresEcran);
  Serial.println(" octets");

  struct mallinfo infos = mallinfo();
  Serial.print("Tas : ");
  Serial.print(infos.arena);
  Serial.print(" octets, dont ");
  Serial.print(infos.uordblks);
  Serial.println(" occupés");
}

void loop() {
}
```

L'écran prend au moins la taille de son image, 115 200 octets sur une V1c et 8 192 sur une V1a ou une V1b (voir [Économiser la mémoire](#économiser-la-mémoire)), plus ce que la bibliothèque réserve en démarrant la carte. Sur une V1c, le croquis a affiché 189 888 octets libres au départ, 74 356 après le `begin()` de l'écran, soit 115 532 octets pris par l'écran : son image et 332 octets de plus. Le tas faisait alors 115 632 octets, dont 115 532 occupés.

Ce chiffre est un plafond. La pile descend plus bas pendant les appels de fonctions, ce qui réduit d'autant la place du tas. Et un bloc d'un seul tenant ne trouve pas toujours sa place : un tas morcelé par des blocs libérés au milieu peut refuser un gros `malloc()` alors que la mémoire libre annoncée est plus grande. `mallinfo()` ne donne pas la taille du plus grand bloc libre, contrairement à `micropython.mem_info()`. Un `malloc()` qui échoue renvoie `NULL`, sans autre message : le vérifier avant d'utiliser le bloc.

### Le code gelé dans le firmware

Il n'y a rien à geler en Arduino : pas d'interpréteur ni de bytecode. Le compilateur traduit tout le croquis, avec les bibliothèques et le cœur, en code machine, et le téléversement l'écrit dans la mémoire flash. Le programme a droit à 512 Ko de flash (`maximum_size` du fichier [`boards/steami.json`](https://github.com/steamicc/arduino-steami-lib/blob/main/boards/steami.json) de la bibliothèque STeaMi) ; la fin de la compilation affiche la place prise.

Le code et les constantes restent dans la flash : le script d'édition de liens y range la section `.rodata`, qui contient les chaînes écrites entre guillemets et les tableaux de nombres déclarés `const`. Ils sont lus directement dans la flash, sans copie en RAM : la macro `F("…")` des cartes Arduino à microcontrôleur AVR est acceptée, mais ne change rien ici.

### Économiser la mémoire

- **Démarrer l'écran en premier.** L'image de l'écran est le plus gros bloc d'un croquis courant, et il lui faut un bloc d'un seul tenant. Appeler le `begin()` de l'écran au tout début de `setup()`, avant que le tas ne se morcelle. Si l'image ne trouve pas sa place, le message `E31` s'affiche dans le moniteur série et les dessins ne font rien (voir [Si l'écran ne démarre pas](./ecran#si-lécran-ne-démarre-pas)).
- **Éviter les `String` dans une boucle.** Chaque concaténation réserve un nouveau bloc dans le tas et en libère un autre : à la longue, le tas se morcelle. Préférer un tableau `char` réservé une fois et `snprintf()`, ou plusieurs `Serial.print()` à la suite.
- **Réserver une fois.** Un tampon créé au démarrage, en variable globale, sert tout le programme ; un `malloc()` ou un `new` dans `loop()` morcelle le tas.
- **Les gros tableaux en variables globales.** Un tableau local va sur la pile, qui n'est pas surveillée ; un tableau global est compté à la compilation, qui échoue s'il ne tient pas dans la RAM.
- **`const` pour les tables de valeurs.** Une table déclarée `const` reste dans la flash et ne prend pas de RAM.

La taille de l'image de l'écran dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Écran SSD1327 de 128 × 128 pixels, 16 niveaux de gris : l'image fait **8 192 octets** (deux pixels par octet).

</Release>
<Release releases="v1c">

Écran GC9A01 de 240 × 240 pixels, en couleurs RGB565 (deux octets par pixel) : l'image fait **115 200 octets**, plus de la moitié de SRAM1.

</Release>
</ReleaseTabs>

## Timers et interruptions

Un timer appelle une fonction à intervalle régulier ; une interruption de broche l'appelle quand le niveau d'une broche change. En Arduino, cette fonction, le **callback**, s'exécute toujours dans l'interruption, comme un callback `hard=True` en MicroPython : elle suit des règles particulières (voir [Les règles des callbacks](#les-règles-des-callbacks)).

### `HardwareTimer` : timer matériel

En MicroPython, `machine.Timer` est un timer logiciel. Le cœur STM32duino donne directement accès aux timers matériels du microcontrôleur, avec la classe `HardwareTimer` (<a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/libraries/SrcWrapper/inc/HardwareTimer.h`}>HardwareTimer.h</a>) :

- `timer.setup(TIM2)` choisit le timer ;
- `setOverflow(4, HERTZ_FORMAT)` règle le nombre d'appels par seconde, `setOverflow(250000, MICROSEC_FORMAT)` la période en microsecondes ;
- `attachInterrupt(f)` donne le callback, appelé à chaque fin de période ;
- `resume()` lance le timer, `pause()` l'arrête.

Le choix du timer compte : un timer déjà utilisé reçoit de nouveaux réglages, et la fonction qui s'en servait ne marche plus. Sur la carte, `tone()` utilise TIM17 et la bibliothèque `Servo` TIM16, et `analogWrite()` le timer relié à la broche : TIM1 ou TIM2 pour les broches du connecteur, TIM16 pour P10. TIM2 ne sert qu'au PWM de P1, P3 et P8 : ce croquis le prend.

```cpp sample=avance/timer
// TIM2 : tone() utilise TIM17 et Servo TIM16 ; TIM2 ne sert par ailleurs
// qu'au PWM de P1, P3 et P8, que ce croquis n'utilise pas.
HardwareTimer timer;

volatile uint32_t appels = 0;  // volatile : modifiées dans l'interruption,
volatile bool tic = false;     // lues dans loop()
unsigned long debut;
bool fini = false;

// Le callback s'exécute dans l'interruption : il ne fait que lever un drapeau.
void auTic() {
  appels++;
  tic = true;
}

void setup() {
  Serial.begin(115200);
  timer.setup(TIM2);
  timer.setOverflow(4, HERTZ_FORMAT);  // 4 fois par seconde : toutes les 250 ms
  timer.attachInterrupt(auTic);
  debut = millis();
  timer.resume();
}

void loop() {
  if (fini) {
    return;
  }
  if (tic) {
    tic = false;
    Serial.print("Tic à ");
    Serial.print(millis() - debut);
    Serial.println(" ms");
  }
  if (millis() - debut >= 3000) {
    timer.pause();  // arrête le timer : plus d'appels
    fini = true;
    Serial.print("Appels du callback : ");
    Serial.println(appels);
  }
}
```

Le croquis écrit une ligne à chaque appel, toutes les 250 ms, puis le nombre d'appels. Sur une V1c, il a écrit 11 lignes, de `Tic à 250 ms` à `Tic à 2750 ms`, puis `Appels du callback : 11` : le douzième appel tomberait à 3 000 ms, au moment où le croquis arrête le timer. Le callback ne fait que compter et lever le drapeau `tic` ; `loop()` voit le drapeau et écrit la ligne. Le timer tourne de lui-même, quoi que fasse `loop()`, jusqu'à `pause()`.

`millis()`, `micros()` et `delay()` ne prennent aucun de ces timers : ils comptent avec l'interruption système de 1 ms (SysTick), propre au processeur.

### `attachInterrupt` : interruption sur une broche

`attachInterrupt(digitalPinToInterrupt(P0), f, FALLING)` appelle `f()` à chaque front descendant de la broche (passage à 0) ; `RISING` donne les fronts montants, `CHANGE` les deux. `detachInterrupt(digitalPinToInterrupt(P0))` retire l'interruption. La broche garde le réglage de `pinMode()`, résistance de tirage comprise. Câblage : un fil à pince crocodile sur P0, à toucher au pad GND.

```cpp sample=avance/interruption
// Câblage : un fil à pince crocodile sur P0, à toucher au pad GND.
volatile uint32_t fronts = 0;  // volatile : modifié dans l'interruption

// Appelée à chaque front descendant de P0, dans l'interruption.
void front() {
  fronts++;
}

void setup() {
  Serial.begin(115200);
  pinMode(P0, INPUT_PULLUP);  // P0 lit HIGH en l'air, LOW reliée à GND
  attachInterrupt(digitalPinToInterrupt(P0), front, FALLING);
  Serial.println("Relier P0 à GND, plusieurs fois, pendant 10 secondes");
  uint32_t affiches = 0;
  unsigned long debut = millis();
  while (millis() - debut < 10000) {
    uint32_t n = fronts;
    if (n != affiches) {
      affiches = n;
      Serial.print("Fronts : ");
      Serial.println(n);
    }
    delay(50);
  }
  detachInterrupt(digitalPinToInterrupt(P0));  // retire l'interruption
  Serial.print("Fronts descendants : ");
  Serial.println(fronts);
}

void loop() {
}
```

Sans fil, le croquis écrit au bout de 10 secondes `Fronts descendants : 0` (essai sur une V1c) ; le comptage des contacts avec le fil est à confirmer.

Un seul contact du fil compte souvent plusieurs fois : le contact rebondit pendant quelques millisecondes, et chaque rebond est un front. Pour compter des contacts, ignorer dans le callback les fronts qui suivent le précédent de moins de 20 ms environ (`millis()` se lit dans un callback).

Les interruptions de broche passent par les lignes EXTI du microcontrôleur : une ligne par **numéro** de broche, partagée entre les ports. Deux broches de même numéro ne peuvent pas avoir chacune une interruption : avec le cœur STM32duino, le second `attachInterrupt()` remplace le premier, sans message. Sur la carte, cela concerne :

| Ligne | Broches                                                                           |
| ----- | --------------------------------------------------------------------------------- |
| 0     | `MENU_BUTTON` (PA0) et `INT_EXPANDER` (PB0, interruption de l'extenseur du D-PAD) |
| 2     | P3 (PA2) et P9 (PC2)                                                              |
| 4     | P0 (PC4), P4 (PA4) et P16 (PE4)                                                   |
| 5     | P1 (PA5) et P2 (PC5)                                                              |
| 6     | P10 (PA6) et P12 (PC6)                                                            |
| 7     | `A_BUTTON` (PA7), qui est aussi la broche P5 du connecteur                        |
| 8     | `B_BUTTON` (PA8), qui est aussi la broche P11 du connecteur                       |
| 13    | P13 (PB13) et `INT_ACC` (PC13, interruption de l'accéléromètre)                   |
| 15    | P8 (PA15) et P15 (PB15)                                                           |

`SteamiButtons` met déjà ses propres interruptions sur A, B et MENU, sur les deux fronts (voir [Les appuis brefs entre deux appels](./io#les-appuis-brefs-entre-deux-appels)) : dans un croquis qui l'utilise, ne pas appeler `attachInterrupt()` sur ces boutons, ni sur P5 et P11, car le nouvel appel remplacerait leur interruption et `SteamiButtons` ne verrait plus les appuis.

### Les règles des callbacks

En Arduino, tout callback, de timer ou de broche, s'exécute dans l'interruption, sans délai : il n'y a ni file d'attente ni `micropython.schedule()`. `loop()` est arrêtée pendant ce temps. D'où ces règles :

- **rester court** : compter, lever un drapeau, noter l'heure avec `millis()`, et laisser le reste à `loop()`, qui lit le drapeau, comme dans le croquis du timer ;
- **déclarer `volatile`** toute variable partagée entre le callback et `loop()`. Sans `volatile`, le compilateur peut garder la valeur dans un registre du processeur, et `loop()` ne voit jamais le changement ;
- **pas de `Serial.print()`, de `delay()`, de `String`, de `new`, ni d'échange sur le bus I²C** (capteurs, écran) dans un callback : ces fonctions peuvent attendre une autre interruption, bloquée tant que le callback n'est pas fini, ou être déjà en cours dans `loop()` au moment où le callback l'interrompt.

Une variable partagée peut changer entre deux lectures. Pour lire plusieurs valeurs ensemble sans être interrompu, encadrer la lecture par `noInterrupts()` et `interrupts()`, le plus brièvement possible :

```cpp
noInterrupts();               // plus aucun callback ne s'exécute
uint32_t n = fronts;          // deux valeurs lues ensemble
uint32_t t = dernierFront;
interrupts();                 // les callbacks reprennent
```

Les interruptions n'ont pas toutes la même priorité : celles des broches passent avant celles des timers, et peuvent interrompre un callback de timer.

## Aller plus vite : `native` et `viper`

Sans objet en Arduino : le compilateur traduit déjà tout le croquis en code machine ARM (Thumb-2) avant le téléversement, et il n'y a pas d'interpréteur à contourner. Ce qui compte, c'est ce que fait la boucle et le type de ses variables : le processeur calcule directement sur des entiers de 32 bits (`int`, `uint32_t`), alors qu'un entier de 64 bits (`uint64_t`) demande plusieurs instructions.

Pour savoir combien de temps prend un calcul, lire `micros()` avant et après :

```cpp sample=avance/duree-boucle
// volatile : le compilateur ne connaît pas taille à l'avance et ne peut pas
// calculer la somme à la compilation.
volatile uint32_t taille = 10000;

uint32_t somme32(uint32_t n) {
  uint32_t total = 0;
  for (uint32_t i = 0; i < n; i++) {
    total += i;
  }
  return total;
}

uint64_t somme64(uint32_t n) {
  uint64_t total = 0;
  for (uint32_t i = 0; i < n; i++) {
    total += i;
  }
  return total;
}

void setup() {
  Serial.begin(115200);
  Serial.print("Horloge du processeur : ");
  Serial.print(SystemCoreClock / 1000000);
  Serial.println(" MHz");

  unsigned long debut = micros();
  uint32_t resultat32 = somme32(taille);
  unsigned long duree = micros() - debut;
  Serial.print("32 bits : ");
  Serial.print(resultat32);
  Serial.print(" en ");
  Serial.print(duree);
  Serial.println(" µs");

  debut = micros();
  uint64_t resultat64 = somme64(taille);
  duree = micros() - debut;
  Serial.print("64 bits : ");
  Serial.print(resultat64);
  Serial.print(" en ");
  Serial.print(duree);
  Serial.println(" µs");

  // Un uint32_t s'arrête à 4 294 967 295 : au-delà, le calcul déborde.
  Serial.print("somme32(100000) : ");
  Serial.println(somme32(100000));
  Serial.print("somme64(100000) : ");
  Serial.println(somme64(100000));
}

void loop() {
}
```

Le croquis affiche la fréquence du processeur (`SystemCoreClock`), puis la somme des entiers de 0 à 9 999, 49 995 000, calculée sur 32 et sur 64 bits, avec la durée de chaque calcul en microsecondes. Les durées dépendent de la fréquence du processeur, leur rapport non : sur une V1c, la boucle sur 64 bits a pris environ un quart de temps de plus que la boucle sur 32 bits. Pour `n = 100000`, la somme, 4 999 950 000, dépasse le plus grand `uint32_t` : `somme32()` renvoie 704 982 704, sans erreur, alors que `somme64()` donne le bon résultat. Le mot-clé `volatile` sur `taille` force le croquis à lire `taille` au moment du calcul : sans lui, le compilateur, qui connaît la valeur, pourrait faire le calcul pendant la compilation, et la mesure ne vaudrait plus rien.

`micros()` compte les microsecondes depuis le démarrage, sur un `unsigned long` de 32 bits : il repasse à 0 après environ 71 minutes. La différence `micros() - debut` reste juste par-dessus ce passage, tant que la durée mesurée est plus courte.

## Économie d'énergie

Le cœur STM32duino n'offre qu'un niveau d'attente :

| Moyen                          | Ce qui s'arrête                                  | Ce qui réveille                                              | Après le réveil       |
| ------------------------------ | ------------------------------------------------ | ------------------------------------------------------------ | --------------------- |
| `__WFI()`                      | Le processeur, jusqu'à la prochaine interruption | N'importe quelle interruption, dont celle de 1 ms du système | Le programme continue |
| Veille légère, veille profonde | Pas de fonction dans le cœur                     | —                                                            | —                     |

`__WFI()` (_Wait For Interrupt_) est une instruction du processeur, que le cœur rend disponible par CMSIS : c'est l'équivalent de `machine.idle()`. Le processeur s'arrête, puis repart à la prochaine interruption, au plus tard celle de 1 ms qui fait avancer `millis()`. `delay()`, lui, n'arrête pas le processeur : il relit l'horloge en boucle jusqu'à la fin du délai.

```cpp sample=avance/attente
void setup() {
  Serial.begin(115200);
  Serial.println("Une seconde avec __WFI(), puis une seconde sans");
  Serial.flush();  // fin de l'envoi : la liaison série ne réveille plus le processeur

  uint32_t reveils = 0;
  unsigned long debut = millis();
  while (millis() - debut < 1000) {
    __WFI();  // arrête le processeur jusqu'à la prochaine interruption
    reveils++;
  }

  uint32_t tours = 0;
  debut = millis();
  while (millis() - debut < 1000) {
    tours++;  // le processeur tourne sans arrêt
  }

  Serial.print("Réveils avec __WFI() : ");
  Serial.println(reveils);
  Serial.print("Tours sans __WFI() : ");
  Serial.println(tours);
}

void loop() {
}
```

Avec `__WFI()`, la boucle fait un tour par milliseconde : sur une V1c, elle a compté 1 000 réveils en une seconde, un par interruption système. Sans `__WFI()`, elle tourne sans arrêt et a fait plus d'un million de tours, un nombre qui dépend de la fréquence du processeur. `Serial.flush()` attend la fin de l'envoi du message : sans lui, les interruptions de la liaison série réveilleraient aussi le processeur.

Seul le microcontrôleur STM32WB55 s'arrête : l'écran, les capteurs et le DAPLink restent alimentés. Pour économiser vraiment, éteindre aussi ce qui peut l'être, par exemple avec la méthode `powerOff()` des drivers de capteurs (voir [Alimentation](./conventions#alimentation) dans les conventions des drivers). Le wiki ne donne pas de consommation mesurée.

### Veille légère

Le cœur STM32duino n'a pas de fonction de veille légère (mode Stop du microcontrôleur, `lightsleep()` en MicroPython). Elle vient de la bibliothèque STM32LowPower, avec STM32RTC pour le réveil à heure fixe : ces deux bibliothèques sont distinctes du cœur et ne font pas partie des outils de la carte. Cette page n'a donc pas de programme de veille légère.

### Veille profonde

De même, la veille profonde (mode Standby, `deepsleep()` en MicroPython) passe par STM32LowPower et STM32RTC, qui ne font pas partie des outils de la carte. Cette page n'a pas de programme de veille profonde.

## Horloge temps réel (RTC)

Le cœur STM32duino n'a pas de classe pour l'horloge temps réel du microcontrôleur : elle vient de la bibliothèque STM32RTC, qui ne fait pas partie des outils de la carte. Pour donner l'heure, un croquis part d'une heure écrite à la main et compte le temps avec `millis()` : l'heure repart de cette valeur à chaque démarrage de la carte. C'est ce que fait la montre de la page [Écran](./ecran#montre).

## Chien de garde (watchdog)

Le chien de garde redémarre la carte si le programme ne le recharge pas à temps : il sert à relancer un programme bloqué (bus qui ne répond plus, boucle sans fin), par exemple sur une station de mesure laissée seule. Le cœur STM32duino le fournit avec la bibliothèque `IWatchdog`, qui pilote le chien de garde indépendant (IWDG) du microcontrôleur (<a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/libraries/IWatchdog/src/IWatchdog.h`}>IWatchdog.h</a>).

Ce croquis le lance pour 5 secondes et le recharge dans `loop()`. Un appui sur A arrête les recharges : la carte redémarre 5 secondes plus tard, et le croquis l'annonce au démarrage suivant.

```cpp sample=avance/chien-de-garde
#include <IWatchdog.h>

bool recharge = true;
unsigned long arret;

void setup() {
  Serial.begin(115200);
  if (IWatchdog.isReset(true)) {  // true : efface l'indication pour le prochain démarrage
    Serial.println("Redémarrage par le chien de garde");
  } else {
    Serial.println("Démarrage");
  }
  pinMode(A_BUTTON, INPUT_PULLUP);
  IWatchdog.begin(5000000);  // 5 s, en microsecondes
  Serial.println("Chien de garde lancé (5 s) : appuyer sur A pour ne plus le recharger");
}

void loop() {
  if (recharge) {
    IWatchdog.reload();  // repart pour 5 s
    if (digitalRead(A_BUTTON) == LOW) {
      recharge = false;
      arret = millis();
      Serial.println("A : plus de reload(), redémarrage dans 5 s");
    }
  } else {
    Serial.print("Sans reload() depuis ");
    Serial.print((millis() - arret) / 1000);
    Serial.println(" s");
    delay(1000);
  }
  delay(10);
}
```

Sans appui, la carte ne redémarre pas : sur une V1c, les `reload()` l'ont gardée en marche 9 secondes, au-delà du délai de 5 s. Après l'appui sur A, le croquis compte les secondes, de 0 à 4 ou 5, puis la carte redémarre : `Redémarrage par le chien de garde` s'affiche, et le croquis recommence (à confirmer sur la carte).

- `IWatchdog.begin(delai)` prend le délai en **microsecondes**, de 125 µs à 32,76 s (la bibliothèque compte l'horloge du chien de garde à 32 kHz). Hors de ces bornes, `begin()` ne fait rien et le chien de garde n'est pas lancé.
- `IWatchdog.reload()` le recharge pour un nouveau délai.
- Une fois lancé, il **ne s'arrête plus** jusqu'au redémarrage du microcontrôleur. Un téléversement redémarre le microcontrôleur, ce qui l'arrête jusqu'à ce que le nouveau croquis le relance.
- `IWatchdog.isReset()` indique si le dernier redémarrage vient du chien de garde. L'indication reste en place jusqu'à ce qu'on l'efface : `isReset(true)` l'efface après l'avoir lue, pour qu'un redémarrage suivant par le bouton Reset ne passe pas pour un redémarrage par le chien de garde.
- Ne jamais attendre plus longtemps que le délai sans recharger : un `delay(6000)` dans `loop()` redémarrerait la carte avec un délai de 5 s.

## Plusieurs tâches à la fois avec `millis()`

Le cœur STM32duino n'a ni `asyncio` ni système multitâche. Le modèle Arduino est celui de `loop()`, qui tourne sans fin : chaque tâche est une fonction qui ne bloque jamais. Elle regarde l'heure avec `millis()` et ne fait son travail que quand son moment est venu, puis rend la main.

Le croquis suivant fait trois choses en même temps, pendant 30 secondes : il fait clignoter la LED bleue, affiche la température sur l'écran toutes les deux secondes et compte les appuis sur le bouton A. Il passe par `SteamiScreen`, `SteamiTemperature` et `SteamiButtons` : le même croquis tourne sur V1a, V1b et V1c.

```cpp sample=avance/trois-taches
#include <SteamiButtons.h>
#include <SteamiScreen.h>
#include <SteamiTemperature.h>

SteamiScreen ecran;
SteamiTemperature temperature;
SteamiButtons boutons;

unsigned long debut;
unsigned long dernierClignotement;
unsigned long dernierAffichage;
bool ledAllumee = false;
uint32_t appuis = 0;
bool fini = false;

// Tâche 1 : la LED bleue, allumée 100 ms puis éteinte 900 ms.
void clignoter(unsigned long maintenant) {
  unsigned long attente = ledAllumee ? 100 : 900;
  if (maintenant - dernierClignotement >= attente) {
    dernierClignotement = maintenant;
    ledAllumee = !ledAllumee;
    digitalWrite(LED_BLUE, ledAllumee ? HIGH : LOW);
  }
}

// Tâche 2 : la température sur l'écran, toutes les 2 secondes.
void afficher(unsigned long maintenant) {
  if (maintenant - dernierAffichage >= 2000) {
    dernierAffichage = maintenant;
    ecran.clear();
    ecran.title("millis()");
    ecran.value(temperature.read(), "C", SteamiAt::CENTER, "Temp");
    ecran.show();
  }
}

// Tâche 3 : les appuis sur A.
void compter() {
  uint8_t n = boutons.getPresses(SteamiButton::A);  // appuis depuis la lecture précédente
  if (n > 0) {
    appuis += n;
    Serial.print("Appuis sur A : ");
    Serial.println(appuis);
  }
}

void setup() {
  Serial.begin(115200);
  ecran.begin();  // en premier : l'image de l'écran
  temperature.begin();
  boutons.begin();
  pinMode(LED_BLUE, OUTPUT);
  debut = millis();
  dernierClignotement = debut;
  dernierAffichage = debut - 2000;  // premier affichage tout de suite
}

void loop() {
  if (fini) {
    return;
  }
  unsigned long maintenant = millis();
  clignoter(maintenant);
  afficher(maintenant);
  compter();
  if (maintenant - debut >= 30000) {  // fin du programme après 30 s
    digitalWrite(LED_BLUE, LOW);
    fini = true;
    Serial.println("Fin");
  }
}
```

Sur une V1c, le croquis a tourné 30 secondes puis écrit `Fin`, sans message d'erreur. La LED bleue doit s'allumer brièvement une fois par seconde, et l'écran montrer le titre `millis()` et la température, redessinée toutes les 2 secondes : ce qui se voit sur la carte est à confirmer.

Ce qu'il faut savoir :

- les tâches se partagent le temps de façon **coopérative**, comme avec `asyncio` : une tâche qui appelle `delay()` ou attend dans une boucle bloque toutes les autres. Un appel long, comme le dessin de l'écran par `show()`, retarde d'autant les autres tâches ;
- `getPresses()` compte aussi les appuis faits pendant le dessin de l'écran : les boutons A, B et MENU ont leurs interruptions dans `SteamiButtons` (voir [Les appuis brefs entre deux appels](./io#les-appuis-brefs-entre-deux-appels)). Il joue le rôle du `ThreadSafeFlag` de la version MicroPython ;
- écrire les tests sous la forme `maintenant - dernier >= intervalle`, avec des `unsigned long` : `millis()` repasse à 0 après environ 49,7 jours, et cette différence reste juste par-dessus ce passage, alors qu'un test comme `maintenant >= prochain` se tromperait à ce moment-là ;
- le Bluetooth suit le même modèle : `BLE.poll()`, appelé à chaque tour de `loop()`, traite les échanges en attente (voir [Communication](./communication)).

## Voir aussi

- [Sujets avancés en MicroPython](../micropython/avance) : la page jumelle
- [Entrées et sorties](./io) : les boutons, la LED, les broches du connecteur edge
- [Écran](./ecran) : `SteamiScreen` et la montre
- [Boutons](/docs/hardware/pin-mapping/buttons) et [LEDs](/docs/hardware/pin-mapping/leds) : les broches utilisées par les exemples
- [STM32WB55](/docs/hardware/main-components/stm32wb55) : le microcontrôleur de la carte
- [Cœur STM32duino](https://github.com/stm32duino/Arduino_Core_STM32) : le code du cœur, de `HardwareTimer` et d'`IWatchdog`
