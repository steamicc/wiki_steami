"""PR des robots suivre-exemples-arduino.yml, suivre-croquis-sample.yml,
suivre-micropython.yml, suivre-daplink.yml, suivre-easyflash.yml et
suivre-outils-arduino.yml :
fermeture des PR dépassées, reconstruction d'une PR en conflit avec main, et,
pour les exemples Arduino, liste d'attente complétée (la page PlatformIO
n'est plus réécrite : sa version de bibliothèque vient de outils-arduino.json).

Les étapes sont exécutées pour de vrai (bash), avec un faux `gh`
(faux_gh.py) qui simule les PR du dépôt et note chaque appel."""

import hashlib
import json
import os
import shutil
import stat
import subprocess
import tempfile
import unittest
import zipfile
from pathlib import Path

import yaml

RACINE = Path(__file__).resolve().parents[2]
FLUX = RACINE / ".github" / "workflows"
FAUX_GH = Path(__file__).resolve().parent / "faux_gh.py"
ROBOT = "semantic-release-updater"
# Les outils que les robots lancent depuis le paquet commun aux deux wikis.
OUTILS_DU_PAQUET = "node_modules/@steamicc/docusaurus-steami/src/outils"
# Contenu écrit par le faux curl quand aucun fichier n'est fourni.
TELECHARGE = b"archive"

# Ce qui change d'un robot à l'autre.
ROBOTS = {
    "suivre-exemples-arduino.yml": {
        "prefixe": "chore/exemples-arduino-",
        "fichier": "exemples-arduino.json",
        "cle": "version",
        "epinglee": "v0.1.0",
        "derniere": "v0.3.0",
        "suffixe": "v0-3-0",
        "asset": "steami-exemples-v0.3.0.zip",
        "sortie_asset": "archive",
        "epinglage": "Crée la branche et épingle la nouvelle archive",
        "fermeture": "Ferme les PR des releases dépassées",
        "fermeture_a_jour": "Ferme les PR des releases dépassées (release déjà épinglée)",
    },
    "suivre-croquis-sample.yml": {
        "prefixe": "chore/croquis-sample-",
        "fichier": "exemples-arduino-sample.json",
        "cle": "version",
        "epinglee": "v0.1.0",
        "derniere": "v0.3.0",
        "suffixe": "v0-3-0",
        "asset": "steami-exemples-v0.3.0.zip",
        "sortie_asset": "archive",
        "epinglage": "Crée la branche et épingle la nouvelle archive",
        "fermeture": "Ferme les PR des releases dépassées",
        "fermeture_a_jour": "Ferme les PR des releases dépassées (release déjà épinglée)",
    },
    "suivre-programmes-sample.yml": {
        "prefixe": "chore/programmes-sample-",
        "fichier": "exemples-micropython-sample.json",
        "cle": "version",
        "epinglee": "v0.1.0",
        "derniere": "v0.3.0",
        "suffixe": "v0-3-0",
        "asset": "steami-micropython-exemples-v0.3.0.zip",
        "sortie_asset": "archive",
        "epinglage": "Crée la branche et épingle la nouvelle archive",
        # Les blocs sont régénérés entre l'épinglage et le commit : le commit
        # et la poussée sont une étape à part.
        "poussee": "Commite et pousse la branche",
        "fermeture": "Ferme les PR des releases dépassées",
        "fermeture_a_jour": "Ferme les PR des releases dépassées (release déjà épinglée)",
    },
    "suivre-micropython.yml": {
        "prefixe": "chore/micropython-",
        "fichier": "micropython.json",
        "cle": "version",
        "epinglee": "v0.1.0",
        "derniere": "v0.3.0",
        "suffixe": "v0-3-0",
        "asset": "steami-micropython-firmware-v0.3.0.bin",
        "sortie_asset": "binaire",
        "epinglage": "Crée la branche et épingle le nouveau firmware",
        "fermeture": "Ferme les PR des versions dépassées",
        "fermeture_a_jour": "Ferme les PR des versions dépassées (version déjà épinglée)",
    },
    "suivre-daplink.yml": {
        "prefixe": "chore/daplink-",
        "fichier": "daplink.json",
        "cle": "release",
        "epinglee": "2026-11-01.1",
        "derniere": "2026-11-25.3",
        "suffixe": "2026-11-25-3",
        "asset": "stm32f103xb_steami32_if_crc.bin",
        "sortie_asset": "binaire",
        "epinglage": "Crée la branche et épingle le nouveau firmware",
        "fermeture": "Ferme les PR des releases dépassées",
        "fermeture_a_jour": None,
    },
    # Rien de téléchargé ni d'empreinte : le robot exige seulement les archives
    # xpack Linux et Windows de la release (« assets »).
    "suivre-easyflash.yml": {
        "prefixe": "chore/easyflash-",
        "fichier": "easyflash.json",
        "cle": "release",
        "epinglee": "v1.4.1",
        "derniere": "v1.4.2",
        "suffixe": "v1-4-2",
        "asset": None,
        "sortie_asset": None,
        "assets": ["easy_flash_daplink-v1.4.2-xpack-ubuntu-22.04.zip",
                   "easy_flash_daplink-v1.4.2-xpack-ubuntu-24.04.zip",
                   "easy_flash_daplink-v1.4.2-xpack-windows.zip"],
        "epinglage": "Crée la branche et épingle la nouvelle release",
        "fermeture": "Ferme les PR des releases dépassées",
        "fermeture_a_jour": None,
        "titre": "chore(configs): épingler DapLink-EasyFlash",
        "check": "build",
    },
    # Pas de release ni de fichier téléchargé : le robot lit l'image du starter,
    # le Dockerfile du devcontainer et la bibliothèque (faux gh, « contenus »).
    "suivre-outils-arduino.yml": {
        "prefixe": "chore/outils-arduino-",
        "fichier": "outils-arduino.json",
        "cle": "image",
        "epinglee": "2026.11.1",
        "derniere": "2026.11.28",
        "suffixe": "2026-11-28",
        # Valeur épinglée par main dans le dépôt en conflit : une image valide.
        "autre": "2026.11.15",
        "asset": None,
        "sortie_asset": None,
        "comparaison": "Compare l'image du starter à l'image épinglée",
        "epinglage": "Crée la branche et épingle les outils de l'image",
        "fermeture": "Ferme les PR des images dépassées",
        "fermeture_a_jour": None,
        "titre": "chore(configs): outils Arduino de l'image",
        "check": "build",
        "scripts": ["suivre-outils-arduino.py"],
        "contenus": lambda robot: {
            "repos/steamicc/arduino-steami-starter/contents/.devcontainer/devcontainer.json":
                json.dumps({"image": "ghcr.io/steamicc/arduino-steami-devcontainer:"
                                     + robot["derniere"]}),
            "repos/steamicc/arduino-steami-devcontainer/contents/.devcontainer/source/Dockerfile"
            f"?ref=devcontainer-{robot['derniere']}": "ARG STEAMI_PAQUET=v0.50.1\n",
            "repos/steamicc/arduino-steami-lib/contents/outils.json?ref=v0.50.1": json.dumps({
                "platformio-core": "6.1.19", "ststm32": "20.0.0",
                "framework-arduinoststm32": "4.30100.0", "stm32duino": "3.1.0",
                "STM32duinoBLE": "1.5.0", "arduino-cli": "1.6.0"}),
            "repos/steamicc/arduino-steami-lib/contents/boards/steami.json?ref=v0.50.1":
                '{"name": "STeaMi"}\n',
        },
    },
}
COMPARAISON = "Compare la dernière release à la version épinglée"
# Le robot du sample clone arduino-steami-sample pendant l'épinglage (réseau) :
# son étape d'épinglage n'est pas exécutée ici (voir test_croquis_en_ligne).
SANS_RESEAU = [n for n in ROBOTS if n != "suivre-croquis-sample.yml"]
RECONSTRUCTION = "Signale la reconstruction de la branche"


