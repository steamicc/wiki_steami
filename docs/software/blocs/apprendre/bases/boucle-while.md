---
title: Répéter tant que
sidebar_position: 7
description: 'Attendre une main devant la carte.'
---

# Répéter tant que

<Selon vittascience="répéter tant que" makecode="tant que" /> recommence aussi longtemps que sa condition est vraie. La carte attend qu'une main s'approche à moins de 20 cm, puis sourit. Personne ne sait d'avance combien de tours il faudra.

![Écran rond de la carte : un visage souriant](/img/software/micropython/bases/boucle-while.webp)

<Blocs sample="bases/boucle-while" alt="Programme en blocs : au démarrage, afficher Approche..., affecter à distance la distance du VL53L1X en mm ; répéter tant que distance < 0 ou distance > 200 : attendre 100 millisecondes, mesurer de nouveau la distance ; ensuite écrire la distance dans la console et afficher le visage content" />

La distance est mesurée deux fois : avant la boucle, pour la première question, et dans la boucle, pour les suivantes. Sans la seconde mesure, `distance` ne changerait jamais et la boucle serait sans fin.

La distance vaut -1 quand rien n'est devant le capteur, d'où **distance < 0**.

**Défi** : sourire seulement si la main est entre 10 et 20 cm.

<details>
<summary>Une solution</summary>

Remplacer **distance < 0** par **distance < 100**. -1 est plus petit que 100 : la nouvelle condition couvre aussi le cas où rien n'est devant le capteur.

</details>

**La suite** : [Une boucle dans une boucle](/docs/software/blocs/apprendre/bases/boucles-imbriquees)
