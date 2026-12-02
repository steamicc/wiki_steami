"""Contrôles de suivre-micropython.yml : fermeture des PR dépassées, et exemples
destructifs de la bibliothèque absents de scripts/micropython-exemples-destructifs.txt
signalés dans le corps de la PR sans bloquer la fusion automatique.

Les étapes des exemples destructifs sont exécutées pour de vrai (bash), avec le
faux `gh` de test_suivre_prs_robot (faux_gh.py) et un dépôt git local à la place
de steamicc/micropython-steami-lib."""

import shutil
import unittest
from pathlib import Path

import yaml

from test_suivre_prs_robot import Bac, etape, git, pr

RACINE = Path(__file__).resolve().parents[2]
FLUX = RACINE / ".github" / "workflows" / "suivre-micropython.yml"


def flux():
    return yaml.safe_load(FLUX.read_text(encoding="utf-8"))


def code():
    """Scripts (run), conditions (if) et paramètres (env) des étapes, sans les
    commentaires : une garde ne compte que si elle est exécutée."""
    job = flux()["jobs"]["suivre"]
    morceaux = []
    for etape in job["steps"]:
        morceaux.append(str(etape.get("if", "")))
        morceaux.append(str(etape.get("env", "")))
        for ligne in etape.get("run", "").splitlines():
            if not ligne.lstrip().startswith("#"):
                morceaux.append(ligne)
    return "\n".join(morceaux)


class TestSuivreMicropython(unittest.TestCase):
    def test_pr_depassees_fermees_par_le_robot_seulement(self):
        c = code()
        self.assertIn("Superseded by #", c)
        self.assertIn("gh pr close", c)
        self.assertIn("--delete-branch", c)
        self.assertIn('startswith("chore/micropython-")', c)
        self.assertIn(".headRefName != $branche", c)
        self.assertIn("(.isCrossRepository | not)", c)
        self.assertIn('.author.login == $a1 or .author.login == $a2', c)
        self.assertIn("app/$APP_SLUG", c)
        self.assertNotIn("--author", c)

    def test_pr_depassees_fermees_aussi_si_la_version_est_deja_epinglee(self):
        c = code()
        self.assertIn("is already pinned.", c)
        self.assertIn("a_jour=true", c)
        self.assertIn("steps.comparaison.outputs.a_jour == 'true'", c)

    def test_branche_exposee_pour_une_pr_deja_ouverte(self):
        self.assertGreaterEqual(code().count('echo "branche=$branche"'), 2)


NOM = "suivre-micropython.yml"
LISTE = "Liste les exemples destructifs à vérifier"
MISE_A_JOUR = "Met à jour les exemples destructifs dans le corps de la PR"
DEBUT = "<!-- exemples-destructifs:debut -->"
FIN = "<!-- exemples-destructifs:fin -->"
ECRIT = "from daplink_flash import DaplinkFlash\nflash = DaplinkFlash(None)\nflash.clear_flash()\n"


def titres():
    return [e.get("name") for e in flux()["jobs"]["suivre"]["steps"]]


