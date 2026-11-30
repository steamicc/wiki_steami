"""scripts/suivre-outils-arduino.py et workflow suivre-outils-arduino.yml.

Le robot lit l'image du Codespace épinglée par le modèle de projet
(steamicc/arduino-steami-starter), la version de la bibliothèque STeaMi que
cette image embarque (ARG STEAMI_PAQUET du Dockerfile du devcontainer), puis
outils.json et boards/steami.json de la bibliothèque à ce tag. Il écrit
outils-arduino.json et carte-steami.json, que lit la page PlatformIO.

Points de vigilance couverts : tag de bibliothèque sans outils.json (versions
d'outils inchangées, pas d'échec), outils.json incomplet ou avec une plage
(échec bruyant, aucun fichier écrit), image plus ancienne que celle épinglée
(rien)."""

import contextlib
import importlib.util
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import yaml

TESTS = Path(__file__).resolve().parent
sys.path.insert(0, str(TESTS))

from test_suivre_prs_robot import Bac, ROBOT, etape, git, pr  # noqa: E402

RACINE = TESTS.parents[1]
SCRIPT = RACINE / "scripts" / "suivre-outils-arduino.py"
NOM = "suivre-outils-arduino.yml"
FLUX = RACINE / ".github" / "workflows" / NOM
NOMS_BRANCHE = RACINE / ".validate-branch-namerc.js"
FAUX_GH = TESTS / "faux_gh.py"