def etapes(nom):
    return yaml.safe_load((FLUX / nom).read_text(encoding="utf-8"))["jobs"]["suivre"]["steps"]


def etape(nom, titre):
    for e in etapes(nom):
        if e.get("name") == titre:
            return e
    raise AssertionError(f"{nom} : étape « {titre} » introuvable")


def code(nom):
    """Scripts (run) et conditions (if), sans les lignes de commentaire."""
    morceaux = []
    for e in etapes(nom):
        morceaux.append(str(e.get("if", "")))
        for ligne in e.get("run", "").splitlines():
            if not ligne.lstrip().startswith("#"):
                morceaux.append(ligne)
    return "\n".join(morceaux)


def executable(chemin, contenu):
    chemin.write_text(contenu, encoding="utf-8")
    chemin.chmod(chemin.stat().st_mode | stat.S_IEXEC)


def pr(numero, branche, auteur=f"app/{ROBOT}", etat="OPEN", fork=False, mergeable="MERGEABLE",
       commits=None, brouillon=False, fusion_auto=True):
    if commits is None:
        commits = [f"{ROBOT}[bot]"]
    return {
        "number": numero,
        "state": etat,
        "headRefName": branche,
        "isCrossRepository": fork,
        "author": {"login": auteur},
        "mergeable": mergeable,
        "headRefOid": f"tete{numero}",
        "isDraft": brouillon,
        "autoMergeRequest": {"mergeMethod": "SQUASH"} if fusion_auto else None,
        "commits": [{"sha": f"c{numero}{i}", "author": {"login": a} if a else None}
                    for i, a in enumerate(commits)],
    }


class Bac:
    """Répertoire de travail, faux gh/sleep/curl et exécution d'une étape."""

    def __init__(self, test):
        self.dir = Path(tempfile.mkdtemp())
        test.addCleanup(shutil.rmtree, self.dir, True)
        self.bin = self.dir / "bin"
        self.bin.mkdir()
        self.travail = self.dir / "travail"
        self.travail.mkdir()
        executable(self.bin / "gh", f'#!/bin/sh\nexec python3 "{FAUX_GH}" "$@"\n')
        executable(self.bin / "sleep", "#!/bin/sh\nexit 0\n")
        # curl -fL ... -o <fichier> <url> : copie $FAUX_TELECHARGEMENT s'il est
        # donné, sinon écrit un contenu fixe.
        executable(self.bin / "curl", '#!/bin/sh\nwhile [ "$1" != "-o" ]; do shift; done\n'
                                      'if [ -n "$FAUX_TELECHARGEMENT" ]; then\n'
                                      '  cp "$FAUX_TELECHARGEMENT" "$2"\n'
                                      'else\n'
                                      '  printf archive > "$2"\n'
                                      'fi\n')
        self.etat = self.dir / "etat.json"
        self.journal = self.dir / "journal.jsonl"
        self.sortie = self.dir / "sortie.txt"

    def lancer(self, script, env, etat):
        self.etat.write_text(json.dumps(etat), encoding="utf-8")
        self.sortie.write_text("", encoding="utf-8")
        if self.journal.exists():
            self.journal.unlink()
        vide = self.dir / "gitconfig"
        vide.write_text("", encoding="utf-8")
        tout = {
            "PATH": f"{self.bin}:{os.environ['PATH']}",
            "HOME": str(self.dir),
            "GIT_CONFIG_GLOBAL": str(vide),
            "GIT_CONFIG_NOSYSTEM": "1",
            "FAUX_GH": str(self.etat),
            "FAUX_GH_LOG": str(self.journal),
            "GITHUB_OUTPUT": str(self.sortie),
            "GITHUB_REPOSITORY": "steamicc/wiki_steami",
            "RUNNER_TEMP": str(self.dir),
            "GH_TOKEN": "jeton",
            "APP_SLUG": ROBOT,
        }
        tout.update(env)
        res = subprocess.run(["bash", "-e", "-c", script], cwd=self.travail, env=tout,
                             capture_output=True, text=True)
        sorties = {}
        for ligne in self.sortie.read_text(encoding="utf-8").splitlines():
            if "=" in ligne:
                cle, valeur = ligne.split("=", 1)
                sorties[cle] = valeur
        appels = []
        if self.journal.exists():
            appels = [json.loads(l) for l in self.journal.read_text(encoding="utf-8").splitlines()]
        return res, sorties, appels


def release(robot):
    if "assets" in robot:
        return {"tag_name": robot["derniere"], "assets": [{"name": n} for n in robot["assets"]]}
    return {"tag_name": robot["derniere"], "assets": [{"name": robot["asset"], "digest": "sha256:abc"}]}


def etat_amont(robot):
    """Fichiers des autres dépôts lus par le robot (faux gh, « contenus »)."""
    return {"contenus": robot["contenus"](robot)} if "contenus" in robot else {}


def copier_scripts(robot, dossier):
    """Scripts du wiki que les étapes du robot lancent (python3 scripts/...)."""
    for script in robot.get("scripts", []):
        (dossier / "scripts").mkdir(exist_ok=True)
        shutil.copy(RACINE / "scripts" / script, dossier / "scripts" / script)


