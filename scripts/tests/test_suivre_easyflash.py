"""Contrôles du workflow suivre-easyflash.yml (jumeau de suivre-daplink.yml).

Le robot suit les releases de steamicc/DapLink-EasyFlash, épinglées dans
easyflash.json et lues par les pages qui disent quelle version télécharger.
L'étape de comparaison est exécutée pour de vrai (bash), avec le faux `gh`
de test_suivre_prs_robot (faux_gh.py)."""

import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import yaml

from test_suivre_prs_robot import Bac, etape, pr

RACINE = Path(__file__).resolve().parents[2]
NOM = "suivre-easyflash.yml"
FLUX = RACINE / ".github" / "workflows" / NOM
NOMS_BRANCHE = RACINE / ".validate-branch-namerc.js"
COMPARAISON = "Compare la dernière release à la version épinglée"
# Minutes des autres robots du wiki : ce robot tourne à un autre moment.
AUTRES_CRONS = {"23 5 * * *", "47 5 * * *", "23 6 * * *"}


def texte():
    return FLUX.read_text(encoding="utf-8")


def flux():
    return yaml.safe_load(texte())


def code():
    """Scripts (run), conditions (if) et paramètres (with) des étapes, sans les
    lignes de commentaire shell."""
    job = flux()["jobs"]["suivre"]
    morceaux = [str(job.get("if", ""))]
    for e in job["steps"]:
        morceaux.append(str(e.get("if", "")))
        morceaux.append(str(e.get("with", "")))
        for ligne in e.get("run", "").splitlines():
            if not ligne.lstrip().startswith("#"):
                morceaux.append(ligne)
    return "\n".join(morceaux)


def regle_de_branche():
    """Motif de .validate-branch-namerc.js, lu par node (None sans node)."""
    node = shutil.which("node")
    if node is None:
        return None
    sortie = subprocess.run(
        [node, "-e", "process.stdout.write(require(process.argv[1]).pattern)", str(NOMS_BRANCHE)],
        capture_output=True, text=True, check=True,
    ).stdout
    return re.compile(sortie)


def archives(tag, systemes=("ubuntu-22.04", "ubuntu-24.04", "windows")):
    return [{"name": f"easy_flash_daplink-{tag}-xpack-{s}.zip"} for s in systemes]


class TestSuivreEasyflash(unittest.TestCase):
    def test_declencheurs_et_concurrence(self):
        f = flux()
        self.assertEqual(set(f[True]), {"schedule", "workflow_dispatch"})  # « on » lu comme True
        self.assertEqual(f["concurrency"], {"group": "suivre-easyflash", "cancel-in-progress": False})
        self.assertEqual(f["jobs"]["suivre"]["if"], "github.repository == 'steamicc/wiki_steami'")
        self.assertEqual(f["permissions"], {"contents": "read"})

    def test_cron_quotidien_a_une_minute_non_ronde_et_libre(self):
        (cron,) = [c["cron"] for c in flux()[True]["schedule"]]
        minute, heure, *reste = cron.split()
        self.assertEqual(reste, ["*", "*", "*"])
        self.assertNotIn(int(minute), (0, 15, 30, 45))
        self.assertTrue(heure.isdigit())
        self.assertNotIn(cron, AUTRES_CRONS)

    def test_lit_la_derniere_release_d_easyflash(self):
        c = code()
        self.assertIn("gh api repos/steamicc/DapLink-EasyFlash/releases/latest", c)
        self.assertIn("jq -r .release easyflash.json", c)

    def test_pas_d_empreinte_ni_de_telechargement(self):
        c = code()
        self.assertNotIn("sha256", c)
        self.assertNotIn("curl", c)
        self.assertIn("jq -n --arg r \"$DERNIERE\" '{release: $r}' > easyflash.json", c)

    def test_toutes_les_actions_epinglees_par_sha(self):
        for ligne in texte().splitlines():
            if "uses:" in ligne:
                with self.subTest(ligne):
                    self.assertRegex(ligne, r"uses: [\w./-]+@[0-9a-f]{40} # v\d")
        self.assertIn(
            "actions/create-github-app-token@f418cff399f7aef4c2f0ad47e25ca7a6abbdd6fc # v3.4.0",
            texte(),
        )

    def test_branche_conforme(self):
        self.assertIn("chore/easyflash-${derniere//./-}", code())
        motif = regle_de_branche()
        if motif is None:
            self.skipTest("node absent")
        self.assertRegex("chore/easyflash-v1-4-2", motif)
        self.assertRegex("chore/easyflash-v1-10", motif)

    def test_pr_depassees_fermees_par_le_robot_seulement(self):
        c = code()
        self.assertIn("Superseded by #", c)
        self.assertIn('startswith("chore/easyflash-")', c)
        self.assertIn(".headRefName != $branche", c)
        self.assertNotIn("--author", c)