class TestExemplesDestructifs(unittest.TestCase):
    """Exemples détectés comme destructifs mais absents de la liste : section du corps
    de la PR, calculée sur la bibliothèque au tag visé, sans bloquer la fusion."""

    def bibliotheque(self, bac, exemples, tag="v0.3.0"):
        """Dépôt git local de la bibliothèque, avec le tag visé ; URL file:// (clone léger)."""
        # Hors de $RUNNER_TEMP/micropython-steami-lib, que l'étape efface puis clone.
        depot = bac.dir / "depot-lib"
        for chemin, contenu in exemples.items():
            fichier = depot / "lib" / chemin
            fichier.parent.mkdir(parents=True, exist_ok=True)
            fichier.write_text(contenu, encoding="utf-8")
        git("init", "-q", "-b", "main", str(depot), cwd=bac.dir)
        git("add", ".", cwd=depot)
        git("commit", "-qm", "lib", cwd=depot)
        git("tag", tag, cwd=depot)
        return f"file://{depot}"

    def lister(self, exemples, depot=None):
        bac = Bac(self)
        (bac.travail / "scripts").mkdir()
        for script in ("check-micropython-blocks.py", "micropython-exemples-destructifs.txt"):
            shutil.copy(RACINE / "scripts" / script, bac.travail / "scripts" / script)
        env = {"DERNIERE": "v0.3.0", "DEPOT_LIB": depot or self.bibliotheque(bac, exemples)}
        res, sorties, _ = bac.lancer(etape(NOM, LISTE)["run"], env, {"prs": []})
        return res, sorties

    def test_nouvel_exemple_destructif_cite_dans_la_section(self):
        res, s = self.lister({
            "daplink_flash/examples/erase_flash.py": ECRIT,  # déjà dans la liste
            "bme280/examples/nouveau_logger.py": ECRIT,
            "bme280/examples/lecture.py": "print(1)\n",
        })
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertIn("::warning::", res.stdout)
        self.assertIn("bme280/examples/nouveau_logger.py", res.stdout)
        section = Path(s["section"]).read_text(encoding="utf-8")
        self.assertTrue(section.startswith(DEBUT + "\n## Exemples destructifs à vérifier\n"))
        self.assertTrue(section.rstrip("\n").endswith(FIN))
        self.assertIn("- `bme280/examples/nouveau_logger.py` : `flash.clear_flash() (ligne 3)`", section)
        self.assertNotIn("erase_flash.py", section)
        self.assertNotIn("lecture.py", section)
        self.assertIn("`v0.3.0`", section)
        # Ce qu'il faut faire : la liste (avec un commentaire), le test, confirm= sur les pages.
        self.assertIn("`scripts/micropython-exemples-destructifs.txt`, avec un commentaire", section)
        self.assertIn("ATTENDUS_AU_TAG_EPINGLE", section)
        self.assertIn('confirm="<ce qui sera modifié>"', section)
        self.assertIn("--non-listes", section)

    def test_aucun_exemple_non_liste_pas_de_section(self):
        res, s = self.lister({"daplink_flash/examples/erase_flash.py": ECRIT})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertNotIn("::warning::", res.stdout)
        self.assertEqual(Path(s["section"]).read_text(encoding="utf-8"), "")

    def test_clone_impossible_rien_n_est_pousse(self):
        res, s = self.lister({}, depot="file:///nulle/part/micropython-steami-lib")
        self.assertNotEqual(res.returncode, 0)
        self.assertNotIn("section", s)
        # Avant la poussée et l'ouverture : un échec n'en laisse aucune à moitié faite.
        t = titres()
        self.assertLess(t.index(LISTE), t.index("Crée la branche et épingle le nouveau firmware"))
        self.assertLess(t.index(LISTE), t.index("Ouvre la PR"))

    def test_conditions_et_parametres(self):
        liste = etape(NOM, LISTE)
        self.assertEqual(liste["id"], "destructifs")
        self.assertEqual(
            liste["if"],
            "steps.comparaison.outputs.nouvelle == 'true' && (steps.comparaison.outputs.ouvrir == 'true'"
            " || steps.comparaison.outputs.reconstruire == 'true')",
        )
        self.assertEqual(liste["env"]["DERNIERE"], "${{ steps.comparaison.outputs.derniere }}")
        self.assertEqual(liste["env"]["DEPOT_LIB"], "https://github.com/steamicc/micropython-steami-lib.git")
        self.assertIn('--branch "$DERNIERE"', liste["run"])
        self.assertIn("--depth 1", liste["run"])
        self.assertIn("--non-listes", liste["run"])
        for titre in ("Ouvre la PR", MISE_A_JOUR):
            self.assertEqual(etape(NOM, titre)["env"]["DESTRUCTIFS"], "${{ steps.destructifs.outputs.section }}")
        self.assertEqual(etape(NOM, MISE_A_JOUR)["if"], "steps.comparaison.outputs.reconstruire == 'true'")
        # La fusion automatique ne dépend pas des exemples destructifs.
        fusion = etape(NOM, "Active la fusion automatique")
        self.assertEqual(fusion["if"], "steps.comparaison.outputs.nouvelle == 'true'")
        self.assertNotIn("destructifs", str(fusion))
        self.assertLess(titres().index(MISE_A_JOUR), titres().index("Active la fusion automatique"))

    def ouvrir(self, section):
        bac = Bac(self)
        env = {"ACTUEL": "v0.1.0", "DERNIERE": "v0.3.0", "BINAIRE": "steami-micropython-firmware-v0.3.0.bin",
               "BRANCHE": "chore/micropython-v0-3-0", "DESTRUCTIFS": ""}
        if section is not None:
            fichier = bac.dir / "destructifs.md"
            fichier.write_text(section, encoding="utf-8")
            env["DESTRUCTIFS"] = str(fichier)
        res, s, appels = bac.lancer(etape(NOM, "Ouvre la PR")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pr"), "99")
        creation = next(a for a in appels if a[:2] == ["pr", "create"])
        self.assertNotIn("--draft", creation)
        return (bac.dir / "corps.md").read_text(encoding="utf-8")

    def test_corps_de_la_pr_porte_la_section(self):
        section = f"{DEBUT}\n## Exemples destructifs à vérifier\n\n- `a/examples/b.py` : `f() (ligne 1)`\n{FIN}\n"
        corps = self.ouvrir(section)
        self.assertIn(section.rstrip("\n"), corps)
        self.assertIn("La fusion automatique (squash) est activée", corps)

    def test_corps_sans_section(self):
        for section in (None, ""):
            with self.subTest(section=section):
                self.assertNotIn("Exemples destructifs", self.ouvrir(section))

    def mettre_a_jour(self, corps_actuel, section):
        bac = Bac(self)
        fichier = bac.dir / "destructifs.md"
        fichier.write_text(section, encoding="utf-8")
        demande = pr(20, "chore/micropython-v0-3-0")
        demande["body"] = corps_actuel
        res, _, appels = bac.lancer(etape(NOM, MISE_A_JOUR)["run"], {"PR": "20", "DESTRUCTIFS": str(fichier)},
                                    {"prs": [demande]})
        self.assertEqual(res.returncode, 0, res.stderr)
        editions = [a for a in appels if a[:3] == ["pr", "edit", "20"]]
        if not editions:
            return None
        return Path(editions[0][editions[0].index("--body-file") + 1]).read_text(encoding="utf-8")

    def test_reconstruction_remplace_la_section(self):
        ancienne = f"{DEBUT}\n## Exemples destructifs à vérifier\n\n- `x/examples/ancien.py` : `f() (ligne 1)`\n{FIN}"
        nouvelle = f"{DEBUT}\n## Exemples destructifs à vérifier\n\n- `y/examples/nouveau.py` : `g() (ligne 2)`\n{FIN}\n"
        corps = self.mettre_a_jour(f"Texte du robot.\r\n\r\nFusion automatique.\r\n\r\n{ancienne}\r\n", nouvelle)
        self.assertIsNotNone(corps)
        self.assertIn("Texte du robot.", corps)
        self.assertIn("Fusion automatique.", corps)
        self.assertNotIn("ancien.py", corps)
        self.assertEqual(corps.count(DEBUT), 1)
        self.assertTrue(corps.endswith("\n\n" + nouvelle))

    def test_reconstruction_retire_une_section_devenue_vide(self):
        ancienne = f"{DEBUT}\n## Exemples destructifs à vérifier\n{FIN}"
        corps = self.mettre_a_jour(f"Texte du robot.\n\n{ancienne}\n", "")
        self.assertEqual(corps, "Texte du robot.\n")

    def test_reconstruction_sans_section_corps_inchange(self):
        self.assertIsNone(self.mettre_a_jour("Texte du robot.\n\nFusion automatique.", ""))

    def test_reconstruction_d_un_corps_du_robot_inchange(self):
        # Corps tel que « Ouvre la PR » l'écrit, relu avec le saut de ligne final de gh pr view.
        section = f"{DEBUT}\n## Exemples destructifs à vérifier\n\n- `a/examples/b.py` : `f() (ligne 1)`\n{FIN}\n"
        for avec in (section, ""):
            with self.subTest(section=bool(avec)):
                corps = self.ouvrir(avec or None)
                self.assertIsNone(self.mettre_a_jour(corps, avec))


if __name__ == "__main__":
    unittest.main()
