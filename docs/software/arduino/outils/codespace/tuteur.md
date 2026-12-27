---
title: 'Se faire aider par le tuteur IA'
sidebar_position: 5
description: 'Poser ses questions à GitHub Copilot Chat, réglé pour expliquer sans donner la solution.'
---

# Se faire aider par le tuteur IA

Le Codespace contient un tuteur IA : **GitHub Copilot Chat**, dans le panneau de discussion de VS Code. Il est configuré pour aider à comprendre, pas pour faire le travail à la place de l'élève.

![Le tuteur peut expliquer une notion pas à pas, aider à lire la première erreur, proposer un quiz et lancer la compilation. Il ne donne pas le programme complet, ne modifie aucun fichier, ne complète pas le code pendant la frappe et ne sauvegarde pas à la place de l’élève.](/img/diagrams/pratique-tuteur.svg)

## Ce que fait le tuteur

- **Il explique** une notion avec une image concrète, pose des questions pour faire réfléchir, et donne l'aide par étapes : un indice avant un exemple, et jamais le programme complet.
- **Il aide à lire une erreur** : il demande la **première** erreur affichée par `steami-compiler` (les suivantes viennent souvent de la première), l'explique en français simple, puis laisse l'élève corriger. Pour un programme qui compile mais se comporte mal, il propose d'ajouter des `Serial.println` et de lire la console série.
- **Il propose des quiz** : deux skills sont fournis, « approfondir une notion » (explication détaillée) et « quiz thématique » (questions corrigées une à une, avec un score).
- **Il ne modifie aucun fichier** et ne lance pas `steami-sauver` ni `steami-copier` : une garde (`.agents/garde-tuteur.py`) refuse ces actions. Il peut lire les fichiers et lancer `steami-compiler`, `steami-exemples` et `steami-televerser`. C'est l'élève qui écrit son code dans `src/` et qui sauvegarde.
- **La complétion automatique est désactivée exprès** : seul le chat est disponible, pour que l'élève écrive lui-même son code.

Exemples de questions à poser :

- « C'est quoi `loop()` ? »
- « Voici ma première erreur de compilation : peux-tu m'expliquer ce qu'elle veut dire ? »
- « Fais-moi un quiz sur les boucles. »

## Accéder à Copilot

**Copilot Free** suffit pour commencer, avec un nombre de requêtes limité par mois. Avec le [Student Developer Pack](./classe.md) validé, l'élève a droit à **Copilot Student**, gratuit lui aussi, mais l'avantage **ne s'active pas tout seul** :

1. Attendre que l'avantage soit appliqué au compte : cela peut prendre plusieurs jours après la validation du Pack.
2. Ouvrir la [page des avantages GitHub Education](https://github.com/settings/education/benefits) du compte, cliquer sur **Learn more** sous « Free GitHub developer resources for students and teachers », puis suivre les indications pour activer Copilot Student.
3. Vérifier dans **Settings → Copilot** que l'offre affichée n'est plus « Free ».

Si l'offre reste « Free » après quelques jours, réessayer depuis la [page Copilot du compte](https://github.com/settings/copilot). Ne rien acheter si seules des offres payantes sont proposées. Si cela ne change rien, [contacter le support GitHub Education](https://support.github.com/contact/education). Ces étapes changent parfois : en cas de doute, suivre les indications affichées par GitHub.
