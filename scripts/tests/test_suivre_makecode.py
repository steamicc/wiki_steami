"""Contrôles du workflow suivre-makecode.yml : les programmes MakeCode des pages Blocs
(static/blocs/makecode/). Les étapes sont exécutées pour de vrai (bash) dans un petit dépôt
git, avec le faux `gh` de test_suivre_prs_robot et un faux curl qui rend target.json."""

import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import yaml

from test_suivre_easyflash import regle_de_branche
from test_suivre_prs_robot import ROBOT, Bac, etape, etapes, pr

RACINE = Path(__file__).resolve().parents[2]
NOM = "suivre-makecode.yml"
FLUX = RACINE / ".github" / "workflows" / NOM
DOSSIER = "static/blocs/makecode"
COMPARAISON = "Compare les programmes à ceux du wiki"
POUSSEE = "Commite et pousse la branche"
FERMETURE = "Ferme les PR dépassées"


class Wiki:
    """Un dépôt avec deux programmes sur main, et son origine."""

    def __init__(self, test, version="v1.30.0"):
        self.bac = Bac(test)
        self.cible = self.bac.dir / "target-amont.json"
        self.cible.write_text(json.dumps({"versions": {"tag": version}}), encoding="utf-8")
        self.origine = self.bac.dir / "origine.git"
        subprocess.run(["git", "init", "-q", "--bare", str(self.origine)], check=True)
        self.git("init", "-q", "-b", "main")
        self.git("remote", "add", "origin", str(self.origine))
        for nom in ("activites__a", "activites__b"):
            self.ecrire(f"{nom}.ts", "1\n")
            self.ecrire(f"{nom}.svg", "<svg/>\n")
        self.ecrire("manifeste.json", "{}\n")
        self.git("add", ".")
        self.git("commit", "-q", "-m", "base")
        self.git("push", "-q", "origin", "main")

    def git(self, *args):
        return subprocess.run(
            ["git", "-c", "user.name=t", "-c", "user.email=t@example.org", *args],
            cwd=self.bac.travail, check=True, capture_output=True, text=True).stdout

    def ecrire(self, nom, contenu):
        fichier = self.bac.travail / DOSSIER / nom
        fichier.parent.mkdir(parents=True, exist_ok=True)
        fichier.write_text(contenu, encoding="utf-8")

    def retirer(self, nom):
        for suffixe in ("ts", "svg"):
            (self.bac.travail / DOSSIER / f"{nom}.{suffixe}").unlink()

    def comparer(self, prs=()):
        return self.bac.lancer(etape(NOM, COMPARAISON)["run"],
                               {"FAUX_TELECHARGEMENT": str(self.cible)}, {"prs": list(prs)})


class TestSuivreMakecode(unittest.TestCase):
    def test_declencheurs_et_concurrence(self):
        f = yaml.safe_load(FLUX.read_text(encoding="utf-8"))
        self.assertEqual(set(f[True]), {"schedule", "workflow_dispatch"})
        self.assertEqual(f["concurrency"], {"group": "suivre-makecode", "cancel-in-progress": False})
        self.assertEqual(f["jobs"]["suivre"]["if"], "github.repository == 'steamicc/wiki_steami'")
        self.assertEqual(f["permissions"], {"contents": "read"})
        (cron,) = [c["cron"] for c in f[True]["schedule"]]
        autres = [l for flux in FLUX.parent.glob("*.yml") if flux != FLUX
                  for l in re.findall(r"cron: '([^']+)'", flux.read_text(encoding="utf-8"))]
        self.assertRegex(cron, r"^\d+ \d+ \* \* \*$")
        self.assertNotIn(cron, autres)

    def test_actions_epinglees_par_sha(self):
        for ligne in FLUX.read_text(encoding="utf-8").splitlines():
            if "uses:" in ligne:
                self.assertRegex(ligne, r"uses: [\w./-]+@[0-9a-f]{40} # v\d")

    def test_code_tiers_lance_avant_le_jeton(self):
        steps = etapes(NOM)
        jeton = next(i for i, e in enumerate(steps) if e.get("id") == "app")
        tiers = [i for i, e in enumerate(steps)
                 if e.get("run", "").startswith(("npm ", "npx ", "node "))]
        self.assertEqual(len(tiers), 3)
        self.assertLess(max(tiers), jeton)
        (clone,) = [e for e in steps if "actions/checkout" in e.get("uses", "")]
        self.assertIs(clone["with"]["persist-credentials"], False)

    def test_meme_node_que_la_ci(self):
        def node(nom):
            return re.findall(r"node-version: (\S+)", (FLUX.parent / nom).read_text(encoding="utf-8"))
        self.assertEqual(node(NOM), node("build.yml")[:1])


