#!/usr/bin/env python3
"""Outils Arduino du wiki, lus dans l'image du Codespace du modèle de projet.

Utilisé par .github/workflows/suivre-outils-arduino.yml :

  image                  affiche le tag de l'image épinglée par le starter
                         (.devcontainer/devcontainer.json de
                         steamicc/arduino-steami-starter, branche main) ;
  plus-recente A B       affiche true si l'image A est plus récente que B
                         (AAAA.MM.N, comparaison numérique), false sinon ;
  ecrire IMAGE           lit ARG STEAMI_PAQUET du Dockerfile du devcontainer
                         au tag devcontainer-IMAGE, puis outils.json et
                         boards/steami.json de arduino-steami-lib à ce tag ;
                         écrit outils-arduino.json (toutes les clés de
                         outils.json, plus STeaMi et image) et
                         carte-steami.json (copie exacte de la carte).

Tag de la bibliothèque sans outils.json (releases antérieures à ce fichier) :
les versions des outils restent celles de outils-arduino.json ; seuls
STeaMi, image et la carte suivent. outils.json incomplet ou avec une valeur
qui n'est pas X.Y.Z, carte illisible, image qui n'est pas plus récente que
celle épinglée : erreur, aucun fichier écrit.

Les fichiers des autres dépôts sont lus avec `gh api` (texte brut) ; un
fichier absent (HTTP 404) est distingué d'une autre erreur."""

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

STARTER = "repos/steamicc/arduino-steami-starter/contents/.devcontainer/devcontainer.json"
DOCKERFILE = ("repos/steamicc/arduino-steami-devcontainer/contents/.devcontainer/source/Dockerfile"
              "?ref=devcontainer-{image}")
OUTILS = "repos/steamicc/arduino-steami-lib/contents/outils.json?ref={paquet}"
CARTE = "repos/steamicc/arduino-steami-lib/contents/boards/steami.json?ref={paquet}"

# Clés exigées dans outils.json (noms des paquets) ; une clé de plus est recopiée.
CLES = ("platformio-core", "ststm32", "framework-arduinoststm32", "stm32duino",
        "STM32duinoBLE", "arduino-cli")
VERSION = re.compile(r"[0-9]+\.[0-9]+\.[0-9]+")
PAQUET = re.compile(r"v[0-9]+\.[0-9]+\.[0-9]+")
IMAGE = re.compile(r"([0-9]{4})\.([0-9]{2})\.([0-9]+)")

FICHIER_OUTILS = "outils-arduino.json"
FICHIER_CARTE = "carte-steami.json"


def tag_image(devcontainer_json: str) -> str:
    """Tag AAAA.MM.N de l'image ghcr.io/steamicc/arduino-steami-devcontainer."""
    m = re.search(r'"image"\s*:\s*"ghcr\.io/steamicc/arduino-steami-devcontainer:([^"]*)"',
                  devcontainer_json)
    if m is None:
        raise ValueError("devcontainer.json du starter : image "
                         "ghcr.io/steamicc/arduino-steami-devcontainer:<tag> introuvable")
    if not IMAGE.fullmatch(m.group(1)):
        raise ValueError(f"tag d'image « {m.group(1)} » invalide : le format attendu est AAAA.MM.N")
    return m.group(1)


def paquet_du_dockerfile(dockerfile: str) -> str:
    """Valeur vX.Y.Z de l'unique ligne ARG STEAMI_PAQUET=..."""
    valeurs = re.findall(r"^ARG STEAMI_PAQUET=(\S*)\s*$", dockerfile, flags=re.M)
    if len(valeurs) != 1:
        raise ValueError(f"Dockerfile du devcontainer : {len(valeurs)} ligne(s) "
                         "ARG STEAMI_PAQUET=..., une seule attendue")
    if not PAQUET.fullmatch(valeurs[0]):
        raise ValueError(f"ARG STEAMI_PAQUET={valeurs[0]} : le format attendu est vX.Y.Z")
    return valeurs[0]


def _image(tag):
    m = IMAGE.fullmatch(tag) if isinstance(tag, str) else None
    if m is None:
        raise ValueError(f"tag d'image « {tag} » invalide : le format attendu est AAAA.MM.N")
    return tuple(int(x) for x in m.groups())


def plus_recente(a: str, b: str) -> bool:
    """Vrai si l'image a est strictement plus récente que b (comparaison numérique)."""
    return _image(a) > _image(b)


def construire(outils: dict, paquet: str, image: str) -> dict:
    """Contenu de outils-arduino.json : les clés de outils.json, STeaMi et image."""
    if not isinstance(outils, dict):
        raise ValueError("outils.json n'est pas un objet JSON")
    manquantes = [c for c in CLES if c not in outils]
    if manquantes:
        raise ValueError(f"clé(s) manquante(s) dans outils.json : {', '.join(manquantes)}")
    resultat = {}
    for cle, valeur in outils.items():
        if cle in ("STeaMi", "image"):
            continue
        if not isinstance(valeur, str) or not VERSION.fullmatch(valeur):
            raise ValueError(f"outils.json : {cle} = {valeur!r}, version exacte X.Y.Z attendue "
                             "(pas de plage ^, ~, >=)")
        resultat[cle] = valeur
    if not isinstance(paquet, str) or not PAQUET.fullmatch(paquet):
        raise ValueError(f"version de la bibliothèque « {paquet} » invalide : vX.Y.Z attendu")
    _image(image)
    resultat["STeaMi"] = paquet
    resultat["image"] = image
    return resultat


