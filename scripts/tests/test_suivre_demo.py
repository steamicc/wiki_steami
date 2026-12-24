"""Contrôles du workflow suivre-demo.yml : la carte simulée du bouton « Simuler »,
épinglée dans demo.json. Les étapes sont exécutées pour de vrai (bash), avec le
faux `gh` de test_suivre_prs_robot et un faux curl qui rend une archive par version."""

import hashlib
import io
import json
import shutil
import subprocess
import unittest
import zipfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

import yaml

from test_suivre_easyflash import regle_de_branche
from test_suivre_prs_robot import ROBOT, Bac, etape, executable, pr

RACINE = Path(__file__).resolve().parents[2]
NOM = "suivre-demo.yml"
FLUX = RACINE / ".github" / "workflows" / NOM
COMPARAISON = "Compare la dernière archive à la version épinglée"
EPINGLAGE = "Crée la branche et épingle la nouvelle archive"
FERMETURE = "Ferme les PR des releases dépassées"
AUTRES_CRONS = {"23 5 * * *", "47 5 * * *", "17 6 * * *", "23 6 * * *", "37 6 * * *", "11 7 * * *"}


def texte():
    return FLUX.read_text(encoding="utf-8")


def archive(contenu, commentaire=b""):
    """Zip qui porte SHA256SUMS ; `commentaire` change les octets, pas le contenu."""
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as z:
        z.writestr(zipfile.ZipInfo("SHA256SUMS"), contenu)
        z.comment = commentaire
    return buf.getvalue()


def release(version, jours=0, contenu=None, serie="editor", **autres):
    """Release sortie il y a `jours` ; contenu : celui de son archive, None sans archive."""
    date = datetime.now(timezone.utc) - timedelta(days=jours, minutes=1)
    r = {"tag_name": f"{serie}-v{version}", "draft": False, "prerelease": False,
         "published_at": date.strftime("%Y-%m-%dT%H:%M:%SZ"), "assets": [], **autres}
    if contenu is not None:
        sha = hashlib.sha256(archive(contenu, version.encode())).hexdigest()
        r["assets"] = [{"name": f"steami-demo-{version}.zip", "digest": f"sha256:{sha}"}]
    r["_contenu"] = contenu
    return r


class Robot:
    def __init__(self, test, epinglee, releases):
        self.bac = Bac(test)
        self.releases = releases
        (self.bac.travail / "demo.json").write_text(
            json.dumps({"version": epinglee, "sha256": "0" * 64}), encoding="utf-8")
        depot = self.bac.dir / "archives"
        depot.mkdir()
        for r in releases:
            if r["_contenu"] is not None:
                version = r["tag_name"].split("-v")[1]
                (depot / f"steami-demo-{version}.zip").write_bytes(
                    archive(r["_contenu"], version.encode()))
        self.journal = self.bac.dir / "curl.log"
        # curl … -o <fichier> <url> : l'archive du dépôt factice, ou un échec.
        executable(self.bac.bin / "curl",
                   '#!/bin/sh\nwhile [ "$1" != "-o" ]; do shift; done\n'
                   f'echo "$3" >> "{self.journal}"\n'
                   f'cp "{depot}/$(basename "$3")" "$2" 2>/dev/null || exit 22\n')

    def comparer(self, prs=()):
        return self.bac.lancer(etape(NOM, COMPARAISON)["run"], {},
                               {"releases": self.releases, "prs": list(prs)})

    def telechargees(self):
        if not self.journal.exists():
            return []
        return [u.rsplit("-", 1)[1][:-4] for u in self.journal.read_text().split()]


class TestSuivreDemo(unittest.TestCase):
    def test_declencheurs_et_concurrence(self):
        f = yaml.safe_load(texte())
        self.assertEqual(set(f[True]), {"schedule", "workflow_dispatch"})
        self.assertEqual(f["concurrency"], {"group": "suivre-demo", "cancel-in-progress": False})
        self.assertEqual(f["jobs"]["suivre"]["if"], "github.repository == 'steamicc/wiki_steami'")
        self.assertEqual(f["permissions"], {"contents": "read"})
        (cron,) = [c["cron"] for c in f[True]["schedule"]]
        self.assertRegex(cron, r"^\d+ \d+ \* \* \*$")
        self.assertNotIn(cron, AUTRES_CRONS)

    def test_actions_epinglees_par_sha(self):
        for ligne in texte().splitlines():
            if "uses:" in ligne:
                self.assertRegex(ligne, r"uses: [\w./-]+@[0-9a-f]{40} # v\d")

    def test_branche_conforme(self):
        motif = regle_de_branche()
        if motif is None:
            self.skipTest("node absent")
        self.assertRegex("chore/demo-0-92-0", motif)


