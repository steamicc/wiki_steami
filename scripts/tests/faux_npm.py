#!/usr/bin/env python3
"""Faux `npm` pour exécuter l'étape du robot suivre-connexion.yml hors de GitHub.

État simulé par variables d'environnement :
  FAUX_NPM_VERSION  version renvoyée par `npm view <paquet>@latest version`
  FAUX_NPM_ATTEST   JSON renvoyé par `npm view <paquet>@X.Y.Z dist.attestations --json`
                    (vide : le champ est absent, npm n'écrit rien)
  FAUX_NPM_AUDIT    code de sortie de `npm audit signatures` (0 par défaut)
et note chaque appel (une ligne JSON) dans $FAUX_NPM_LOG.
`npm install --save-exact <paquet>@X.Y.Z` réécrit package.json et package-lock.json
dans le dossier courant, comme le ferait npm. Pour docusaurus-steami, il pose aussi le
service worker du paquet, au contenu $FAUX_NPM_ISOLATION."""

import json
import os
import sys

PAQUET = "@steamicc/" + os.environ["PAQUET"]


def reecrire(chemin, modifier):
    with open(chemin, encoding="utf-8") as f:
        donnees = json.load(f)
    modifier(donnees)
    with open(chemin, "w", encoding="utf-8") as f:
        json.dump(donnees, f, indent=2)
        f.write("\n")


def main():
    args = sys.argv[1:]
    with open(os.environ["FAUX_NPM_LOG"], "a", encoding="utf-8") as f:
        f.write(json.dumps(args) + "\n")
    if args[0] == "view":
        if args[1] == f"{PAQUET}@latest" and args[2] == "version":
            print(os.environ["FAUX_NPM_VERSION"])
        elif args[1].startswith(f"{PAQUET}@") and args[2] == "dist.attestations":
            if os.environ.get("FAUX_NPM_ATTEST"):
                print(os.environ["FAUX_NPM_ATTEST"])
        else:
            sys.exit(f"faux npm : view inconnu {args}")
        return
    if args[0] == "install":
        spec = args[-1]
        nom, version = spec.rsplit("@", 1)
        if (
            nom != PAQUET
            or "--save-exact" not in args
            or "--ignore-scripts" not in args
        ):
            sys.exit(f"faux npm : install inattendu {args}")

        def paquet(d):
            d["dependencies"][PAQUET] = version

        def verrou(d):
            d["packages"][""]["dependencies"][PAQUET] = version
            d["packages"][f"node_modules/{PAQUET}"]["version"] = version

        reecrire("package.json", paquet)
        reecrire("package-lock.json", verrou)
        if "FAUX_NPM_ISOLATION" in os.environ:
            dossier = f"node_modules/{PAQUET}/src/service-worker"
            os.makedirs(dossier)
            with open(f"{dossier}/isolation.js", "w", encoding="utf-8") as f:
                f.write(os.environ["FAUX_NPM_ISOLATION"])
        return
    if args[:2] == ["audit", "signatures"]:
        code = int(os.environ.get("FAUX_NPM_AUDIT", "0"))
        if code:
            sys.stderr.write(
                "npm error 1 package has an invalid or missing signature\n"
            )
        sys.exit(code)
    sys.exit(f"faux npm : commande inconnue {args}")


if __name__ == "__main__":
    main()