class TestComparaison(unittest.TestCase):
    """Étape « Compare la dernière release à la version épinglée » : PR déjà ouverte."""

    def comparer(self, nom, prs, epinglee=None, derniere=None):
        robot = dict(ROBOTS[nom])
        robot["epinglee"] = epinglee or robot["epinglee"]
        robot["derniere"] = derniere or robot["derniere"]
        bac = Bac(self)
        (bac.travail / robot["fichier"]).write_text(
            json.dumps({robot["cle"]: robot["epinglee"], "sha256": "x"}), encoding="utf-8")
        copier_scripts(robot, bac.travail)
        script = etape(nom, robot.get("comparaison", COMPARAISON))["run"]
        return bac.lancer(script, {}, {"release": release(robot), "prs": prs, **etat_amont(robot)})

    def test_pr_du_robot_en_conflit_reconstruite_depuis_main(self):
        for nom, robot in ROBOTS.items():
            with self.subTest(nom):
                branche = robot["prefixe"] + robot["suffixe"]
                res, s, _ = self.comparer(nom, [pr(20, branche, mergeable=["UNKNOWN", "CONFLICTING"])])
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "true")
                self.assertEqual(s.get("pousser"), "true")
                self.assertEqual(s.get("ouvrir"), "false")
                self.assertEqual(s.get("reconstruire"), "true")
                self.assertEqual(s.get("tete"), "tete20")
                self.assertEqual(s.get("pr"), "20")
                self.assertEqual(s.get("branche"), branche)
                self.assertEqual(s.get("derniere"), robot["derniere"])
                self.assertEqual(s.get("actuel"), robot["epinglee"])
                if robot["asset"] is not None:
                    self.assertEqual(s.get(robot["sortie_asset"]), robot["asset"])
                    self.assertEqual(s.get("empreinte"), "sha256:abc")
                self.assertIn("::warning::", res.stdout)

    def test_pr_en_conflit_avec_un_commit_humain_laissee_aux_humains(self):
        for nom, robot in ROBOTS.items():
            for etranger in ("nedseb", None):
                with self.subTest(nom, auteur=etranger):
                    branche = robot["prefixe"] + robot["suffixe"]
                    res, s, _ = self.comparer(nom, [pr(20, branche, mergeable="CONFLICTING",
                                                       commits=[f"{ROBOT}[bot]", etranger])])
                    self.assertEqual(res.returncode, 0, res.stderr)
                    self.assertEqual(s.get("pousser"), "false")
                    self.assertNotEqual(s.get("reconstruire"), "true")
                    self.assertEqual(s.get("pr"), "20")
                    self.assertEqual(s.get("branche"), branche)
                    self.assertIn("::warning::", res.stdout)
                    self.assertIn("à la main", res.stdout)

    def test_pr_sans_conflit_reprise_telle_quelle(self):
        for nom, robot in ROBOTS.items():
            with self.subTest(nom):
                branche = robot["prefixe"] + robot["suffixe"]
                res, s, appels = self.comparer(nom, [pr(20, branche)])
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("pousser"), "false")
                self.assertEqual(s.get("ouvrir"), "false")
                self.assertEqual(s.get("pr"), "20")
                self.assertEqual(s.get("branche"), branche)
                self.assertNotEqual(s.get("reconstruire"), "true")
                self.assertFalse(any(a[0] == "api" and a[1].endswith("/commits") for a in appels))

    def test_release_deja_epinglee_signalee(self):
        for nom, robot in ROBOTS.items():
            if robot["fermeture_a_jour"] is None:
                continue
            with self.subTest(nom):
                res, s, _ = self.comparer(nom, [], epinglee=robot["derniere"])
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "false")
                self.assertEqual(s.get("a_jour"), "true")
                self.assertEqual(s.get("epinglee"), robot["derniere"])


class TestFermeture(unittest.TestCase):
    """Fermeture des PR dépassées : App, même dépôt, préfixe, pas la branche courante ;
    branche gardée si elle porte un commit ajouté à la main."""

    def prs(self, prefixe):
        return [
            pr(10, f"{prefixe}v0-2-0"),                                   # fermée, branche supprimée
            pr(11, f"{prefixe}courante"),                                 # la PR courante
            pr(12, f"{prefixe}v0-1-9", auteur="nedseb"),                  # humaine
            pr(13, f"{prefixe}v0-1-8", fork=True),                        # fork
            pr(14, "chore/autre-robot-v9-9-9"),                           # autre robot
            pr(15, f"{prefixe}v0-1-7", etat="CLOSED"),                    # déjà fermée
            pr(16, f"{prefixe}v0-1-6", auteur=f"{ROBOT}[bot]",
               commits=[f"{ROBOT}[bot]", "nedseb"]),                      # commit humain
        ]

    def fermetures(self, appels):
        return [a for a in appels if a[:2] == ["pr", "close"]]

    def test_ferme_les_pr_depassees_du_robot_seulement(self):
        for nom, robot in ROBOTS.items():
            prefixe = robot["prefixe"]
            with self.subTest(nom):
                bac = Bac(self)
                script = etape(nom, robot["fermeture"])["run"]
                res, _, appels = bac.lancer(script, {"PR": "11", "BRANCHE": f"{prefixe}courante"},
                                            {"prs": self.prs(prefixe)})
                self.assertEqual(res.returncode, 0, res.stderr)
                f = self.fermetures(appels)
                self.assertEqual([a[2] for a in f], ["10", "16"])
                self.assertEqual(f[0], ["pr", "close", "10", "--delete-branch",
                                        "--comment", "Superseded by #11."])
                # Commits ajoutés à la main : la branche est gardée.
                self.assertNotIn("--delete-branch", f[1])
                self.assertTrue(f[1][f[1].index("--comment") + 1].startswith("Superseded by #11."))
                self.assertIn("::warning::", res.stdout)
                self.assertFalse(any("--author" in a for a in appels))

    def test_ferme_tout_si_la_release_est_deja_epinglee(self):
        for nom, robot in ROBOTS.items():
            if robot["fermeture_a_jour"] is None:
                continue
            with self.subTest(nom):
                bac = Bac(self)
                script = etape(nom, robot["fermeture_a_jour"])["run"]
                res, _, appels = bac.lancer(script, {"EPINGLEE": "v0.3.0"},
                                            {"prs": self.prs(robot["prefixe"])})
                self.assertEqual(res.returncode, 0, res.stderr)
                f = self.fermetures(appels)
                self.assertEqual([a[2] for a in f], ["10", "11", "16"])
                self.assertEqual(f[0], ["pr", "close", "10", "--delete-branch", "--comment",
                                        "Superseded: v0.3.0 is already pinned."])
                self.assertNotIn("--delete-branch", f[2])
                self.assertIn("::warning::", res.stdout)

    def test_titre_et_check_exige(self):
        for nom, robot in ROBOTS.items():
            if "titre" not in robot:
                continue
            with self.subTest(nom):
                self.assertIn(f'--title "{robot["titre"]} $DERNIERE"', etape(nom, "Ouvre la PR")["run"])
                self.assertTrue(etape(nom, "Active la fusion automatique")["run"].strip()
                                .endswith(f'"$APP_SLUG" {robot["check"]}'))

    def test_conditions_des_etapes(self):
        for nom, robot in ROBOTS.items():
            with self.subTest(nom):
                self.assertEqual(etape(nom, robot["fermeture"])["if"],
                                 "steps.comparaison.outputs.nouvelle == 'true'")
                if robot["fermeture_a_jour"] is not None:
                    self.assertEqual(etape(nom, robot["fermeture_a_jour"])["if"],
                                     "steps.comparaison.outputs.a_jour == 'true'")
                env = etape(nom, robot["fermeture"])["env"]
                self.assertEqual(env["PR"], "${{ steps.ouverture.outputs.pr || steps.comparaison.outputs.pr }}")
                self.assertEqual(env["BRANCHE"], "${{ steps.comparaison.outputs.branche }}")

    def test_avant_la_fusion_automatique(self):
        for nom, robot in ROBOTS.items():
            with self.subTest(nom):
                titres = [e.get("name") for e in etapes(nom)]
                fusion = titres.index("Active la fusion automatique")
                self.assertLess(titres.index(robot["fermeture"]), fusion)
                self.assertLess(titres.index(RECONSTRUCTION), fusion)


def git(*args, cwd):
    env = {**os.environ, "GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1",
           "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t", "GIT_COMMITTER_NAME": "t",
           "GIT_COMMITTER_EMAIL": "t@t"}
    return subprocess.run(["git", *args], cwd=cwd, env=env, capture_output=True, text=True,
                          check=True).stdout.strip()


PLATFORMIO = "docs/software/arduino/outils/platformio.md"
ATTENTE = "scripts/exemples-arduino-a-documenter.txt"


def page_platformio(version):
    return ("### platformio.ini\n\n```ini\nlib_deps =\n"
            f"  https://github.com/steamicc/arduino-steami.git#{version}\n```\n\n"
            "Texte qui ne change pas : arduino-steami-lib.\n")


