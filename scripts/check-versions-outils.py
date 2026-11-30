#!/usr/bin/env python3
"""Refuse une version d'outil Arduino ou la carte STeaMi écrite en dur dans une page.

Les versions des outils (outils-arduino.json) et la définition de la carte
(carte-steami.json) sont tenues à jour par le robot suivre-outils-arduino.yml
et lues par les pages avec <CodeBlock> et ${outils...}. Une copie en dur ne
suivrait pas.

Échoue si une page .md ou .mdx du dossier donné contient :
- ststm32@<chiffre>, framework-arduinoststm32@<chiffre>, platformio==<chiffre>
  ou STM32duinoBLE@<chiffre> (aussi avec une plage ^ ou ~ avant le chiffre) ;
- un bloc ```json contenant "f_cpu" (la carte).

Seuls les noms de paquets comptent : « depuis la version 0.38 » de la
bibliothèque ne déclenche rien.

Usage : python3 scripts/check-versions-outils.py docs"""

import re
import sys
from pathlib import Path

# Une plage (^, ~) avant le chiffre est refusée aussi.
MOTIFS = [
    (re.compile(r"\bststm32@[~^]?[0-9]"), "ststm32"),
    (re.compile(r"\bframework-arduinoststm32@[~^]?[0-9]"), "framework-arduinoststm32"),
    (re.compile(r"\bplatformio==[0-9]"), "platformio"),
    (re.compile(r"\bSTM32duinoBLE@[~^]?[0-9]"), "STM32duinoBLE"),
]
OUVERTURE_JSON = re.compile(r"^\s*(`{3,})json(\s.*)?$")
CLOTURE = re.compile(r"^\s*(`{3,})\s*$")


def verifier(texte):
    """Liste de (ligne, message) pour chaque valeur écrite en dur."""
    problemes = []
    lignes = texte.splitlines()
    for numero, ligne in enumerate(lignes, 1):
        for motif, paquet in MOTIFS:
            if motif.search(ligne):
                problemes.append((numero, f"version de {paquet} écrite en dur : lire "
                                          "outils-arduino.json (import outils, ${outils...})"))
    debut = None
    clotures = None
    contenu = []
    for numero, ligne in enumerate(lignes, 1):
        if debut is None:
            m = OUVERTURE_JSON.match(ligne)
            if m:
                debut, clotures, contenu = numero, m.group(1), []
            continue
        m = CLOTURE.match(ligne)
        if m and len(m.group(1)) >= len(clotures):
            if any('"f_cpu"' in l for l in contenu):
                problemes.append((debut, 'carte écrite en dur (bloc json avec "f_cpu") : lire '
                                         "carte-steami.json (import carte, JSON.stringify)"))
            debut = None
            continue
        contenu.append(ligne)
    return sorted(problemes)


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    if len(argv) != 1:
        print("Usage : check-versions-outils.py <dossier>")
        return 2
    dossier = Path(argv[0])
    if not dossier.is_dir():
        print(f"::error::Dossier introuvable : {dossier}")
        return 1
    erreurs = 0
    for page in sorted(p for p in dossier.rglob("*") if p.suffix in (".md", ".mdx")):
        for numero, message in verifier(page.read_text(encoding="utf-8")):
            print(f"::error file={page},line={numero}::{page}:{numero} : {message}")
            erreurs += 1
    return 1 if erreurs else 0


if __name__ == "__main__":
    sys.exit(main())