spec = importlib.util.spec_from_file_location("suivre_outils_arduino", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

COMPARAISON = "Compare l'image du starter à l'image épinglée"
EPINGLAGE = "Crée la branche et épingle les outils de l'image"
OUVERTURE = "Ouvre la PR"

# Copie de .devcontainer/devcontainer.json du starter (main, 2026-11-30).
DEVCONTAINER = """{
  "name": "STeaMi Arduino",
  "image": "ghcr.io/steamicc/arduino-steami-devcontainer:2026.11.28",
  "hostRequirements": { "cpus": 2 },
  "forwardPorts": [8080],
  "portsAttributes": { "8080": { "label": "Téléverser", "onAutoForward": "notify" } },
  "postStartCommand": "steami-serveur start"
}
"""

# Extrait du Dockerfile du devcontainer au tag devcontainer-2026.11.28.
DOCKERFILE = """# vérité : le workflow suivre-paquet.yml lit et met à jour cette ligne).
ARG STEAMI_PAQUET=v0.50.1
RUN git clone --depth 1 --branch "$STEAMI_PAQUET" \\
      https://github.com/steamicc/arduino-steami.git /opt/steami/libs/STeaMi
ARG STEAMI_DAPLINK_RELEASE=2026-11-29.5
ARG STEAMI_DAPLINK_SHA256=8f1da07b
"""

OUTILS = {
    "platformio-core": "6.1.19",
    "ststm32": "20.0.0",
    "framework-arduinoststm32": "4.30100.0",
    "stm32duino": "3.1.0",
    "STM32duinoBLE": "1.5.0",
    "arduino-cli": "1.6.0",
}

CARTE = """{
  "build": {
    "core": "stm32",
    "f_cpu": "64000000L",
    "mcu": "stm32wb55rg"
  },
  "frameworks": ["arduino"],
  "name": "STeaMi"
}
"""

STARTER = "repos/steamicc/arduino-steami-starter/contents/.devcontainer/devcontainer.json"


def dockerfile_au_tag(image):
    return ("repos/steamicc/arduino-steami-devcontainer/contents/.devcontainer/source/Dockerfile"
            f"?ref=devcontainer-{image}")


def outils_au_tag(paquet):
    return f"repos/steamicc/arduino-steami-lib/contents/outils.json?ref={paquet}"


def carte_au_tag(paquet):
    return f"repos/steamicc/arduino-steami-lib/contents/boards/steami.json?ref={paquet}"


def contenus(image="2026.11.28", paquet="v0.50.1", outils=OUTILS, carte=CARTE):
    """Fichiers lus par le robot dans les autres dépôts (outils=None : pas d'outils.json)."""
    c = {
        STARTER: DEVCONTAINER.replace("2026.11.28", image),
        dockerfile_au_tag(image): DOCKERFILE.replace("v0.50.1", paquet),
        carte_au_tag(paquet): carte,
    }
    if outils is not None:
        c[outils_au_tag(paquet)] = outils if isinstance(outils, str) else json.dumps(outils)
    return c


def lecteur(fichiers):
    """Remplace gh api : texte du fichier, ou None s'il est absent (404)."""
    return lambda chemin: fichiers.get(chemin)


class TestTagImage(unittest.TestCase):
    def test_devcontainer_du_starter(self):
        self.assertEqual(module.tag_image(DEVCONTAINER), "2026.11.28")

    def test_image_absente_ou_invalide(self):
        for texte in (
            '{"name": "x"}',
            '{"image": "ghcr.io/steamicc/autre-image:2026.11.28"}',
            '{"image": "ghcr.io/steamicc/arduino-steami-devcontainer:latest"}',
            '{"image": "ghcr.io/steamicc/arduino-steami-devcontainer"}',
            '{"image": "ghcr.io/steamicc/arduino-steami-devcontainer:2026-11-28"}',
        ):
            with self.subTest(texte):
                with self.assertRaises(ValueError):
                    module.tag_image(texte)


class TestPaquetDuDockerfile(unittest.TestCase):
    def test_arg_steami_paquet(self):
        self.assertEqual(module.paquet_du_dockerfile(DOCKERFILE), "v0.50.1")

    def test_absent_invalide_ou_double(self):
        for texte in (
            "FROM x\n",
            "ARG STEAMI_PAQUET=0.50.1\n",
            "ARG STEAMI_PAQUET=v0.50\n",
            "ARG STEAMI_PAQUET=v0.50.1\nARG STEAMI_PAQUET=v0.50.2\n",
        ):
            with self.subTest(texte):
                with self.assertRaises(ValueError):
                    module.paquet_du_dockerfile(texte)


class TestPlusRecente(unittest.TestCase):
    def test_comparaison_numerique(self):
        self.assertTrue(module.plus_recente("2026.11.27", "2026.11.9"))
        self.assertFalse(module.plus_recente("2026.11.9", "2026.11.27"))
        self.assertTrue(module.plus_recente("2027.01.1", "2026.12.30"))
        self.assertTrue(module.plus_recente("2026.12.1", "2026.11.30"))

    def test_egales(self):
        self.assertFalse(module.plus_recente("2026.11.28", "2026.11.28"))

    def test_format_invalide(self):
        for a, b in (("latest", "2026.11.28"), ("2026.11.28", ""), ("2026-11-28", "2026.11.27")):
            with self.subTest(a=a, b=b):
                with self.assertRaises(ValueError):
                    module.plus_recente(a, b)


class TestConstruire(unittest.TestCase):
    def test_toutes_les_cles_plus_steami_et_image(self):
        self.assertEqual(
            module.construire(dict(OUTILS), "v0.50.1", "2026.11.28"),
            {**OUTILS, "STeaMi": "v0.50.1", "image": "2026.11.28"},
        )
        self.assertEqual(
            list(module.construire(dict(OUTILS), "v0.50.1", "2026.11.28")),
            [*OUTILS, "STeaMi", "image"],
        )

    def test_cle_ajoutee_par_la_bibliotheque_recopiee(self):
        res = module.construire({**OUTILS, "nouvel-outil": "2.0.0"}, "v0.50.1", "2026.11.28")
        self.assertEqual(res["nouvel-outil"], "2.0.0")

    def test_cle_manquante_refusee(self):
        for cle in OUTILS:
            with self.subTest(cle):
                incomplet = {k: v for k, v in OUTILS.items() if k != cle}
                with self.assertRaisesRegex(ValueError, re.escape(cle)):
                    module.construire(incomplet, "v0.50.1", "2026.11.28")

    def test_plage_ou_version_inexacte_refusee(self):
        for valeur in ("^20.0.0", "~20.0.0", ">=20.0.0", "20.0", "20.0.0-beta", "", 20):
            with self.subTest(valeur):
                with self.assertRaises(ValueError):
                    module.construire({**OUTILS, "ststm32": valeur}, "v0.50.1", "2026.11.28")

    def test_paquet_ou_image_invalide_refuse(self):
        with self.assertRaises(ValueError):
            module.construire(dict(OUTILS), "0.50.1", "2026.11.28")
        with self.assertRaises(ValueError):
            module.construire(dict(OUTILS), "v0.50.1", "latest")

    def test_pas_un_objet(self):
        with self.assertRaises(ValueError):
            module.construire(["6.1.19"], "v0.50.1", "2026.11.28")


class BacEcriture:
    """Racine de wiki avec un outils-arduino.json épinglé."""

    def __init__(self, test, epingle=None, carte=None):
        self.dir = Path(tempfile.mkdtemp())
        test.addCleanup(shutil.rmtree, self.dir, True)
        self.outils = self.dir / "outils-arduino.json"
        self.carte = self.dir / "carte-steami.json"
        if epingle is None:
            epingle = {**OUTILS, "STeaMi": "v0.50.0", "image": "2026.11.27"}
        self.outils.write_text(json.dumps(epingle, indent=2) + "\n", encoding="utf-8")
        if carte is not None:
            self.carte.write_text(carte, encoding="utf-8")
        self.sortie = self.dir / "sortie.txt"

    def lancer(self, image, fichiers):
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            code = module.main(["ecrire", image, "--racine", str(self.dir),
                                "--sortie-github", str(self.sortie)], lire=lecteur(fichiers))
        sorties = {}
        if self.sortie.exists():
            for ligne in self.sortie.read_text(encoding="utf-8").splitlines():
                cle, valeur = ligne.split("=", 1)
                sorties[cle] = valeur
        return code, out.getvalue() + err.getvalue(), sorties

    def etat(self):
        return {p.name: p.read_bytes() for p in (self.outils, self.carte) if p.exists()}


class TestEcrire(unittest.TestCase):
    def test_nouvelle_image_avec_outils_json(self):
        bac = BacEcriture(self)
        nouveaux = {**OUTILS, "stm32duino": "3.2.0", "framework-arduinoststm32": "4.30200.0"}
        code, sortie, s = bac.lancer("2026.11.28", contenus(outils=nouveaux))
        self.assertEqual(code, 0, sortie)
        self.assertEqual(json.loads(bac.outils.read_text(encoding="utf-8")),
                         {**nouveaux, "STeaMi": "v0.50.1", "image": "2026.11.28"})
        # Même forme que les autres fichiers épinglés : indentation 2, saut de ligne final.
        self.assertEqual(
            bac.outils.read_text(encoding="utf-8"),
            json.dumps({**nouveaux, "STeaMi": "v0.50.1", "image": "2026.11.28"}, indent=2) + "\n",
        )
        # La carte est la copie exacte du fichier de la bibliothèque.
        self.assertEqual(bac.carte.read_text(encoding="utf-8"), CARTE)
        self.assertEqual(s["paquet"], "v0.50.1")
        self.assertEqual(s["sans_outils"], "false")
        self.assertEqual(s["stm32duino_avant"], "3.1.0")
        self.assertEqual(s["stm32duino_apres"], "3.2.0")
        self.assertEqual(s["carte_changee"], "true")

    def test_tag_de_bibliotheque_sans_outils_json(self):
        epingle = {**OUTILS, "STeaMi": "v0.50.0", "image": "2026.11.27"}
        bac = BacEcriture(self, epingle=epingle, carte=CARTE)
        code, sortie, s = bac.lancer("2026.11.28", contenus(outils=None))
        self.assertEqual(code, 0, sortie)
        self.assertIn("outils.json", sortie)
        self.assertIn("inchangées", sortie)
        self.assertNotIn("::error::", sortie)
        ecrit = json.loads(bac.outils.read_text(encoding="utf-8"))
        # Aucune version d'outil ne change ; seuls STeaMi et l'image suivent.
        self.assertEqual({k: ecrit[k] for k in OUTILS}, OUTILS)
        self.assertEqual(ecrit["STeaMi"], "v0.50.1")
        self.assertEqual(ecrit["image"], "2026.11.28")
        self.assertEqual(s["sans_outils"], "true")
        self.assertEqual(s["stm32duino_avant"], s["stm32duino_apres"])
        self.assertEqual(s["carte_changee"], "false")

    def test_outils_json_incomplet_aucun_fichier_ecrit(self):
        for cle in ("STM32duinoBLE", "arduino-cli", "ststm32"):
            with self.subTest(cle):
                bac = BacEcriture(self, carte=CARTE)
                avant = bac.etat()
                incomplet = {k: v for k, v in OUTILS.items() if k != cle}
                code, sortie, s = bac.lancer("2026.11.28", contenus(outils=incomplet))
                self.assertNotEqual(code, 0)
                self.assertIn("::error::", sortie)
                self.assertIn(cle, sortie)
                self.assertEqual(bac.etat(), avant)
                self.assertEqual(s, {})

    def test_plage_dans_outils_json_aucun_fichier_ecrit(self):
        bac = BacEcriture(self)
        avant = bac.etat()
        code, sortie, _ = bac.lancer("2026.11.28", contenus(outils={**OUTILS, "ststm32": "^20.0.0"}))
        self.assertNotEqual(code, 0)
        self.assertIn("::error::", sortie)
        self.assertEqual(bac.etat(), avant)
        self.assertFalse(bac.carte.exists())

    def test_outils_json_illisible(self):
        bac = BacEcriture(self)
        avant = bac.etat()
        code, sortie, _ = bac.lancer("2026.11.28", contenus(outils="{pas du json"))
        self.assertNotEqual(code, 0)
        self.assertIn("::error::", sortie)
        self.assertEqual(bac.etat(), avant)

    def test_carte_illisible_aucun_fichier_ecrit(self):
        bac = BacEcriture(self)
        avant = bac.etat()
        code, sortie, _ = bac.lancer("2026.11.28", contenus(carte="[1, 2]"))
        self.assertNotEqual(code, 0)
        self.assertIn("::error::", sortie)
        self.assertEqual(bac.etat(), avant)

    def test_carte_absente_ou_dockerfile_absent(self):
        for retire in (carte_au_tag("v0.50.1"), dockerfile_au_tag("2026.11.28")):
            with self.subTest(retire):
                bac = BacEcriture(self)
                avant = bac.etat()
                fichiers = contenus()
                del fichiers[retire]
                code, sortie, _ = bac.lancer("2026.11.28", fichiers)
                self.assertNotEqual(code, 0)
                self.assertIn("::error::", sortie)
                self.assertEqual(bac.etat(), avant)

    def test_image_pas_plus_recente_aucun_fichier_ecrit(self):
        for image in ("2026.11.27", "2026.11.9"):
            with self.subTest(image):
                bac = BacEcriture(self)
                avant = bac.etat()
                code, sortie, _ = bac.lancer(image, contenus(image=image))
                self.assertNotEqual(code, 0)
                self.assertEqual(bac.etat(), avant)

    def test_erreur_reseau_pas_prise_pour_un_fichier_absent(self):
        def lire(chemin):
            if chemin.endswith("outils.json?ref=v0.50.1"):
                raise RuntimeError("gh: HTTP 502")
            return contenus().get(chemin)

        bac = BacEcriture(self)
        avant = bac.etat()
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = module.main(["ecrire", "2026.11.28", "--racine", str(bac.dir)], lire=lire)
        self.assertNotEqual(code, 0)
        self.assertIn("::error::", out.getvalue())
        self.assertEqual(bac.etat(), avant)


class TestCommandes(unittest.TestCase):
    def lancer(self, *args, fichiers=None):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = module.main(list(args), lire=lecteur(fichiers or contenus()))
        return code, out.getvalue()

    def test_image_du_starter(self):
        code, sortie = self.lancer("image")
        self.assertEqual(code, 0)
        self.assertEqual(sortie.strip(), "2026.11.28")

    def test_plus_recente(self):
        self.assertEqual(self.lancer("plus-recente", "2026.11.28", "2026.11.27"), (0, "true\n"))
        self.assertEqual(self.lancer("plus-recente", "2026.11.27", "2026.11.28"), (0, "false\n"))
        code, sortie = self.lancer("plus-recente", "latest", "2026.11.28")
        self.assertNotEqual(code, 0)
        self.assertIn("::error::", sortie)


def faux_gh_dans(dossier, fichiers):
    """Répertoire bin avec un faux gh qui sert `fichiers`."""
    bin_ = dossier / "bin"
    bin_.mkdir()
    (bin_ / "gh").write_text(f'#!/bin/sh\nexec python3 "{FAUX_GH}" "$@"\n', encoding="utf-8")
    (bin_ / "gh").chmod(0o755)
    etat = dossier / "etat.json"
    etat.write_text(json.dumps({"contenus": fichiers}), encoding="utf-8")
    return {**os.environ, "PATH": f"{bin_}:{os.environ['PATH']}", "FAUX_GH": str(etat),
            "FAUX_GH_LOG": str(dossier / "journal.jsonl")}


class TestLireAvecGh(unittest.TestCase):
    """lire_gh passe par `gh api` : texte brut, None sur 404, erreur sinon."""

    def setUp(self):
        self.dir = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.dir, True)

    def test_texte_brut_et_404(self):
        env = faux_gh_dans(self.dir, {STARTER: DEVCONTAINER})
        with mock.patch.dict(os.environ, env, clear=True):
            self.assertEqual(module.lire_gh(STARTER), DEVCONTAINER)
            self.assertIsNone(module.lire_gh(outils_au_tag("v0.50.1")))
        appels = [json.loads(l) for l in (self.dir / "journal.jsonl").read_text().splitlines()]
        self.assertIn("Accept: application/vnd.github.raw", appels[0])

    def test_autre_erreur(self):
        bin_ = self.dir / "bin"
        bin_.mkdir()
        (bin_ / "gh").write_text("#!/bin/sh\necho 'gh: Bad Gateway (HTTP 502)' >&2\nexit 1\n",
                                 encoding="utf-8")
        (bin_ / "gh").chmod(0o755)
        with mock.patch.dict(os.environ, {"PATH": f"{bin_}:{os.environ['PATH']}"}):
            with self.assertRaises(RuntimeError):
                module.lire_gh(STARTER)