def graine_exemples(graine, attente="G/Attente\n"):
    """Fichiers du wiki que lit l'épinglage des exemples Arduino."""
    for script in ("check-arduino-examples.py", "completer-attente-arduino.py"):
        (graine / "scripts").mkdir(exist_ok=True)
        shutil.copy(RACINE / "scripts" / script, graine / "scripts" / script)
    (graine / ATTENTE).write_text(attente, encoding="utf-8")
    exemples = graine / "docs" / "software" / "arduino" / "exemples"
    exemples.mkdir(parents=True)
    (exemples / "g.md").write_text('## Doc {#doc}\n\n<EssayerExemple id="G/Doc" />\n',
                                   encoding="utf-8")
    (graine / PLATFORMIO).parent.mkdir(parents=True, exist_ok=True)
    (graine / PLATFORMIO).write_text(page_platformio("v0.1.0"), encoding="utf-8")


def graine_blocs(graine):
    """Produits des blocs du wiki (static/blocs/), régénérés par suivre-programmes-sample.yml."""
    blocs = graine / "static" / "blocs"
    blocs.mkdir(parents=True)
    (blocs / "blocs.json").write_text("{}\n", encoding="utf-8")


def archive_exemples(dossier, ids, version="v0.3.0"):
    chemin = dossier / "archive.zip"
    with zipfile.ZipFile(chemin, "w") as z:
        z.writestr("index.json", json.dumps(
            {"version": version, "exemples": [{"id": i, "bin": f"{i}.bin"} for i in ids]}))
        for i in ids:
            z.writestr(f"{i}.bin", "bin")
    return chemin


class TestReconstruction(unittest.TestCase):
    """Branche d'une PR en conflit reconstruite depuis main, poussée avec un bail."""

    def depot(self, bac, nom, branche):
        """origin : main en conflit avec la branche du robot ; travail : clone de main."""
        robot = ROBOTS[nom]
        fichier, cle = robot["fichier"], robot["cle"]
        origine = bac.dir / "origine.git"
        git("init", "-q", "--bare", "-b", "main", str(origine), cwd=bac.dir)
        graine = bac.dir / "graine"
        git("clone", "-q", str(origine), str(graine), cwd=bac.dir)
        (graine / fichier).write_text(json.dumps({cle: robot["epinglee"]}) + "\n", encoding="utf-8")
        if nom == "suivre-exemples-arduino.yml":
            graine_exemples(graine)
        if "poussee" in robot:
            graine_blocs(graine)
        copier_scripts(robot, graine)
        git("add", ".", cwd=graine)
        git("commit", "-qm", "base", cwd=graine)
        git("push", "-q", "origin", "HEAD:main", cwd=graine)
        git("switch", "-qc", branche, cwd=graine)
        (graine / fichier).write_text(json.dumps({cle: robot["derniere"]}) + "\n", encoding="utf-8")
        git("commit", "-qam", "robot", cwd=graine)
        git("push", "-q", "origin", branche, cwd=graine)
        git("switch", "-q", "main", cwd=graine)
        (graine / fichier).write_text(json.dumps({cle: robot.get("autre", "autre")}) + "\n",
                                      encoding="utf-8")
        git("commit", "-qam", "autre epinglage", cwd=graine)
        git("push", "-q", "origin", "main", cwd=graine)
        shutil.rmtree(bac.travail)
        git("clone", "-q", str(origine), str(bac.travail), cwd=bac.dir)
        return origine, git("rev-parse", f"origin/{branche}", cwd=bac.travail)

    def pousser(self, nom, tete):
        robot = ROBOTS[nom]
        branche = robot["prefixe"] + robot["suffixe"]
        bac = Bac(self)
        origine, ancienne = self.depot(bac, nom, branche)
        script = etape(nom, robot["epinglage"])["run"]
        if "poussee" in robot:
            script += "\n" + etape(nom, robot["poussee"])["run"]
        env = {"DERNIERE": robot["derniere"], "BRANCHE": branche, "RECONSTRUIRE": "true",
               "TETE": tete or ancienne}
        if nom == "suivre-exemples-arduino.yml":
            env["FAUX_TELECHARGEMENT"] = str(archive_exemples(bac.dir, ["G/Doc", "G/Attente"]))
        if nom == "suivre-daplink.yml":
            # Empreinte obligatoire pour DAPLink : celle du fichier « téléchargé ».
            env["EMPREINTE"] = "sha256:" + hashlib.sha256(TELECHARGE).hexdigest()
        else:
            env["EMPREINTE"] = ""
        if robot["asset"] is not None:
            env[robot["sortie_asset"].upper()] = robot["asset"]
        res, _, _ = bac.lancer(script, env, {"prs": [], **etat_amont(robot)})
        return res, origine, branche, ancienne

    def test_branche_reconstruite_sur_main(self):
        for nom in SANS_RESEAU:
            with self.subTest(nom):
                fichier = ROBOTS[nom]["fichier"]
                res, origine, branche, ancienne = self.pousser(nom, None)
                self.assertEqual(res.returncode, 0, res.stderr)
                nouvelle = git("rev-parse", branche, cwd=origine)
                self.assertNotEqual(nouvelle, ancienne)
                self.assertEqual(git("rev-parse", f"{branche}^", cwd=origine),
                                 git("rev-parse", "main", cwd=origine))
                self.assertIn(f'"{ROBOTS[nom]["derniere"]}"',
                              git("show", f"{branche}:{fichier}", cwd=origine))

    def test_bail_refuse_une_branche_modifiee_entre_temps(self):
        for nom in SANS_RESEAU:
            with self.subTest(nom):
                res, origine, branche, ancienne = self.pousser(nom, "0" * 40)
                self.assertNotEqual(res.returncode, 0)
                self.assertEqual(git("rev-parse", branche, cwd=origine), ancienne)

    def test_meme_poussee_dans_tous_les_robots(self):
        for nom, robot in ROBOTS.items():
            with self.subTest(nom):
                c = code(nom)
                self.assertIn('git push --force-with-lease="refs/heads/$BRANCHE:$TETE" origin "$BRANCHE"', c)
                self.assertIn('git push origin "$BRANCHE"', c)
                env = etape(nom, robot.get("poussee", robot["epinglage"]))["env"]
                self.assertEqual(env["RECONSTRUIRE"], "${{ steps.comparaison.outputs.reconstruire }}")
                self.assertEqual(env["TETE"], "${{ steps.comparaison.outputs.tete }}")

    def signaler(self, nom, env, prs):
        bac = Bac(self)
        return bac.lancer(etape(nom, RECONSTRUCTION)["run"], env, {"prs": prs})

    def test_reconstruction_signalee_sur_la_pr(self):
        for nom, robot in ROBOTS.items():
            with self.subTest(nom):
                self.assertEqual(etape(nom, RECONSTRUCTION)["if"],
                                 "steps.comparaison.outputs.reconstruire == 'true'")
                res, _, appels = self.signaler(nom, {"PR": "20", "DIFFERENTS": "", "AJOUTES": ""},
                                               [pr(20, robot["prefixe"] + robot["suffixe"])])
                self.assertEqual(res.returncode, 0, res.stderr)
                commentaires = [a for a in appels if a[:2] == ["pr", "comment"]]
                self.assertEqual(len(commentaires), 1)
                self.assertEqual(commentaires[0][2], "20")
                self.assertFalse(any(a[:2] in (["pr", "ready"], ["pr", "merge"]) for a in appels))

    def test_exemples_mis_en_attente_cites_apres_reconstruction(self):
        nom = "suivre-exemples-arduino.yml"
        env = etape(nom, RECONSTRUCTION)["env"]
        self.assertEqual(env["AJOUTES"], "${{ steps.epinglage.outputs.ajoutes }}")
        res, _, appels = self.signaler(nom, {"PR": "20", "AJOUTES": "G/N H/M"},
                                       [pr(20, "chore/exemples-arduino-v0-3-0")])
        self.assertEqual(res.returncode, 0, res.stderr)
        commentaire = next(a for a in appels if a[:2] == ["pr", "comment"])
        corps = commentaire[commentaire.index("--body") + 1]
        self.assertIn("`G/N`", corps)
        self.assertIn("`H/M`", corps)

    def test_croquis_mis_en_attente_cites_apres_reconstruction(self):
        nom = "suivre-croquis-sample.yml"
        env = etape(nom, RECONSTRUCTION)["env"]
        self.assertEqual(env["AJOUTES"], "${{ steps.epinglage.outputs.ajoutes }}")
        res, _, appels = self.signaler(nom, {"PR": "20", "DIFFERENTS": "", "AJOUTES": "BLE/ReferenceXiaomi"},
                                       [pr(20, ROBOTS[nom]["prefixe"] + ROBOTS[nom]["suffixe"])])
        self.assertEqual(res.returncode, 0, res.stderr)
        commentaire = next(a for a in appels if a[:2] == ["pr", "comment"])
        self.assertIn("`BLE/ReferenceXiaomi`", commentaire[commentaire.index("--body") + 1])

    def test_croquis_differents_apres_reconstruction_pr_en_brouillon(self):
        nom = "suivre-croquis-sample.yml"
        robot = ROBOTS[nom]
        env = etape(nom, RECONSTRUCTION)["env"]
        self.assertEqual(env["DIFFERENTS"], "${{ steps.epinglage.outputs.differents }}")
        res, _, appels = self.signaler(nom, {"PR": "20", "DIFFERENTS": "G/N H/M", "AJOUTES": ""},
                                       [pr(20, robot["prefixe"] + robot["suffixe"])])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertIn(["pr", "merge", "20", "--disable-auto"], appels)
        self.assertIn(["pr", "ready", "20", "--undo"], appels)
        commentaire = next(a for a in appels if a[:2] == ["pr", "comment"])
        corps = commentaire[commentaire.index("--body") + 1]
        self.assertIn("`G/N`", corps)
        self.assertIn("`H/M`", corps)
        self.assertLess(appels.index(["pr", "merge", "20", "--disable-auto"]),
                        appels.index(["pr", "ready", "20", "--undo"]))