class TestComparaison(unittest.TestCase):
    """Étape « Compare la dernière release à la version épinglée », sans PR existante."""

    def comparer(self, epinglee, tag, assets=None, prs=None):
        bac = Bac(self)
        (bac.travail / "easyflash.json").write_text(
            json.dumps({"release": epinglee}) + "\n", encoding="utf-8")
        rel = {"tag_name": tag, "assets": archives(tag) if assets is None else assets}
        return bac.lancer(etape(NOM, COMPARAISON)["run"], {}, {"release": rel, "prs": prs or []})

    def test_release_plus_recente_avec_ses_archives(self):
        res, s, appels = self.comparer("v1.4.1", "v1.4.2")
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("pousser"), "true")
        self.assertEqual(s.get("ouvrir"), "true")
        self.assertEqual(s.get("actuel"), "v1.4.1")
        self.assertEqual(s.get("derniere"), "v1.4.2")
        self.assertEqual(s.get("branche"), "chore/easyflash-v1-4-2")
        self.assertIn(["api", "repos/steamicc/DapLink-EasyFlash/releases/latest"], appels)

    def test_comparaison_numerique(self):
        for epinglee, tag, attendu in (
            ("v1.9.0", "v1.10.0", "true"),   # pas un ordre de chaînes
            ("v1.4.9", "v1.10", "true"),
            ("v1.3", "v1.4.0", "true"),
            ("v1.4.2", "v2.0", "true"),
            ("v1.4.2", "v1.4.2", "false"),
            ("v1.4", "v1.4.0", "false"),     # même version
            ("v1.4.2", "v1.4.1", "false"),   # jamais en arrière
            ("v1.10.0", "v1.9.9", "false"),
            ("v1.08", "v1.8.0", "false"),    # pas d'octal
        ):
            with self.subTest(epinglee=epinglee, tag=tag):
                res, s, _ = self.comparer(epinglee, tag)
                self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
                self.assertEqual(s.get("nouvelle"), attendu)

    def test_archive_manquante_attend_le_passage_suivant(self):
        for systemes in (("windows",), ("ubuntu-22.04", "ubuntu-24.04"), ()):
            with self.subTest(systemes=systemes):
                res, s, appels = self.comparer("v1.4.1", "v1.4.2", archives("v1.4.2", systemes))
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "false")
                self.assertIn("::notice::", res.stdout)
                self.assertFalse(any(a[:2] == ["pr", "list"] for a in appels))

    def test_archives_d_une_autre_version_ou_sans_xpack_ignorees(self):
        for assets in (
            archives("v1.4.1"),
            [{"name": "easy_flash_daplink-v1.4.2-ubuntu-22.04"},
             {"name": "easy_flash_daplink-v1.4.2.exe"}],
            [{"name": "easy_flash_daplink-v1.4.2-xpack-ubuntu-22.04.tar.gz"},
             {"name": "easy_flash_daplink-v1.4.2-xpack-windows.zip"}],
        ):
            with self.subTest(assets=assets):
                res, s, _ = self.comparer("v1.4.1", "v1.4.2", assets)
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "false")
                self.assertIn("::notice::", res.stdout)

    def test_une_seule_archive_linux_suffit(self):
        res, s, _ = self.comparer("v1.4.1", "v1.4.2", archives("v1.4.2", ("ubuntu-24.04", "windows")))
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")

    def test_tag_invalide_refuse(self):
        for epinglee, tag in (("v1.4.1", "1.4.2"), ("v1.4.1", "v1.4.2-rc1"), ("v1.4.1", "v1"),
                              ("v1.4.1", "v1.4.2.1"), ("1.4.1", "v1.4.2"), ("null", "v1.4.2")):
            with self.subTest(epinglee=epinglee, tag=tag):
                res, s, _ = self.comparer(epinglee, tag)
                self.assertNotEqual(res.returncode, 0)
                self.assertIn("::error::", res.stdout)
                self.assertNotEqual(s.get("nouvelle"), "true")

    def test_pr_fermee_pour_la_meme_release_pas_recommencee(self):
        res, s, _ = self.comparer("v1.4.1", "v1.4.2",
                                  prs=[pr(30, "chore/easyflash-v1-4-2", etat="CLOSED")])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "false")

    def test_pr_ouverte_par_un_humain_laissee(self):
        res, s, _ = self.comparer("v1.4.1", "v1.4.2",
                                  prs=[pr(30, "chore/easyflash-v1-4-2", auteur="nedseb")])
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "false")
        self.assertIn("::warning::", res.stdout)


class TestOuverture(unittest.TestCase):
    def test_corps_et_titre_de_la_pr(self):
        bac = Bac(self)
        env = {"ACTUEL": "v1.4.1", "DERNIERE": "v1.4.2", "BRANCHE": "chore/easyflash-v1-4-2"}
        res, s, appels = bac.lancer(etape(NOM, "Ouvre la PR")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pr"), "99")
        creation = next(a for a in appels if a[:2] == ["pr", "create"])
        self.assertEqual(creation[creation.index("--title") + 1],
                         "chore(configs): épingler DapLink-EasyFlash v1.4.2")
        self.assertNotIn("--draft", creation)
        corps = (bac.dir / "corps.md").read_text(encoding="utf-8")
        self.assertIn("https://github.com/steamicc/DapLink-EasyFlash/releases/tag/v1.4.2", corps)
        self.assertIn("`easyflash.json`", corps)
        self.assertIn("passer la PR en brouillon", corps)


if __name__ == "__main__":
    unittest.main()