@unittest.skipUnless(shutil.which("jq") and shutil.which("unzip"), "jq et unzip requis")
class TestComparaison(unittest.TestCase):
    def test_plus_recente_release_qui_porte_l_archive(self):
        # Ni la plus récente (sans archive), ni l'autre série, ni un brouillon.
        r = Robot(self, "0.91.0", [
            release("0.12.0", serie="board-connection"),
            release("0.100.1", contenu="d\n", draft=True),
            release("0.100.0"),
            release("0.99.0", contenu="c\n"),
            release("0.92.0", contenu="b\n"),
            release("0.91.0", contenu="a\n"),
        ])
        res, s, _ = r.comparer()
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("actuel"), "0.91.0")
        self.assertEqual(s.get("derniere"), "0.99.0")
        self.assertEqual(s.get("branche"), "chore/demo-0-99-0")
        self.assertEqual(s.get("sha"), hashlib.sha256(archive("c\n", b"0.99.0")).hexdigest())
        self.assertNotIn("sans_archive", s)

    def test_ordre_numerique(self):
        r = Robot(self, "0.99.0", [release("0.99.0", contenu="a\n"), release("0.100.0", contenu="b\n")])
        self.assertEqual(r.comparer()[1].get("derniere"), "0.100.0")

    def test_meme_contenu_pas_de_pr(self):
        r = Robot(self, "0.91.0", [release("0.92.0", contenu="a\n"), release("0.91.0", contenu="a\n")])
        res, s, appels = r.comparer()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "false")
        self.assertEqual(sorted(r.telechargees()), ["0.91.0", "0.92.0"])
        self.assertFalse(any(a[:2] == ["pr", "list"] for a in appels))

    def test_epinglage_provisoire_remplace(self):
        r = Robot(self, "0.0.0", [release("0.92.0", contenu="a\n")])
        res, s, _ = r.comparer()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(r.telechargees(), ["0.92.0"])

    def test_a_jour_ou_plus_recente_rien(self):
        for epinglee in ("0.92.0", "0.93.0"):
            with self.subTest(epinglee):
                r = Robot(self, epinglee, [release("0.92.0", contenu="a\n")])
                self.assertEqual(r.comparer()[1].get("nouvelle"), "false")
                self.assertEqual(r.telechargees(), [])

    def test_archive_epinglee_illisible_fait_echouer(self):
        r = Robot(self, "0.91.0", [release("0.92.0", contenu="b\n"), release("0.91.0", contenu="a\n")])
        (r.bac.dir / "archives" / "steami-demo-0.91.0.zip").unlink()
        res, s, _ = r.comparer()
        self.assertNotEqual(res.returncode, 0)
        self.assertNotEqual(s.get("nouvelle"), "true")

    def test_empreinte_de_github_differente_refusee(self):
        rel = release("0.92.0", contenu="b\n")
        rel["assets"][0]["digest"] = "sha256:abc"
        res, _, _ = Robot(self, "0.0.0", [rel]).comparer()
        self.assertEqual(res.returncode, 1)
        self.assertIn("::error::", res.stdout)

    def test_releases_sans_archive_depuis_trois_jours(self):
        porte = release("0.91.0", jours=30, contenu="a\n")
        for jours, attendu in (([5, 1], "0.92.0"), ([2, 1], None), ([], None)):
            with self.subTest(jours=jours):
                sans = [release(f"0.{92 + i}.0", jours=j) for i, j in enumerate(jours)]
                res, s, _ = Robot(self, "0.91.0", [*reversed(sans), porte]).comparer()
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("sans_archive"), attendu)
                self.assertEqual(s.get("nouvelle"), "false")

    def test_sans_archive_mais_une_nouvelle_a_epingler(self):
        r = Robot(self, "0.90.0", [release("0.92.0", jours=5), release("0.91.0", jours=9, contenu="b\n"),
                                   release("0.90.0", jours=20, contenu="a\n")])
        _, s, _ = r.comparer()
        self.assertEqual((s.get("nouvelle"), s.get("derniere"), s.get("sans_archive")),
                         ("true", "0.91.0", "0.92.0"))

    def test_aucune_archive_en_ligne(self):
        res, s, _ = Robot(self, "0.0.0", [release("0.92.0", jours=5)]).comparer()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual((s.get("nouvelle"), s.get("sans_archive")), ("false", "0.92.0"))

    def test_signalement_a_la_fin(self):
        steps = yaml.safe_load(texte())["jobs"]["suivre"]["steps"]
        self.assertEqual(steps[-1]["name"], "Signale des releases sans archive")
        self.assertIn("!cancelled()", steps[-1]["if"])
        res, _, _ = Bac(self).lancer(steps[-1]["run"], {"SANS_ARCHIVE": "0.92.0"}, {})
        self.assertEqual(res.returncode, 1)
        self.assertIn("::error::Depuis editor-v0.92.0", res.stdout)

    def test_pr_existantes(self):
        rel = [release("0.92.0", contenu="b\n")]
        branche = "chore/demo-0-92-0"
        for p, attendu in (
            (pr(20, branche), {"nouvelle": "true", "pousser": "false", "ouvrir": "false", "pr": "20"}),
            (pr(20, branche, mergeable="CONFLICTING"),
             {"pousser": "true", "reconstruire": "true", "tete": "tete20",
              "sha": hashlib.sha256(archive("b\n", b"0.92.0")).hexdigest()}),
            (pr(20, branche, etat="CLOSED"), {"nouvelle": "false"}),
            (pr(20, branche, auteur="nedseb"), {"nouvelle": "false"}),
        ):
            with self.subTest(attendu=attendu):
                res, s, _ = Robot(self, "0.0.0", rel).comparer([p])
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual({c: s.get(c) for c in attendu}, attendu)