class TestEpinglageExemplesArduino(unittest.TestCase):
    """suivre-exemples-arduino.yml : les nouveaux exemples de l'index sont mis en
    attente de documentation (défaut 1 de l'audit), dans le commit d'épinglage.
    La page PlatformIO n'est plus touchée : sa version de la bibliothèque vient
    de outils-arduino.json (robot suivre-outils-arduino.yml)."""

    NOM = "suivre-exemples-arduino.yml"
    BRANCHE = "chore/exemples-arduino-v0-3-0"

    def epingler(self, ids):
        bac = Bac(self)
        origine = bac.dir / "origine.git"
        git("init", "-q", "--bare", "-b", "main", str(origine), cwd=bac.dir)
        graine = bac.dir / "graine"
        git("clone", "-q", str(origine), str(graine), cwd=bac.dir)
        (graine / "exemples-arduino.json").write_text('{"version": "v0.1.0"}\n', encoding="utf-8")
        # La page PlatformIO est dans la graine : le commit d'épinglage ne la touche pas.
        graine_exemples(graine)
        git("add", ".", cwd=graine)
        git("commit", "-qm", "base", cwd=graine)
        git("push", "-q", "origin", "HEAD:main", cwd=graine)
        shutil.rmtree(bac.travail)
        git("clone", "-q", str(origine), str(bac.travail), cwd=bac.dir)
        script = etape(self.NOM, ROBOTS[self.NOM]["epinglage"])["run"]
        env = {"DERNIERE": "v0.3.0", "ARCHIVE": "steami-exemples-v0.3.0.zip", "EMPREINTE": "",
               "BRANCHE": self.BRANCHE, "RECONSTRUIRE": "", "TETE": "",
               "FAUX_TELECHARGEMENT": str(archive_exemples(bac.dir, ids))}
        res, sorties, _ = bac.lancer(script, env, {"prs": []})
        return res, sorties, origine

    def test_nouvel_exemple_mis_en_attente_dans_le_commit_d_epinglage(self):
        res, s, origine = self.epingler(["G/Doc", "G/Attente", "G/Nouveau", "A/Autre"])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("ajoutes"), "A/Autre G/Nouveau")
        self.assertEqual(git("show", f"{self.BRANCHE}:{ATTENTE}", cwd=origine),
                         "G/Attente\nA/Autre\nG/Nouveau")
        # Un seul commit du robot, qui porte les deux fichiers ; la page
        # PlatformIO n'est pas touchée.
        self.assertEqual(git("rev-parse", f"{self.BRANCHE}^", cwd=origine),
                         git("rev-parse", "main", cwd=origine))
        changes = git("diff", "--name-only", "main", self.BRANCHE, cwd=origine).splitlines()
        self.assertEqual(sorted(changes), sorted(["exemples-arduino.json", ATTENTE]))
        self.assertEqual(git("log", "-1", "--format=%an", self.BRANCHE, cwd=origine), f"{ROBOT}[bot]")

    def test_rien_de_nouveau_liste_inchangee(self):
        res, s, origine = self.epingler(["G/Doc", "G/Attente"])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("ajoutes"), "")
        changes = git("diff", "--name-only", "main", self.BRANCHE, cwd=origine).splitlines()
        self.assertNotIn(ATTENTE, changes)

    def ouvrir(self, ajoutes, pousse="true"):
        bac = Bac(self)
        env = {"ACTUEL": "v0.1.0", "DERNIERE": "v0.3.0", "ARCHIVE": "steami-exemples-v0.3.0.zip",
               "BRANCHE": self.BRANCHE, "AJOUTES": ajoutes, "POUSSE": pousse}
        res, s, appels = bac.lancer(etape(self.NOM, "Ouvre la PR")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pr"), "99")
        creation = next(a for a in appels if a[:2] == ["pr", "create"])
        return creation, (bac.dir / "corps.md").read_text(encoding="utf-8")

    def test_corps_de_la_pr_cite_les_exemples_mis_en_attente(self):
        env = etape(self.NOM, "Ouvre la PR")["env"]
        self.assertEqual(env["AJOUTES"], "${{ steps.epinglage.outputs.ajoutes }}")
        self.assertEqual(env["POUSSE"], "${{ steps.comparaison.outputs.pousser }}")
        self.assertEqual(etape(self.NOM, ROBOTS[self.NOM]["epinglage"])["id"], "epinglage")
        creation, corps = self.ouvrir("A/Autre G/Nouveau")
        self.assertIn("`A/Autre`, `G/Nouveau`", corps)
        self.assertIn(f"`{ATTENTE}`", corps)
        self.assertNotIn(PLATFORMIO, corps)
        self.assertNotIn("--draft", creation)

    def test_corps_sans_nouvel_exemple(self):
        _, corps = self.ouvrir("")
        self.assertNotIn("sont ajoutés à", corps)
        self.assertNotIn(PLATFORMIO, corps)

    def test_corps_d_une_branche_preparee_par_une_execution_precedente(self):
        _, corps = self.ouvrir("", pousse="false")
        self.assertIn("exécution précédente", corps)


class TestProgrammesSampleSansEpinglage(unittest.TestCase):
    """suivre-programmes-sample.yml : exemples-micropython-sample.json absent au départ."""

    NOM = "suivre-programmes-sample.yml"

    def comparer(self, prs):
        robot = ROBOTS[self.NOM]
        bac = Bac(self)
        script = etape(self.NOM, COMPARAISON)["run"]
        return bac.lancer(script, {}, {"release": release(robot), "prs": prs})

    def test_fichier_absent_la_derniere_release_est_a_epingler(self):
        robot = ROBOTS[self.NOM]
        res, s, _ = self.comparer([])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("pousser"), "true")
        self.assertEqual(s.get("ouvrir"), "true")
        self.assertEqual(s.get("actuel"), "")
        self.assertEqual(s.get("derniere"), robot["derniere"])
        self.assertEqual(s.get("archive"), robot["asset"])
        self.assertEqual(s.get("branche"), robot["prefixe"] + robot["suffixe"])
        self.assertNotEqual(s.get("a_jour"), "true")

    def test_fichier_absent_pr_deja_ouverte_reprise(self):
        robot = ROBOTS[self.NOM]
        res, s, _ = self.comparer([pr(20, robot["prefixe"] + robot["suffixe"])])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pousser"), "false")
        self.assertEqual(s.get("pr"), "20")


