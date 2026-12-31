# Politique de sécurité

## Versions prises en charge

| Version                | Prise en charge |
| ---------------------- | --------------- |
| site en ligne (`main`) | Oui             |
| versions antérieures   | Non             |

Le dépôt n'a pas de release : seul le site en ligne, <https://wiki.steami.cc>, construit depuis la branche `main`, reçoit les correctifs de sécurité. Un correctif est en ligne dès sa fusion sur `main` et le déploiement qui suit.

## Signaler une vulnérabilité

Toute vulnérabilité découverte dans ce projet est à signaler de manière responsable.

**Ne pas ouvrir d'issue publique.**

Utiliser plutôt l'un des moyens suivants :

1. **Avis de sécurité GitHub** (à privilégier) : le bouton [Report a vulnerability](https://github.com/steamicc/wiki_steami/security/advisories/new) de l'onglet Security de ce dépôt.
2. **Courriel** : écrire aux mainteneurs, à [sebastien.nedjar@univ-amu.fr](mailto:sebastien.nedjar@univ-amu.fr).

Indiquer si possible :

- une description de la vulnérabilité ;
- les étapes pour la reproduire, ou une preuve de concept ;
- la page ou le composant concerné ;
- l'impact possible.

## Réponse

Un accusé de réception est envoyé sous **7 jours** ; un correctif ou une mesure d'atténuation est visé sous **30 jours**, selon la gravité.

## Périmètre

Cette politique couvre le site et le code de ce dépôt : les pages (`docs/`), les composants (`src/`), les extensions Docusaurus (`plugins/`), les scripts de construction (`scripts/`), la copie de DAP.js embarquée (`static/vendor/`) et les boutons « Essayer sur la carte », qui flashent la carte par WebUSB. Elle ne couvre **pas** :

- les firmwares et les bibliothèques que le site présente ou télécharge, à signaler dans leur dépôt ([steamicc/micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/security), [steamicc/arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib/security), [steamicc/DAPLink](https://github.com/steamicc/DAPLink) : une vulnérabilité de ce dernier s'envoie au contact ci-dessus, pas dans une issue publique) ;
- le matériel de la carte STeaMi ;
- Docusaurus, l'hébergement GitHub Pages et les autres dépendances tierces (paquets npm, Python : à signaler en amont, à leurs mainteneurs).

## Sécurité automatisée

Ce dépôt active la fonction de sécurité GitHub suivante :

- **alertes Dependabot**, pour détecter les dépendances vulnérables.
