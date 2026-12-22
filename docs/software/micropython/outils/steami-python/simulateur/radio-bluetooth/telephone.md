---
title: Connecter un téléphone
sidebar_label: Téléphone
sidebar_position: 3
description: "Essayer dans le simulateur de STeaMi Python un programme Bluetooth qui attend un téléphone : chercher la carte, s'y connecter, lire ses mesures et échanger des textes."
---

# Connecter un téléphone

Un programme peut transformer la carte en appareil Bluetooth, auquel un téléphone se connecte. Le simulateur a un téléphone virtuel pour l'essayer.

1. Ouvrir l'exemple [Thermomètre Bluetooth](https://python.steami.cc/?exemple=communication/ble-temperature) et cliquer sur **Essayer** : la carte s'annonce sous le nom `STeaMi-temp`.
2. Sous la carte dessinée, ouvrir l'onglet **Voisins**, cliquer sur **+ Ajouter**, puis sur **Téléphone**.
3. Cliquer sur **Chercher**. `STeaMi-temp` apparaît sous **Appareils trouvés** : cliquer sur **Se connecter**.
4. Le téléphone affiche la température de la carte. Dans l'onglet **Capteurs**, faire glisser le curseur **Température**, puis revenir à l'onglet **Voisins** : la valeur a suivi sur le téléphone.
5. Cliquer sur **Se déconnecter**, ou arrêter le programme de la carte : la connexion se ferme.

![Deux états du téléphone virtuel. À gauche, connecté à STeaMi-temp, il affiche Température : 30 °C. À droite, connecté à WB55-UART, il affiche sous Textes les températures reçues et le texte envoyé Bonjour, au-dessus du champ Envoyer un texte](/img/software/steami-python/simulateur-telephone.webp)

Le téléphone ne montre que ce que la carte propose. Avec l'exemple [Liaison avec un téléphone](https://python.steami.cc/?exemple=communication/ble-telephone), il reçoit des textes et peut en envoyer, à droite sur l'image.

Avec un vrai téléphone, il faut une application de test Bluetooth : voir [Communiquer avec un téléphone](../../../../explorer/radio/telephone.md).