def flux():
    return yaml.safe_load(FLUX.read_text(encoding="utf-8"))


def regle_de_branche():
    node = shutil.which("node")
    if node is None:
        return None
    sortie = subprocess.run(
        [node, "-e", "process.stdout.write(require(process.argv[1]).pattern)", str(NOMS_BRANCHE)],
        capture_output=True, text=True, check=True,
    ).stdout
    return re.compile(sortie)


def avec_script(bac):
    (bac.travail / "scripts").mkdir(exist_ok=True)
    shutil.copy(SCRIPT, bac.travail / "scripts" / SCRIPT.name)


class TestWorkflow(unittest.TestCase):
    def test_declencheurs_et_concurrence(self):
        f = flux()
        self.assertEqual(set(f[True]), {"schedule", "workflow_dispatch"})  # « on » lu comme True
        self.assertEqual(len(f[True]["schedule"]), 1)
        self.assertEqual(f["concurrency"], {"group": "suivre-outils-arduino",
                                            "cancel-in-progress": False})
        self.assertEqual(f["jobs"]["suivre"]["if"], "github.repository == 'steamicc/wiki_steami'")
        self.assertEqual(f["permissions"], {"contents": "read"})

    def comparer(self, epinglee, image, prs=()):
        bac = Bac(self)
        avec_script(bac)
        (bac.travail / "outils-arduino.json").write_text(
            json.dumps({**OUTILS, "STeaMi": "v0.50.0", "image": epinglee}), encoding="utf-8")
        return bac.lancer(etape(NOM, COMPARAISON)["run"], {},
                          {"prs": list(prs), "contenus": contenus(image=image)})

    def test_image_plus_ancienne_ou_egale_rien(self):
        for image in ("2026.11.27", "2026.11.28"):
            with self.subTest(image):
                res, s, appels = self.comparer("2026.11.28", image)
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "false")
                self.assertFalse(any(a[0] == "pr" for a in appels))
                self.assertIn("à jour", res.stdout)

    def test_image_plus_recente_ouvre_une_pr(self):
        res, s, _ = self.comparer("2026.11.9", "2026.11.28")
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("pousser"), "true")
        self.assertEqual(s.get("ouvrir"), "true")
        self.assertEqual(s.get("actuel"), "2026.11.9")
        self.assertEqual(s.get("derniere"), "2026.11.28")
        self.assertEqual(s.get("branche"), "chore/outils-arduino-2026-11-28")

    def test_pr_fermee_pas_recommencee(self):
        res, s, _ = self.comparer("2026.11.27", "2026.11.28",
                                  [pr(5, "chore/outils-arduino-2026-11-28", etat="MERGED")])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "false")

    def test_image_illisible_echec(self):
        res, s, _ = self.comparer("2026.11.27", "latest")
        self.assertNotEqual(res.returncode, 0)
        self.assertNotEqual(s.get("nouvelle"), "true")

    def test_branche_conforme(self):
        motif = regle_de_branche()
        if motif is None:
            self.skipTest("node absent")
        self.assertRegex("chore/outils-arduino-2026-11-28", motif)

    def epingler(self, fichiers):
        bac = Bac(self)
        origine = bac.dir / "origine.git"
        git("init", "-q", "--bare", "-b", "main", str(origine), cwd=bac.dir)
        graine = bac.dir / "graine"
        git("clone", "-q", str(origine), str(graine), cwd=bac.dir)
        (graine / "scripts").mkdir()
        shutil.copy(SCRIPT, graine / "scripts" / SCRIPT.name)
        (graine / "outils-arduino.json").write_text(
            json.dumps({**OUTILS, "STeaMi": "v0.50.0", "image": "2026.11.27"}, indent=2) + "\n",
            encoding="utf-8")
        (graine / "carte-steami.json").write_text(CARTE, encoding="utf-8")
        git("add", ".", cwd=graine)
        git("commit", "-qm", "base", cwd=graine)
        git("push", "-q", "origin", "HEAD:main", cwd=graine)
        shutil.rmtree(bac.travail)
        git("clone", "-q", str(origine), str(bac.travail), cwd=bac.dir)
        env = {"DERNIERE": "2026.11.28", "BRANCHE": "chore/outils-arduino-2026-11-28",
               "RECONSTRUIRE": "", "TETE": ""}
        res, s, _ = bac.lancer(etape(NOM, EPINGLAGE)["run"], env,
                               {"prs": [], "contenus": fichiers})
        return res, s, origine

    def test_epinglage_un_commit_du_robot(self):
        nouveaux = {**OUTILS, "stm32duino": "3.2.0"}
        res, s, origine = self.epingler(contenus(outils=nouveaux))
        self.assertEqual(res.returncode, 0, res.stderr)
        branche = "chore/outils-arduino-2026-11-28"
        self.assertEqual(git("rev-parse", f"{branche}^", cwd=origine),
                         git("rev-parse", "main", cwd=origine))
        changes = git("diff", "--name-only", "main", branche, cwd=origine).splitlines()
        self.assertEqual(changes, ["outils-arduino.json"])
        self.assertEqual(git("log", "-1", "--format=%an", branche, cwd=origine), f"{ROBOT}[bot]")
        self.assertEqual(git("log", "-1", "--format=%s", branche, cwd=origine),
                         "chore(configs): outils Arduino de l'image 2026.11.28")
        self.assertEqual(s.get("stm32duino_avant"), "3.1.0")
        self.assertEqual(s.get("stm32duino_apres"), "3.2.0")
        self.assertEqual(etape(NOM, EPINGLAGE)["id"], "epinglage")

    def test_epinglage_refuse_un_outils_json_incomplet(self):
        incomplet = {k: v for k, v in OUTILS.items() if k != "arduino-cli"}
        res, _, origine = self.epingler(contenus(outils=incomplet))
        self.assertNotEqual(res.returncode, 0)
        self.assertIn("::error::", res.stdout + res.stderr)
        branches = git("branch", "--list", "chore/*", cwd=origine)
        self.assertEqual(branches, "")

    def ouvrir(self, **env):
        bac = Bac(self)
        tout = {"ACTUEL": "2026.11.27", "DERNIERE": "2026.11.28",
                "BRANCHE": "chore/outils-arduino-2026-11-28", "POUSSE": "true",
                "PAQUET": "v0.50.1", "SANS_OUTILS": "false", "STM32DUINO_AVANT": "3.1.0",
                "STM32DUINO_APRES": "3.1.0", "CARTE_CHANGEE": "false"}
        tout.update(env)
        res, s, appels = bac.lancer(etape(NOM, OUVERTURE)["run"], tout, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pr"), "99")
        creation = next(a for a in appels if a[:2] == ["pr", "create"])
        return creation, (bac.dir / "corps.md").read_text(encoding="utf-8")

    def test_titre_de_la_pr(self):
        creation, corps = self.ouvrir()
        self.assertEqual(creation[creation.index("--title") + 1],
                         "chore(configs): outils Arduino de l'image 2026.11.28")
        self.assertIn("`2026.11.28`", corps)
        self.assertIn("`v0.50.1`", corps)
        self.assertNotIn("--draft", creation)

    def test_corps_rappelle_la_capture_quand_stm32duino_change(self):
        _, corps = self.ouvrir(STM32DUINO_APRES="3.2.0")
        self.assertIn("docs/software/arduino/outils/arduino-ide.md", corps)
        self.assertIn("capture", corps)
        self.assertIn("3.2.0", corps)

    def test_corps_sans_rappel_si_stm32duino_ne_change_pas(self):
        _, corps = self.ouvrir()
        self.assertNotIn("arduino-ide.md", corps)

    def test_corps_signale_le_tag_sans_outils_json(self):
        _, corps = self.ouvrir(SANS_OUTILS="true")
        self.assertIn("outils.json", corps)
        self.assertIn("inchangées", corps)

    def test_corps_signale_la_carte_changee(self):
        _, corps = self.ouvrir(CARTE_CHANGEE="true")
        self.assertIn("carte-steami.json", corps)

    def test_corps_d_une_branche_preparee_par_une_execution_precedente(self):
        _, corps = self.ouvrir(POUSSE="false", PAQUET="", STM32DUINO_AVANT="",
                               STM32DUINO_APRES="", CARTE_CHANGEE="", SANS_OUTILS="")
        self.assertIn("exécution précédente", corps)
        # Le rappel de capture reste présent : le diff seul le dit.
        self.assertIn("arduino-ide.md", corps)

    def test_ouverture_lit_les_sorties_de_l_epinglage(self):
        env = etape(NOM, OUVERTURE)["env"]
        self.assertEqual(env["STM32DUINO_AVANT"], "${{ steps.epinglage.outputs.stm32duino_avant }}")
        self.assertEqual(env["STM32DUINO_APRES"], "${{ steps.epinglage.outputs.stm32duino_apres }}")
        self.assertEqual(env["SANS_OUTILS"], "${{ steps.epinglage.outputs.sans_outils }}")
        self.assertEqual(env["CARTE_CHANGEE"], "${{ steps.epinglage.outputs.carte_changee }}")
        self.assertEqual(env["PAQUET"], "${{ steps.epinglage.outputs.paquet }}")
        self.assertEqual(env["POUSSE"], "${{ steps.comparaison.outputs.pousser }}")


class TestFichiersDuWiki(unittest.TestCase):
    """outils-arduino.json, carte-steami.json et la page PlatformIO qui les lit."""

    PAGE = RACINE / "docs" / "software" / "arduino" / "outils" / "platformio.md"

    def test_outils_arduino_json_complet(self):
        outils = json.loads((RACINE / "outils-arduino.json").read_text(encoding="utf-8"))
        self.assertEqual(list(outils), [*OUTILS, "STeaMi", "image"])
        # Les mêmes contrôles que ceux du robot : versions exactes, tag, image.
        self.assertEqual(module.construire(outils, outils["STeaMi"], outils["image"]), outils)

    def test_carte_steami_json(self):
        carte = json.loads((RACINE / "carte-steami.json").read_text(encoding="utf-8"))
        self.assertEqual(carte["name"], "STeaMi")
        self.assertIn("f_cpu", carte["build"])

    def test_page_lit_les_deux_fichiers(self):
        page = self.PAGE.read_text(encoding="utf-8")
        self.assertIn("import outils from '@site/outils-arduino.json';", page)
        self.assertIn("import carte from '@site/carte-steami.json';", page)
        self.assertIn("arduino-steami.git#${outils.STeaMi}", page)
        self.assertIn('<CodeBlock language="json">{JSON.stringify(carte, null, 2)}</CodeBlock>',
                      page)
        self.assertNotRegex(page, r"arduino-steami\.git#v[0-9]")
        self.assertIn("https://github.com/steamicc/arduino-steami-lib/blob/", page)

    def test_robot_des_exemples_ne_touche_plus_la_page(self):
        texte = (RACINE / ".github" / "workflows" / "suivre-exemples-arduino.yml").read_text(
            encoding="utf-8")
        self.assertNotIn("platformio.md", texte)
        self.assertNotIn("sed -i", texte)

    def test_controle_dans_le_build(self):
        build = yaml.safe_load((RACINE / ".github" / "workflows" / "build.yml").read_text(
            encoding="utf-8"))
        runs = [e.get("run", "") for e in build["jobs"]["build"]["steps"]]
        self.assertIn("python3 scripts/check-versions-outils.py docs", runs)


if __name__ == "__main__":
    unittest.main()
