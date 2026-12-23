# Wiki STeaMi

Documentation technique de la carte **STeaMi**, une carte éducative IoT basée sur un STM32WB55 (MCU principal) et un STM32F103 (interface DAPLink).

**Site :** [wiki.steami.cc](https://wiki.steami.cc)

## Contenu

| Section                                     | Description                                                                              |
| ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [**Premiers pas**](docs/premiers-pas.md)    | Choisir un parcours et lancer un premier programme sur la carte ou dans le simulateur.   |
| [**Programmation**](docs/software/index.md) | Guides, exemples et activités en blocs, en MicroPython et en Arduino.                    |
| [**Matériel**](docs/overview/index.md)      | Vue d'ensemble, brochage, composants, schémas, conception, fabrication et qualification. |

## Développement local

### Prérequis

- Node.js >= 20

### Installation

```bash
npm install
```

### Lancer le serveur de développement

```bash
npm start
```

Le site est accessible sur [localhost:3000](http://localhost:3000). Les modifications sont rechargées automatiquement.

`npm start` lance d'abord le prebuild (exemples, firmwares, rapport de parité). `npx docusaurus start` seul reprend ce qu'un prebuild précédent a écrit : sans `src/data/jumelles.json`, le sélecteur MicroPython | Arduino | Blocs ne s'affiche pas, et le site se lance quand même.

La recherche (`src/components/Recherche`) s'appuie sur un index que Pagefind écrit à la fin du build : pour l'essayer en local, lancer `npm run build` puis `npm run serve`.

### Build de production

```bash
npm run build
```

Les fichiers statiques sont générés dans `build/`.

## Structure du projet

```text
./
├── docs/                  # Contenu Markdown du wiki
│   ├── overview/          # Vue d'ensemble et pinout
│   ├── hardware/          # Blocs fonctionnels hardware
│   ├── pin-mapping/       # Mapping des broches
│   ├── components/        # BOM et composants
│   ├── requirements/      # Exigences techniques
│   └── manufacturing/     # Fabrication : préparation et qualification des cartes
├── src/
│   ├── pages/             # Pages custom (homepage)
│   └── css/               # Styles custom
├── static/img/            # Images et SVG (pinout, etc.)
├── docusaurus.config.js   # Configuration Docusaurus
└── sidebars.js            # Configuration des sidebars
```

## Déploiement

Le site est déployé automatiquement sur **GitHub Pages** à chaque push sur `main` via le workflow [deploy.yml](.github/workflows/deploy.yml).

## Contribuer

1. Créer une branche depuis `main`
2. Ajouter ou modifier les pages Markdown dans `docs/`
3. Vérifier le rendu avec `npm start`
4. Ouvrir une Pull Request avec une description du changement

Le déploiement est automatique après merge sur `main`.

## Repos liés

- [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) — Drivers MicroPython pour les capteurs et périphériques de la carte
- [DAPLink](https://github.com/steamicc/DAPLink) — Firmware du STM32F103 (branche `release_letssteam`)

## Financement

Le développement de ce projet a été financé dans le cadre du projet I-NOVMICRO #2.

> Opération soutenue par l'État dans le cadre de l'AMI Compétences et Métiers d'Avenir du Programme France 2030, opéré par la Caisse des Dépôts, avec le soutien de la Région Sud.

<p>
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/france-2030.png" alt="France 2030" height="80">
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/banque-des-territoires-caisse-des-depots.png" alt="Banque des Territoires – Caisse des Dépôts" height="80">
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/region-sud.png" alt="Région Sud" height="80">
  <img src="https://raw.githubusercontent.com/steamicc/assets/main/financeurs/campus-excellence-industrie-du-futur.png" alt="Campus d'excellence Industrie du Futur Sud" height="80">
</p>

## Licence

Ce contenu est distribué sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Voir le fichier [LICENSE](LICENSE) pour les détails.

Wiki STeaMi © STeaMi
