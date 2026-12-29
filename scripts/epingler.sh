#!/bin/bash
# Ce que le wiki fait de plus que changer un numéro de version, pour chaque source de
# .github/epinglages.json. Lancé par le moteur d'épinglage (steamicc/epinglages) une fois
# la version écrite, avec dans l'environnement :
#   EPINGLAGE_VERSION : version à épingler ;
#   EPINGLAGE_FICHIER : archive de la release, déjà téléchargée et vérifiée ;
#   EPINGLAGE_NOTE    : fichier dont le texte est ajouté à la PR.
# Un code de sortie non nul laisse la source à son ancienne version et ouvre une issue avec la
# sortie de cette commande ; les autres sources continuent.
set -euo pipefail

OUTILS=node_modules/@steamicc/docusaurus-steami/src/outils
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

cloner() { # <dépôt> <tag> <dossier>
  git -c advice.detachedHead=false clone --depth 1 --quiet --branch "$2" \
    "https://github.com/steamicc/$1.git" "$3"
}

# valeur <clé> : ce que le script a écrit dans son fichier de sorties.
valeur() { sed -n "s/^$1=//p" "$TMP/sorties"; }

noter_attente() { # <liste où les nouveaux exemples attendent leur page>
  local ajoutes
  ajoutes=$(valeur ajoutes)
  [ -z "$ajoutes" ] || echo "Nouveaux exemples à documenter, ajoutés à \`$1\` : $ajoutes." >> "$EPINGLAGE_NOTE"
}

case "${1:-}" in
  paquets)
    # Le site doit servir lui-même le service worker du paquet.
    cp node_modules/@steamicc/docusaurus-steami/src/service-worker/isolation.js static/isolation.js
    ;;
  micropython)
    cloner micropython-steami-lib "$EPINGLAGE_VERSION" "$TMP/lib"
    nouveaux=$(python3 scripts/check-micropython-blocks.py --non-listes --lib "$TMP/lib/lib")
    [ -z "$nouveaux" ] || {
      echo "Exemples qui modifient la carte durablement, absents de \`scripts/micropython-exemples-destructifs.txt\` (ils ne bloquent pas la fusion) :"
      echo
      while read -r ligne; do echo "- $ligne"; done <<<"$nouveaux"
    } >> "$EPINGLAGE_NOTE"
    ;;
  exemples-arduino)
    unzip -p "$EPINGLAGE_FICHIER" index.json > "$TMP/index.json"
    python3 scripts/completer-attente-arduino.py --index "$TMP/index.json" --sortie-github "$TMP/sorties"
    noter_attente scripts/exemples-arduino-a-documenter.txt
    ;;
  croquis-sample)
    cloner arduino-steami-sample "$EPINGLAGE_VERSION" "$TMP/sample"
    python3 scripts/convertir-croquis.py "$TMP/sample" --sortie-github "$TMP/sorties"
    differents=$(valeur differents)
    if [ -n "$differents" ]; then
      echo "Croquis publiés différents du bloc écrit dans la page du wiki : $differents." >&2
      echo "Les inclure perdrait la version de la page. Reporter la bonne version dans arduino-steami-sample, ou remplacer le bloc de la page." >&2
      exit 1
    fi
    convertis=$(valeur convertis)
    [ -z "$convertis" ] || echo "Croquis écrits en ligne remplacés par celui du sample : $convertis." >> "$EPINGLAGE_NOTE"
    unzip -p "$EPINGLAGE_FICHIER" index.json > "$TMP/index.json"
    python3 scripts/completer-attente-arduino.py --source sample --index "$TMP/index.json" \
      --sortie-github "$TMP/sorties"
    noter_attente scripts/exemples-arduino-sample-a-documenter.txt
    ;;
  programmes-sample)
    # Les blocs des pages sont dessinés avec les outils de steamicc/interfaces, au commit que
    # l'archive du sample épingle.
    bash "$OUTILS/fetch-micropython-sample.sh"
    commit=$(jq -r .commit .external/micropython-steami-sample/interfaces.json)
    [[ "$commit" =~ ^[0-9a-f]{40}$ ]] || { echo "interfaces.json : commit « $commit » invalide" >&2; exit 1; }
    rm -rf .external/interfaces
    git init --quiet .external/interfaces
    git -C .external/interfaces fetch --quiet --depth 1 https://github.com/steamicc/interfaces.git "$commit"
    git -C .external/interfaces -c advice.detachedHead=false checkout --quiet FETCH_HEAD
    rm -f blocs-echecs.md
    bash "$OUTILS/blocs/generer.sh" .external/interfaces >&2
    if [ -f blocs-echecs.md ] && grep -q '^- ' blocs-echecs.md; then
      cat blocs-echecs.md >&2
      exit 1
    fi
    ;;
  outils-arduino-verifier)
    jq -n --arg a "$(jq -r .image outils-arduino.json)" \
      --arg n "$(python3 scripts/suivre-outils-arduino.py image)" '{ancienne: $a, nouvelle: $n}'
    ;;
  outils-arduino)
    python3 scripts/suivre-outils-arduino.py ecrire "$EPINGLAGE_VERSION"
    ;;
  *)
    echo "Usage : epingler.sh <source de .github/epinglages.json>" >&2
    exit 2
    ;;
esac