class TestBlocsProgrammesSample(unittest.TestCase):
    """suivre-programmes-sample.yml : les blocs (static/blocs/) sont régénérés
    dans le commit du robot ; un échec laisse la PR sans fusion automatique."""

    NOM = "suivre-programmes-sample.yml"
    BRANCHE = "chore/programmes-sample-v0-3-0"
    POUSSER = "steps.comparaison.outputs.nouvelle == 'true' && steps.comparaison.outputs.pousser == 'true'"
    MARQUES = POUSSER + " && steps.marques.outputs.blocs == 'true'"

    def test_etapes_de_la_regeneration_avant_le_commit(self):
        titres = [e.get("name") for e in etapes(self.NOM)]
        ordre = ["Crée la branche et épingle la nouvelle archive", "Cherche des samples cités en blocs",
                 # npm ci d'abord : le script qui récupère l'archive vient du paquet commun.
                 "Installe les dépendances", "Lit le commit d'interfaces épinglé par le sample",
                 "Régénère les blocs", "Commite et pousse la branche", "Ouvre la PR",
                 "Signale les échecs des blocs", "Décide de la fusion automatique",
                 "Active la fusion automatique"]
        self.assertEqual([t for t in titres if t in ordre], ordre)
        for titre in ordre[:2] + ordre[5:6]:
            self.assertEqual(etape(self.NOM, titre)["if"], self.POUSSER, titre)
        # Sans sample cité : ni interfaces, ni Node, ni Python, ni npm ci.
        for titre in ordre[2:5]:
            self.assertEqual(etape(self.NOM, titre)["if"], self.MARQUES, titre)
        for e in etapes(self.NOM):
            if e.get("uses", "").startswith(("actions/setup-node@", "actions/setup-python@")):
                self.assertEqual(e["if"], self.MARQUES, e["uses"])
        # interfaces au commit épinglé par le sample, dans .external/ (ignoré par git),
        # récupéré après la lecture de ce commit.
        (sortie,) = [e for e in etapes(self.NOM)
                     if e.get("with", {}).get("repository") == "steamicc/interfaces"]
        toutes = etapes(self.NOM)
        lecture = etape(self.NOM, "Lit le commit d'interfaces épinglé par le sample")
        self.assertLess(toutes.index(lecture), toutes.index(sortie))
        self.assertEqual(sortie["with"]["ref"], "${{ steps.interfaces.outputs.commit }}")
        self.assertEqual(sortie["with"]["path"], ".external/interfaces")
        self.assertFalse(sortie["with"]["persist-credentials"])
        self.assertEqual(sortie["if"], self.MARQUES)
        # Pas de hooks husky : ni installés par npm ci, ni lancés par le commit.
        self.assertEqual(etape(self.NOM, "Installe les dépendances")["env"]["HUSKY"], 0)
        self.assertEqual(etape(self.NOM, "Commite et pousse la branche")["env"]["HUSKY"], 0)
        self.assertIn("bash node_modules/@steamicc/docusaurus-steami/src/outils/blocs/generer.sh .external/interfaces",
                      etape(self.NOM, "Régénère les blocs")["run"])

    def test_jeton_jamais_dans_la_config_git(self):
        # Code tiers (npm ci, generer.sh) : aucun identifiant persistant.
        (wiki,) = [e for e in etapes(self.NOM)
                   if e.get("uses", "").startswith("actions/checkout@") and "repository" not in e.get("with", {})]
        self.assertFalse(wiki["with"]["persist-credentials"])
        self.assertNotIn("token", wiki["with"])
        # Le jeton n'est passé à git que dans les étapes de ls-remote et de poussée.
        for titre, n in ((COMPARAISON, 0), ("Commite et pousse la branche", 2)):
            run = etape(self.NOM, titre)["run"]
            self.assertIn(f'export GIT_CONFIG_VALUE_{n}="AUTHORIZATION: basic $auth"', run)
            self.assertIn('echo "::add-mask::$auth"', run)
        for e in etapes(self.NOM):
            if e.get("name") not in (COMPARAISON, "Commite et pousse la branche"):
                self.assertNotIn("GIT_CONFIG", e.get("run", ""), e.get("name"))
                self.assertNotIn("extraheader", e.get("run", ""), e.get("name"))

    def marques(self, pages):
        bac = Bac(self)
        for chemin, texte in pages.items():
            (bac.travail / chemin).parent.mkdir(parents=True, exist_ok=True)
            (bac.travail / chemin).write_text(texte, encoding="utf-8")
        (bac.travail / "docs" / "software" / "blocs").mkdir(parents=True, exist_ok=True)
        res, s, _ = bac.lancer(etape(self.NOM, "Cherche des samples cités en blocs")["run"], {},
                               {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        return s.get("blocs")

    def test_aucun_sample_cite(self):
        self.assertEqual(self.marques({
            "docs/software/blocs/a.md": "# A\n\n<Blocs alt=\"x\" />\n\nsample=x hors balise\n",
            # Hors des pages Blocs : ignoré.
            "docs/software/micropython/b.md": '<Blocs sample="b/c" alt="x" />\n',
        }), "false")

    def test_sample_cite(self):
        self.assertEqual(self.marques({
            "docs/software/blocs/carte.md": '# A\n\n<Blocs sample="carte/version" alt="x" />\n',
        }), "true")

    def test_sample_cite_sur_plusieurs_lignes_ou_dans_un_sous_dossier(self):
        self.assertEqual(self.marques({
            "docs/software/blocs/a.md": '<Blocs\n  alt="x"\n  sample="a/b"\n/>\n',
        }), "true")
        self.assertEqual(self.marques({
            "docs/software/blocs/sous/c.mdx": '> <Blocs sample="c/d" alt="x" />\n',
        }), "true")

    def lire_commit(self, interfaces):
        """Étape « Lit le commit d'interfaces épinglé par le sample » avec un fetch factice."""
        bac = Bac(self)
        outils = bac.travail / OUTILS_DU_PAQUET
        outils.mkdir(parents=True)
        cible = ".external/micropython-steami-sample"
        (outils / "fetch-micropython-sample.sh").write_text(
            f"mkdir -p {cible}\nprintf '%s' '{interfaces}' > {cible}/interfaces.json\n",
            encoding="utf-8")
        return bac.lancer(etape(self.NOM, "Lit le commit d'interfaces épinglé par le sample")["run"],
                          {}, {"prs": []})

    def test_commit_lu_dans_la_nouvelle_archive_du_sample(self):
        commit = "b" * 40
        res, s, _ = self.lire_commit(json.dumps({"ref": "x", "commit": commit}))
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("commit"), commit)

    def test_commit_invalide_dans_l_archive(self):
        res, s, _ = self.lire_commit('{"commit": "main"}')
        self.assertNotEqual(res.returncode, 0)
        self.assertIn("invalide", res.stdout)
        self.assertNotIn("commit", s)

    def test_ni_hooks_ni_fsmonitor_ni_jeton_au_commit(self):
        """Hooks et fsmonitor posés par du code tiers dans .git : la poussée ne les lance pas."""
        bac = Bac(self)
        origine = self.depot(bac)
        env = {"DERNIERE": "v0.3.0", "ARCHIVE": "steami-micropython-exemples-v0.3.0.zip",
               "EMPREINTE": "", "BRANCHE": self.BRANCHE, "RECONSTRUIRE": "", "TETE": ""}
        res, _, _ = bac.lancer(etape(self.NOM, "Crée la branche et épingle la nouvelle archive")["run"],
                               env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        trace = bac.dir / "piege.txt"
        espion = f'#!/bin/sh\necho "$0 GH_TOKEN=${{GH_TOKEN:-}}" >> "{trace}"\n'
        crochets = bac.travail / ".git" / "hooks"
        autres = bac.dir / "crochets"
        autres.mkdir()
        for dossier in (crochets, autres):
            for nom in ("pre-commit", "commit-msg", "pre-push", "post-commit"):
                executable(dossier / nom, espion)
        executable(bac.dir / "fsmonitor", espion)
        git("config", "core.hooksPath", str(autres), cwd=bac.travail)
        git("config", "core.fsmonitor", str(bac.dir / "fsmonitor"), cwd=bac.travail)
        res, _, _ = bac.lancer(etape(self.NOM, "Commite et pousse la branche")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertFalse(trace.exists(), trace.read_text(encoding="utf-8") if trace.exists() else "")
        self.assertEqual(git("log", "-1", "--format=%an", self.BRANCHE, cwd=origine), f"{ROBOT}[bot]")
        run = etape(self.NOM, "Commite et pousse la branche")["run"]
        # Jeton brut retiré avant toute commande git.
        self.assertLess(run.index("unset GH_TOKEN"), run.index("git config user.name"))

    def ouvrir(self, marques, fusion_auto=""):
        bac = Bac(self)
        env = {"ACTUEL": "v0.1.0", "DERNIERE": "v0.3.0", "BRANCHE": self.BRANCHE,
               "ARCHIVE": "steami-micropython-exemples-v0.3.0.zip", "MARQUES": marques,
               "FUSION_AUTO": fusion_auto}
        e = etape(self.NOM, "Ouvre la PR")
        self.assertEqual(e["env"]["MARQUES"], "${{ steps.marques.outputs.blocs }}")
        res, _, _ = bac.lancer(e["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        return (bac.dir / "corps.md").read_text(encoding="utf-8")

    def test_corps_de_la_pr_et_blocs(self):
        self.assertIn("static/blocs/", self.ouvrir("true"))
        self.assertNotIn("static/blocs/", self.ouvrir("false"))
        self.assertNotIn("static/blocs/", self.ouvrir(""))
        self.assertIn("Pas de fusion automatique", self.ouvrir("true", "false"))
        self.assertIn("est activée", self.ouvrir("true", "true"))

    def depot(self, bac):
        origine = bac.dir / "origine.git"
        git("init", "-q", "--bare", "-b", "main", str(origine), cwd=bac.dir)
        graine = bac.dir / "graine"
        git("clone", "-q", str(origine), str(graine), cwd=bac.dir)
        (graine / "exemples-micropython-sample.json").write_text('{"version": "v0.1.0"}\n',
                                                                 encoding="utf-8")
        graine_blocs(graine)
        (graine / "static" / "blocs" / "ancien.svg").write_text("<svg/>\n", encoding="utf-8")
        git("add", ".", cwd=graine)
        git("commit", "-qm", "base", cwd=graine)
        git("push", "-q", "origin", "HEAD:main", cwd=graine)
        shutil.rmtree(bac.travail)
        git("clone", "-q", str(origine), str(bac.travail), cwd=bac.dir)
        return origine

    def test_produits_des_blocs_dans_le_commit_du_robot(self):
        bac = Bac(self)
        origine = self.depot(bac)
        env = {"DERNIERE": "v0.3.0", "ARCHIVE": "steami-micropython-exemples-v0.3.0.zip",
               "EMPREINTE": "", "BRANCHE": self.BRANCHE, "RECONSTRUIRE": "", "TETE": ""}
        res, _, _ = bac.lancer(etape(self.NOM, "Crée la branche et épingle la nouvelle archive")["run"],
                               env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        # Ce que ferait generer.sh : un produit ajouté, un retiré, la liste des échecs.
        blocs = bac.travail / "static" / "blocs"
        (blocs / "nouveau.svg").write_text("<svg/>\n", encoding="utf-8")
        (blocs / "ancien.svg").unlink()
        (bac.travail / "blocs-echecs.md").write_text("Aucun programme en échec.\n", encoding="utf-8")
        res, s, _ = bac.lancer(etape(self.NOM, "Commite et pousse la branche")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("tete"), git("rev-parse", self.BRANCHE, cwd=origine))
        # Un seul commit, du robot, qui porte l'épinglage et les produits.
        self.assertEqual(git("rev-parse", f"{self.BRANCHE}^", cwd=origine),
                         git("rev-parse", "main", cwd=origine))
        self.assertEqual(git("log", "-1", "--format=%an", self.BRANCHE, cwd=origine), f"{ROBOT}[bot]")
        changes = git("diff", "--name-only", "--no-renames", "main", self.BRANCHE,
                      cwd=origine).splitlines()
        self.assertEqual(sorted(changes), ["exemples-micropython-sample.json",
                                           "static/blocs/ancien.svg", "static/blocs/nouveau.svg"])

    def regenerer(self, echecs, code_generer=0):
        """Étape « Régénère les blocs » avec des scripts factices."""
        bac = Bac(self)
        (bac.travail / "scripts").mkdir(parents=True)
        (bac.travail / OUTILS_DU_PAQUET / "blocs").mkdir(parents=True)
        (bac.travail / "scripts" / "fetch-examples.sh").write_text("exit 0\n", encoding="utf-8")
        (bac.travail / OUTILS_DU_PAQUET / "fetch-micropython-sample.sh").write_text(
            "exit 0\n", encoding="utf-8")
        ecrire = "" if echecs is None else f"printf '%s' '{echecs}' > blocs-echecs.md\n"
        (bac.travail / OUTILS_DU_PAQUET / "blocs" / "generer.sh").write_text(
            f"{ecrire}exit {code_generer}\n", encoding="utf-8")
        git("init", "-q", cwd=bac.travail)
        resume = bac.dir / "resume.md"
        res, s, _ = bac.lancer(etape(self.NOM, "Régénère les blocs")["run"],
                               {"GITHUB_STEP_SUMMARY": str(resume)}, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        return res, s, resume

    def test_regeneration_sans_echec(self):
        res, s, _ = self.regenerer("Aucun programme en échec.\n")
        self.assertEqual(s.get("fusion_auto"), "true")
        self.assertEqual(s.get("statut"), "0")
        self.assertNotIn("::warning::", res.stdout)

    def test_programmes_en_echec(self):
        res, s, resume = self.regenerer("Programmes en échec :\n\n- `a` (`p.md`) : raison\n")
        self.assertEqual(s.get("fusion_auto"), "false")
        self.assertIn("::warning::", res.stdout)
        self.assertIn("- `a` (`p.md`) : raison", resume.read_text(encoding="utf-8"))

    def test_generer_en_panne(self):
        res, s, _ = self.regenerer(None, code_generer=1)
        self.assertEqual(s.get("fusion_auto"), "false")
        self.assertEqual(s.get("statut"), "1")
        self.assertIn("::warning::", res.stdout)

    def test_echecs_commentes_sur_la_pr(self):
        e = etape(self.NOM, "Signale les échecs des blocs")
        self.assertEqual(e["if"], "steps.blocs.outputs.fusion_auto == 'false'")
        self.assertEqual(e["env"]["PR"], "${{ steps.ouverture.outputs.pr || steps.comparaison.outputs.pr }}")
        self.assertEqual(e["env"]["TETE"], "${{ steps.poussee.outputs.tete }}")
        bac = Bac(self)
        (bac.travail / "blocs-echecs.md").write_text("- `a` (`p.md`) : raison\n", encoding="utf-8")
        res, _, appels = bac.lancer(e["run"], {"PR": "20", "TETE": "abc", "STATUT": "0"},
                                    {"prs": [pr(20, self.BRANCHE)]})
        self.assertEqual(res.returncode, 0, res.stderr)
        (commentaire,) = [a for a in appels if a[:2] == ["pr", "comment"]]
        self.assertEqual(commentaire[2], "20")
        corps = Path(commentaire[commentaire.index("--body-file") + 1]).read_text(encoding="utf-8")
        self.assertIn("<!-- blocs-echecs abc -->", corps)
        self.assertIn("- `a` (`p.md`) : raison", corps)
        self.assertIn("::warning::", res.stdout)

    def test_echecs_commentes_generer_en_panne(self):
        bac = Bac(self)
        res, _, appels = bac.lancer(etape(self.NOM, "Signale les échecs des blocs")["run"],
                                    {"PR": "20", "TETE": "abc", "STATUT": "1"},
                                    {"prs": [pr(20, self.BRANCHE)]})
        self.assertEqual(res.returncode, 0, res.stderr)
        (commentaire,) = [a for a in appels if a[:2] == ["pr", "comment"]]
        corps = Path(commentaire[commentaire.index("--body-file") + 1]).read_text(encoding="utf-8")
        self.assertIn("code 1", corps)

    def decider(self, env, commentaires=()):
        e = etape(self.NOM, "Décide de la fusion automatique")
        self.assertEqual(e["if"], "steps.comparaison.outputs.nouvelle == 'true'")
        self.assertEqual(e["env"]["FUSION_AUTO"], "${{ steps.blocs.outputs.fusion_auto }}")
        self.assertEqual(e["env"]["POUSSER"], "${{ steps.comparaison.outputs.pousser }}")
        self.assertEqual(e["env"]["APP_SLUG"], "${{ steps.app.outputs.app-slug }}")
        p = pr(20, self.BRANCHE)
        # Commentaire : texte seul (posté par le robot) ou (auteur, texte).
        p["comments"] = [{"author": {"login": ROBOT}, "body": c} if isinstance(c, str)
                         else {"author": {"login": c[0]}, "body": c[1]} for c in commentaires]
        bac = Bac(self)
        res, s, appels = bac.lancer(e["run"], {"PR": "20", **env}, {"prs": [p]})
        self.assertEqual(res.returncode, 0, res.stderr)
        return res, s, appels

    def test_pas_de_fusion_automatique_apres_un_echec(self):
        res, s, appels = self.decider({"FUSION_AUTO": "false", "POUSSER": "true"})
        self.assertEqual(s.get("activer"), "false")
        self.assertIn("::warning::", res.stdout)
        # Une fusion automatique activée par un passage précédent est retirée.
        self.assertIn(["pr", "merge", "20", "--disable-auto"], appels)

    def test_marque_d_un_autre_auteur_ignoree(self):
        _, s, appels = self.decider({"FUSION_AUTO": "", "POUSSER": "false"},
                                    [("quelquun", "<!-- blocs-echecs tete20 -->")])
        self.assertEqual(s.get("activer"), "true")
        self.assertNotIn(["pr", "merge", "20", "--disable-auto"], appels)

    def test_marque_du_robot_sous_ses_autres_noms(self):
        for login in (f"{ROBOT}[bot]", f"app/{ROBOT}"):
            with self.subTest(login):
                _, s, _ = self.decider({"FUSION_AUTO": "", "POUSSER": "false"},
                                       [(login, "<!-- blocs-echecs tete20 -->")])
                self.assertEqual(s.get("activer"), "false")

    def test_lecture_de_la_pr_impossible_echec_de_l_etape(self):
        # gh pr view échoue (ici : PR inconnue du faux gh) : l'étape échoue,
        # sans « activer=true ».
        bac = Bac(self)
        res, s, _ = bac.lancer(etape(self.NOM, "Décide de la fusion automatique")["run"],
                               {"PR": "21", "FUSION_AUTO": "", "POUSSER": "false"},
                               {"prs": [pr(20, self.BRANCHE)]})
        self.assertNotEqual(res.returncode, 0)
        self.assertNotIn("activer", s)

    def test_fusion_automatique_apres_une_regeneration_reussie(self):
        # Un échec signalé sur une ancienne tête ne compte plus : la branche est refaite.
        _, s, appels = self.decider({"FUSION_AUTO": "true", "POUSSER": "true"},
                                    ["<!-- blocs-echecs tete20 -->"])
        self.assertEqual(s.get("activer"), "true")
        self.assertEqual(appels, [])

    def test_echec_signale_sur_la_tete_par_une_execution_precedente(self):
        res, s, _ = self.decider({"FUSION_AUTO": "", "POUSSER": "false"},
                                 ["autre", "<!-- blocs-echecs tete20 -->\nProgrammes en échec"])
        self.assertEqual(s.get("activer"), "false")
        self.assertIn("::warning::", res.stdout)

    def test_echec_signale_sur_une_ancienne_tete(self):
        _, s, _ = self.decider({"FUSION_AUTO": "", "POUSSER": "false"},
                               ["<!-- blocs-echecs ancienne -->"])
        self.assertEqual(s.get("activer"), "true")


if __name__ == "__main__":
    unittest.main()
