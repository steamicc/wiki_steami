#!/usr/bin/env python3
"""Faux `curl` pour tester scripts/verifier-liens-exclus.py sans réseau.

Lit les réponses simulées dans le fichier JSON $FAUX_CURL :
  {"<url>": [réponse, ...]} où une réponse est un code HTTP final (200, 404…)
  ou {"code": 0, "erreur": "..."} pour une requête sans réponse (délai
  dépassé, erreur réseau). Les réponses d'une URL sont lues dans l'ordre des
  appels ; la dernière se répète.
et note chaque appel (une ligne JSON par appel) dans $FAUX_CURL_LOG.
Comme `curl -w '%{http_code}'`, écrit le code sur la sortie standard (000
sans réponse, avec le message d'erreur et la sortie 28).
"""

import json
import os
import sys


def main():
    args = sys.argv[1:]
    reponses = json.loads(open(os.environ["FAUX_CURL"], encoding="utf-8").read())
    journal = os.environ["FAUX_CURL_LOG"]
    appels = []
    if os.path.exists(journal):
        appels = [json.loads(l) for l in open(journal, encoding="utf-8") if l.strip()]
    with open(journal, "a", encoding="utf-8") as f:
        f.write(json.dumps(args) + "\n")
    url = args[-1]
    if url not in reponses:
        sys.exit(f"faux curl : URL inconnue {url}")
    deja = sum(1 for a in appels if a[-1] == url)
    liste = reponses[url]
    reponse = liste[min(deja, len(liste) - 1)]
    if isinstance(reponse, int):
        reponse = {"code": reponse}
    if reponse["code"] == 0:
        sys.stdout.write("000")
        sys.stderr.write(f"curl: (28) {reponse.get('erreur', 'Operation timed out')}\n")
        sys.exit(28)
    sys.stdout.write(str(reponse["code"]))


if __name__ == "__main__":
    main()
