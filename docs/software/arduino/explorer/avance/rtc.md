---
title: Horloge temps réel (RTC)
sidebar_position: 5
---

# Horloge temps réel (RTC)

Le cœur STM32duino n'a pas de classe pour l'horloge temps réel du microcontrôleur : elle vient de la bibliothèque STM32RTC, qui ne fait pas partie des outils de la carte. Pour donner l'heure, un croquis part d'une heure écrite à la main et compte le temps avec `millis()` : l'heure repart de cette valeur à chaque démarrage de la carte. C'est ce que fait la montre de la page [Montre](../ecran/widgets/montre.md).