def lire_gh(chemin):
    """Texte brut d'un fichier lu par `gh api`, None s'il est absent (HTTP 404)."""
    res = subprocess.run(["gh", "api", chemin, "-H", "Accept: application/vnd.github.raw"],
                         capture_output=True, text=True, check=False)
    if res.returncode == 0:
        return res.stdout
    if "HTTP 404" in res.stderr:
        return None
    raise RuntimeError(f"gh api {chemin} : {res.stderr.strip()}")


def ecrire(racine: Path, image: str, lire=lire_gh) -> dict:
    """Écrit outils-arduino.json et carte-steami.json ; renvoie les sorties du workflow.

    Tout est lu et vérifié avant la première écriture."""
    fichier_outils = racine / FICHIER_OUTILS
    fichier_carte = racine / FICHIER_CARTE
    actuel = json.loads(fichier_outils.read_text(encoding="utf-8"))
    epinglee = actuel.get("image")
    if epinglee is not None and not plus_recente(image, epinglee):
        raise ValueError(f"l'image {image} n'est pas plus récente que l'image épinglée "
                         f"{epinglee} : rien à écrire")

    dockerfile = lire(DOCKERFILE.format(image=image))
    if dockerfile is None:
        raise ValueError(f"Dockerfile du devcontainer introuvable au tag devcontainer-{image}")
    paquet = paquet_du_dockerfile(dockerfile)

    texte_outils = lire(OUTILS.format(paquet=paquet))
    sans_outils = texte_outils is None
    if sans_outils:
        print(f"::notice::La bibliothèque {paquet} n'a pas de outils.json : versions des outils "
              "inchangées ; seuls STeaMi, image et la carte sont mis à jour.")
        outils = {k: v for k, v in actuel.items() if k not in ("STeaMi", "image")}
    else:
        try:
            outils = json.loads(texte_outils)
        except json.JSONDecodeError as e:
            raise ValueError(f"outils.json de {paquet} illisible : {e}") from e
    nouveau = construire(outils, paquet, image)

    texte_carte = lire(CARTE.format(paquet=paquet))
    if texte_carte is None:
        raise ValueError(f"boards/steami.json introuvable dans arduino-steami-lib au tag {paquet}")
    try:
        carte = json.loads(texte_carte)
    except json.JSONDecodeError as e:
        raise ValueError(f"boards/steami.json de {paquet} illisible : {e}") from e
    if not isinstance(carte, dict) or not carte:
        raise ValueError(f"boards/steami.json de {paquet} n'est pas un objet JSON")
    if not texte_carte.endswith("\n"):
        texte_carte += "\n"
    carte_avant = None
    if fichier_carte.exists():
        carte_avant = json.loads(fichier_carte.read_text(encoding="utf-8"))

    # Même forme que les autres fichiers épinglés (indentation 2, saut de ligne final) :
    # Prettier l'accepte. La carte est la copie exacte du fichier de la bibliothèque.
    fichier_outils.write_text(json.dumps(nouveau, indent=2, ensure_ascii=False) + "\n",
                              encoding="utf-8")
    fichier_carte.write_text(texte_carte, encoding="utf-8")
    print(f"Image {image} : bibliothèque STeaMi {paquet}, {FICHIER_OUTILS} et {FICHIER_CARTE} écrits.")
    return {
        "paquet": paquet,
        "sans_outils": "true" if sans_outils else "false",
        "stm32duino_avant": actuel.get("stm32duino", ""),
        "stm32duino_apres": nouveau["stm32duino"],
        "carte_changee": "true" if carte != carte_avant else "false",
    }


def main(argv=None, lire=lire_gh):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    sous = parser.add_subparsers(dest="commande", required=True)
    sous.add_parser("image")
    p = sous.add_parser("plus-recente")
    p.add_argument("a")
    p.add_argument("b")
    p = sous.add_parser("ecrire")
    p.add_argument("image")
    p.add_argument("--racine", type=Path, default=Path("."))
    p.add_argument("--sortie-github", type=Path)
    args = parser.parse_args(argv)
    try:
        if args.commande == "image":
            texte = lire(STARTER)
            if texte is None:
                raise ValueError("devcontainer.json du starter introuvable")
            print(tag_image(texte))
        elif args.commande == "plus-recente":
            print("true" if plus_recente(args.a, args.b) else "false")
        else:
            sorties = ecrire(args.racine, args.image, lire)
            if args.sortie_github is not None:
                with args.sortie_github.open("a", encoding="utf-8") as f:
                    for cle, valeur in sorties.items():
                        f.write(f"{cle}={valeur}\n")
    except (ValueError, RuntimeError, OSError) as e:
        print(f"::error::{e}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