class TestEpinglageEtPR(unittest.TestCase):
    def test_epinglage_pousse(self):
        bac = Bac(self)
        origine = bac.dir / "origine.git"
        env = {"DERNIERE": "0.92.0", "SHA": "a" * 64, "BRANCHE": "chore/demo-0-92-0",
               "RECONSTRUIRE": "", "TETE": ""}
        subprocess.run(["git", "init", "-q", "--bare", str(origine)], check=True)
        subprocess.run(["git", "init", "-q", str(bac.travail)], check=True)
        subprocess.run(["git", "-C", str(bac.travail), "remote", "add", "origin", str(origine)], check=True)
        res, _, _ = bac.lancer(etape(NOM, EPINGLAGE)["run"], env, {})
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
        montre = subprocess.run(["git", "-C", str(origine), "show", "chore/demo-0-92-0:demo.json"],
                                capture_output=True, text=True, check=True).stdout
        self.assertEqual(montre, '{\n  "version": "0.92.0",\n  "sha256": "%s"\n}\n' % ("a" * 64))

    def test_corps_et_titre_de_la_pr(self):
        bac = Bac(self)
        env = {"ACTUEL": "0.91.0", "DERNIERE": "0.92.0", "BRANCHE": "chore/demo-0-92-0"}
        res, s, appels = bac.lancer(etape(NOM, "Ouvre la PR")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pr"), "99")
        creation = next(a for a in appels if a[:2] == ["pr", "create"])
        self.assertEqual(creation[creation.index("--title") + 1],
                         "chore(configs): carte simulée de l'éditeur 0.92.0")
        corps = (bac.dir / "corps.md").read_text(encoding="utf-8")
        self.assertIn("releases/tag/editor-v0.92.0", corps)
        self.assertIn("`steami-demo-0.92.0.zip`", corps)
        self.assertNotIn("EasyFlash", corps)

    def test_ferme_les_pr_depassees_du_robot_seulement(self):
        bac = Bac(self)
        prs = [pr(10, "chore/demo-0-90-0"), pr(11, "chore/demo-0-92-0"), pr(12, "chore/autre-1"),
               pr(13, "chore/demo-0-89-0", auteur="nedseb"),
               pr(14, "chore/demo-0-88-0", commits=[f"{ROBOT}[bot]", "nedseb"])]
        res, _, appels = bac.lancer(etape(NOM, FERMETURE)["run"],
                                    {"PR": "11", "BRANCHE": "chore/demo-0-92-0"}, {"prs": prs})
        self.assertEqual(res.returncode, 0, res.stderr)
        fermees = [a for a in appels if a[:2] == ["pr", "close"]]
        self.assertEqual([a[2] for a in fermees], ["10", "14"])
        self.assertIn("--delete-branch", fermees[0])
        self.assertNotIn("--delete-branch", fermees[1])


if __name__ == "__main__":
    unittest.main()
