---
title: 'Linux : accès à la carte'
sidebar_position: 6
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore logind mbed plugdev uaccess udevadm uucp -->

# Linux : accès à la carte (règles udev)

Sous Linux, seul l'administrateur peut ouvrir un périphérique USB, sauf si une **règle udev** donne cet accès à l'utilisateur. Sans elle, Chrome et Edge refusent l'accès à la carte après la fenêtre de choix : le bouton **Essayer sur la carte** du wiki, comme la page **Téléverser** du Codespace, affiche alors « Accès à la carte refusé par le système ». Les outils de téléversement de PlatformIO (OpenOCD, pyOCD) échouent de la même façon, avec un message comme `unable to find CMSIS-DAP device`.

![Sans la règle udev, Linux refuse à Chrome, Edge et PlatformIO l'accès à la carte. Avec la règle, l'accès est ouvert. La copie d'un fichier sur le lecteur STEAMI marche dans les deux cas.](/img/diagrams/accueil-udev.svg)

Une règle suffit, à installer une fois par ordinateur. Windows et macOS n'en ont pas besoin. Sans règle, il reste possible de glisser le fichier `.bin` sur le lecteur **STEAMI** de la carte : la copie de fichiers ne demande aucun droit particulier.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Reconnaître la carte

Toutes les releases de la carte (V1c, V1a, V1b) se présentent de la même façon sur l'USB : c'est l'interface DAPLink, sur le STM32F103, qui parle à l'ordinateur. Son identifiant USB est **`0d28:0204`** (fabricant `0d28`, produit `0204`), celui de toutes les sondes DAPLink ([source](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/hic_hal/stm32/stm32f103xb/usb_config.c)). Elle regroupe sur ce même identifiant le lecteur **STEAMI**, le port série et l'interface de programmation CMSIS-DAP.

Carte branchée :

```bash
lsusb -d 0d28:0204
```

La commande affiche une ligne comme `Bus 001 Device 012: ID 0d28:0204 NXP ARM mbed`. Sans ligne, la carte n'est pas vue : vérifier que le câble transporte les données (certains câbles ne servent qu'à la charge), puis essayer un autre port.

## Installer la règle

Ces commandes créent le fichier `/etc/udev/rules.d/60-steami.rules`, puis le font relire par udev :

```bash
sudo tee /etc/udev/rules.d/60-steami.rules > /dev/null <<'EOF'
# STeaMi (DAPLink 0d28:0204)
# Périphérique USB : WebUSB (Chrome, Edge) et OpenOCD
SUBSYSTEM=="usb", ATTRS{idVendor}=="0d28", ATTRS{idProduct}=="0204", TAG+="uaccess", ENV{ID_MM_DEVICE_IGNORE}="1"
# Interface HID : pyOCD et anciennes versions d'OpenOCD
KERNEL=="hidraw*", ATTRS{idVendor}=="0d28", ATTRS{idProduct}=="0204", TAG+="uaccess"
EOF
sudo udevadm control --reload-rules
sudo udevadm trigger
```

Débrancher puis rebrancher la carte, puis recharger la page du wiki et cliquer de nouveau sur **Essayer sur la carte**.

Ce que fait chaque partie de la règle :

- `TAG+="uaccess"` donne l'accès à l'utilisateur connecté devant l'ordinateur, et à lui seul, tant que dure sa session. Pour que ce marqueur soit pris en compte, le nom du fichier doit commencer par un nombre inférieur à 73 : `60-steami.rules` convient ;
- la ligne `SUBSYSTEM=="usb"` ouvre le périphérique USB lui-même, celui qu'utilisent WebUSB et OpenOCD ;
- la ligne `KERNEL=="hidraw*"` ouvre l'interface HID du CMSIS-DAP, celle qu'utilisent pyOCD et les anciennes versions d'OpenOCD ;
- `ENV{ID_MM_DEVICE_IGNORE}="1"` demande à ModemManager de laisser la carte tranquille : sans cela, il peut envoyer des commandes de modem sur le port série pendant quelques secondes après le branchement.

La règle reprend celle de la section [Troubleshooting uploads](https://github.com/steamicc/arduino-steami-lib#troubleshooting-uploads) de la bibliothèque Arduino. Le projet pyOCD fournit des règles pour de nombreuses sondes, dont le DAPLink, dans son dossier [udev](https://github.com/pyocd/pyOCD/blob/main/udev/README.md) ; elles ouvrent l'accès à tous les utilisateurs (`MODE:="666"`), ce que la règle ci-dessus évite.

## Vérifier l'accès

Carte branchée, `lsusb -d 0d28:0204` donne le bus et le numéro du périphérique, par exemple `Bus 001 Device 012`. Le fichier correspondant est alors `/dev/bus/usb/001/012` :

```bash
getfacl /dev/bus/usb/001/012
```

Remplacer `001` et `012` par les numéros affichés. La sortie doit contenir une ligne `user:<nom de l'utilisateur>:rw-`. Si elle n'apparaît pas, vérifier le nom du fichier de la règle (nombre inférieur à 73, extension `.rules`), relancer les deux commandes `udevadm`, puis rebrancher la carte.

## Sans session graphique ou à plusieurs utilisateurs

`uaccess` ne donne l'accès qu'à l'utilisateur de la session ouverte devant l'ordinateur. Pour un accès par SSH, ou sur un système sans `systemd-logind`, donner plutôt la carte à un groupe. Par exemple avec le groupe `plugdev` (présent sur Debian et Ubuntu), remplacer `TAG+="uaccess"` par `GROUP="plugdev", MODE="0660"` sur les deux lignes de la règle, puis ajouter l'utilisateur au groupe :

```bash
sudo usermod -aG plugdev $USER
```

L'appartenance au groupe compte à partir de la session suivante : se déconnecter, puis se reconnecter.

## Le port série

Le port série de la carte, `/dev/ttyACM0` en général, ne sert pas aux boutons du wiki : WebUSB passe par l'interface DAPLink. Il sert à Thonny, à `mpremote`, au moniteur série de l'Arduino IDE ou de PlatformIO. Il appartient au groupe `dialout` sur Debian, Ubuntu et Fedora, `uucp` sur Arch Linux. Ajouter l'utilisateur à ce groupe, puis rouvrir la session :

```bash
sudo usermod -aG dialout $USER
```

## Accès toujours refusé

- **Un autre programme tient la carte.** Une seule application à la fois peut ouvrir l'interface DAPLink : fermer Thonny, l'Arduino IDE, un terminal série, un Codespace ou un autre onglet du wiki connecté à la carte, puis réessayer.
- **Chromium installé en Snap** (Ubuntu). Le paquet Snap n'a pas accès à l'USB par défaut. Le lui donner une fois :

  ```bash
  sudo snap connect chromium:raw-usb
  ```

- **Chrome ou Edge installé en Flatpak.** Le bac à sable Flatpak masque les périphériques USB. Les lui ouvrir, par exemple pour Chrome :

  ```bash
  flatpak override --user --device=all com.google.Chrome
  ```

- **Poste géré** (établissement scolaire, entreprise). L'administrateur du poste peut avoir désactivé WebUSB ou interdire l'installation de règles. Glisser alors le fichier `.bin` sur le lecteur **STEAMI** (voir [Glisser le fichier sur le lecteur STEAMI](../arduino/outils/codespace/lecteur.md)), ou lancer les programmes MicroPython avec Thonny.