@unittest.skipUnless(shutil.which("jq"), "jq requis")
class TestComparaison(unittest.TestCase):
    def test_rien_ne_change(self):
        res, s, appels = Wiki(self).comparer()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s, {"nouvelle": "false"})
        self.assertEqual(appels, [])

    def test_programmes_changes_et_ajoutes(self):
        w = Wiki(self)
        w.ecrire("activites__a.ts", "2\n")
        w.ecrire("activites__c.ts", "1\n")
        w.ecrire("activites__c.svg", "<svg/>\n")
        res, s, _ = w.comparer()
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
        attendu = {"nouvelle": "true", "pousser": "true", "ouvrir": "true",
                   "version": "v1.30.0", "changes": "2", "retires": ""}
        self.assertEqual({c: s.get(c) for c in attendu}, attendu)
        self.assertRegex(s["branche"], r"^chore/makecode-v1-30-0-[0-9a-f]{8}$")
        motif = regle_de_branche()
        if motif is not None:
            self.assertRegex(s["branche"], motif)

    def test_manifeste_seul(self):
        w = Wiki(self)
        w.ecrire("manifeste.json", '{"a": 1}\n')
        res, s, _ = w.comparer()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual((s.get("nouvelle"), s.get("changes")), ("true", "0"))

    def test_programme_retire(self):
        w = Wiki(self)
        w.retirer("activites__b")
        res, s, _ = w.comparer()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual((s.get("nouvelle"), s.get("retires")), ("true", "activites/b"))
        self.assertIn("::warning::", res.stdout)

    def test_version_illisible(self):
        w = Wiki(self, version="")
        w.ecrire("activites__a.ts", "2\n")
        res, s, _ = w.comparer()
        self.assertEqual(res.returncode, 1)
        self.assertNotIn("nouvelle", s)

    def test_pr_existantes_pour_le_meme_contenu(self):
        w = Wiki(self)
        w.ecrire("activites__a.ts", "2\n")
        # Ouverte à la version précédente, avec le même contenu : même empreinte.
        branche = w.comparer()[1]["branche"].replace("v1-30-0", "v1-29-1")
        for p, attendu in (
            (pr(20, branche), {"nouvelle": "true", "pousser": "false", "ouvrir": "false",
                               "reconstruire": "false", "pr": "20", "branche": branche}),
            (pr(20, branche, mergeable=["UNKNOWN", "CONFLICTING"]),
             {"pousser": "true", "ouvrir": "false", "reconstruire": "true", "tete": "tete20"}),
            (pr(20, branche, mergeable="CONFLICTING", commits=[f"{ROBOT}[bot]", "nedseb"]),
             {"pousser": "false", "reconstruire": "false"}),
            (pr(20, branche, etat="CLOSED"), {"nouvelle": "false"}),
            (pr(20, branche, etat="CLOSED", fork=True), {"nouvelle": "true", "ouvrir": "true"}),
            (pr(20, branche, auteur="nedseb"), {"nouvelle": "false"}),
            (pr(20, "chore/makecode-v1-30-0-00000000"), {"nouvelle": "true", "ouvrir": "true"}),
        ):
            with self.subTest(attendu=attendu):
                res, s, _ = w.comparer([p])
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual({c: s.get(c) for c in attendu}, attendu)


class TestPousseeEtPR(unittest.TestCase):
    def test_poussee_du_seul_dossier(self):
        w = Wiki(self)
        w.ecrire("activites__a.ts", "2\n")
        (w.bac.travail / "autre.txt").write_text("x", encoding="utf-8")
        env = {"VERSION": "v1.30.0", "BRANCHE": "chore/makecode-v1-30-0-01234567",
               "RECONSTRUIRE": "false", "TETE": ""}
        res, _, _ = w.bac.lancer(etape(NOM, POUSSEE)["run"], env, {})
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
        fichiers = subprocess.run(
            ["git", "-C", str(w.origine), "diff", "--name-only", "main", env["BRANCHE"]],
            capture_output=True, text=True, check=True).stdout.split()
        self.assertEqual(fichiers, [f"{DOSSIER}/activites__a.ts"])

    def ouvrir(self, retires):
        bac = Bac(self)
        env = {"VERSION": "v1.30.0", "CHANGES": "2", "RETIRES": retires,
               "BRANCHE": "chore/makecode-v1-30-0-01234567"}
        res, s, appels = bac.lancer(etape(NOM, "Ouvre la PR")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pr"), "99")
        creation = next(a for a in appels if a[:2] == ["pr", "create"])
        self.assertEqual(creation[creation.index("--title") + 1],
                         "chore(configs): programmes MakeCode v1.30.0")
        return (bac.dir / "corps.md").read_text(encoding="utf-8")

    def test_corps_de_la_pr(self):
        corps = self.ouvrir("")
        self.assertIn("makecode-steami/releases/tag/v1.30.0", corps)
        self.assertIn("La fusion automatique (squash) est activée", corps)
        corps = self.ouvrir("activites/b")
        self.assertIn("Pas de fusion automatique", corps)
        self.assertIn("activites/b", corps)

    def test_ferme_les_pr_depassees_du_robot_seulement(self):
        prs = [pr(10, "chore/makecode-v1-29-0-aaaaaaaa"), pr(11, "chore/makecode-v1-30-0-bbbbbbbb"),
               pr(12, "chore/autre-1"), pr(13, "chore/makecode-v1-28-0-cccccccc", auteur="nedseb"),
               pr(14, "chore/makecode-v1-27-0-dddddddd", commits=[f"{ROBOT}[bot]", "nedseb"])]
        for env, fermees, raison in (
            ({"PR": "11", "BRANCHE": "chore/makecode-v1-30-0-bbbbbbbb"}, ["10", "14"], "by #11"),
            ({"PR": "", "BRANCHE": ""}, ["10", "11", "14"], "up to date"),
        ):
            with self.subTest(env):
                res, _, appels = Bac(self).lancer(etape(NOM, FERMETURE)["run"], env, {"prs": prs})
                self.assertEqual(res.returncode, 0, res.stderr)
                closes = [a for a in appels if a[:2] == ["pr", "close"]]
                self.assertEqual([a[2] for a in closes], fermees)
                self.assertTrue(all(raison in a[-1] for a in closes))
                self.assertEqual([a[2] for a in closes if "--delete-branch" not in a], ["14"])


if __name__ == "__main__":
    unittest.main()
