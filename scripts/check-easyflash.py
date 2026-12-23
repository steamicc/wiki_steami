#!/usr/bin/env python3
"""Version de DapLink-EasyFlash à télécharger : lue dans easyflash.json.

Le robot suivre-easyflash.yml fait avancer easyflash.json jusqu'à la dernière
release de steamicc/DapLink-EasyFlash. Les pages qui disent quelle version de
l'outil télécharger (PAGES) le lisent :

    import easyflash from '@site/easyflash.json';

puis {easyflash.release}. Une version écrite en dur ne suivrait pas.

Échoue si :
- easyflash.json n'est pas exactement {"release": "vX.Y"} ou
  {"release": "vX.Y.Z"} ;
- une page de PAGES manque, n'importe pas easyflash.json ou ne lit pas
  easyflash.release ;
- une page de PAGES écrit un numéro de version (vX.Y, vX.Y.Z) dans une phrase
  qui dit quelle version prendre (« ou plus récente », « recommandée »,
  « télécharger », « prendre la », « dernière version ») ;
- une page du dossier docs/ écrit en dur un lien vers une release de l'outil
  (DapLink-EasyFlash/releases/tag/v… ou /releases/download/v…).

Les passages qui décrivent le code ou les essais d'une version précise
(« Avec la v1.4.1, … », liens blob/v1.4.1/…) restent permis : ils ne disent
pas quelle version télécharger.

Usage : python3 scripts/check-easyflash.py [racine du dépôt]"""

import json
import re
import sys
from pathlib import Path

PAGES = [
    "docs/software/preparer/pile-radio/easyflash.md",
    "docs/manufacturing/preparation/pile-radio.md",
    "docs/manufacturing/preparation/bootloader-daplink.md",
    "docs/manufacturing/index.md",
]
FORMAT = re.compile(r"^v[0-9]+\.[0-9]+(\.[0-9]+)?$")
IMPORT = re.compile(r"^import\s+easyflash\s+from\s+'@site/easyflash\.json';?\s*$", re.M)
LECTURE = re.compile(r"\beasyflash\.release\b")
VERSION = re.compile(r"(?<![\w.])v[0-9]+\.[0-9]+")
LIEN = re.compile(r"DapLink-EasyFlash/releases/(tag|download)/v[0-9]", re.I)
CONSEIL = re.compile(
    r"ou plus récente|recommandée?|télécharge|prendre la|dernière version", re.I)
# Fin de phrase (ponctuation suivie d'un blanc) ou cellule de tableau.
COUPURE = re.compile(r"(?<=[.;:!?])\s+|\|")


def verifier_json(texte):
    """Liste des problèmes du contenu de easyflash.json."""
    try:
        donnees = json.loads(texte)
    except ValueError as e:
        return [f"JSON illisible ({e})"]
    if not isinstance(donnees, dict) or set(donnees) != {"release"}:
        return ['le fichier doit être exactement {"release": "vX.Y[.Z]"}']
    release = donnees["release"]
    if not isinstance(release, str) or not FORMAT.match(release):
        return [f"release « {release} » invalide : le format attendu est vX.Y ou vX.Y.Z"]
    return []


def liens_en_dur(texte):
    """(ligne, message) pour chaque lien écrit en dur vers une release de l'outil."""
    return [(n, "lien en dur vers une release de DapLink-EasyFlash : le construire avec "
                "easyflash.release (import easyflash from '@site/easyflash.json')")
            for n, ligne in enumerate(texte.splitlines(), 1) if LIEN.search(ligne)]


def verifier_page(texte):
    """(ligne, message) pour chaque problème d'une page de type 1."""
    problemes = list(liens_en_dur(texte))
    if not IMPORT.search(texte):
        problemes.append((1, "import easyflash from '@site/easyflash.json'; manquant"))
    if not LECTURE.search(texte):
        problemes.append((1, "la page ne lit pas easyflash.release"))
    for n, ligne in enumerate(texte.splitlines(), 1):
        for phrase in COUPURE.split(ligne):
            if CONSEIL.search(phrase) and VERSION.search(phrase):
                problemes.append((n, "version de DapLink-EasyFlash à télécharger écrite en dur "
                                     f"(« {phrase.strip()} ») : lire easyflash.release"))
                break
    return sorted(set(problemes))


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    if len(argv) > 1:
        print("Usage : check-easyflash.py [racine du dépôt]")
        return 2
    racine = Path(argv[0]) if argv else Path(__file__).resolve().parents[1]
    erreurs = 0
    fichier = racine / "easyflash.json"
    if not fichier.is_file():
        print(f"::error file=easyflash.json::easyflash.json introuvable dans {racine}")
        erreurs += 1
    else:
        for message in verifier_json(fichier.read_text(encoding="utf-8")):
            print(f"::error file=easyflash.json::easyflash.json : {message}")
            erreurs += 1
    for chemin in PAGES:
        page = racine / chemin
        if not page.is_file():
            print(f"::error file={chemin}::{chemin} : page introuvable (liste PAGES de "
                  "scripts/check-easyflash.py)")
            erreurs += 1
            continue
        for n, message in verifier_page(page.read_text(encoding="utf-8")):
            print(f"::error file={chemin},line={n}::{chemin}:{n} : {message}")
            erreurs += 1
    docs = racine / "docs"
    if docs.is_dir():
        for page in sorted(p for p in docs.rglob("*") if p.suffix in (".md", ".mdx")):
            chemin = page.relative_to(racine).as_posix()
            if chemin in PAGES:
                continue
            for n, message in liens_en_dur(page.read_text(encoding="utf-8")):
                print(f"::error file={chemin},line={n}::{chemin}:{n} : {message}")
                erreurs += 1
    return 1 if erreurs else 0


if __name__ == "__main__":
    sys.exit(main())
