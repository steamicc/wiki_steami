"""Contrôles de suivre-connexion.yml : suivi des versions npm de
@steamicc/board-connection et de @steamicc/docusaurus-steami (paquets du dépôt
steamicc/micropython-steami-editor), épinglées en version exacte dans package.json et
package-lock.json. Les essais suivent le premier ; TestDocusaurus, ce qui change pour le second.

Les étapes sont exécutées pour de vrai (bash), avec le faux `gh` de
test_suivre_prs_robot (faux_gh.py), un faux `npm` (faux_npm.py) et un dépôt git
local à la place de steamicc/wiki_steami. La fusion automatique (garde commune)
est contrôlée par test_garde_fusion_auto."""

import base64
import json
import shutil
import unittest
from pathlib import Path

import yaml
from test_suivre_prs_robot import ROBOT, Bac, executable, git, pr

RACINE = Path(__file__).resolve().parents[2]
NOM = "suivre-connexion.yml"
FLUX = RACINE / ".github" / "workflows" / NOM
FAUX_NPM = Path(__file__).resolve().parent / "faux_npm.py"
PAQUET = "@steamicc/board-connection"
PREFIXE = "chore/suivre-connexion-"
COMPARAISON = "Compare la dernière version npm à la version épinglée"
EPINGLAGE = "Crée la branche et épingle la nouvelle version"
FERMETURE = "Ferme les PR des versions dépassées"
FERMETURE_A_JOUR = "Ferme les PR des versions dépassées (version déjà épinglée)"
ATTESTATION = json.dumps(
    {
        "url": "https://registry.npmjs.org/-/npm/v1/attestations/@steamicc%2fboard-connection@0.3.0",
        "provenance": {"predicateType": "https://slsa.dev/provenance/v1"},
    }
)
DEPOT = "https://github.com/steamicc/micropython-steami-editor"
WORKFLOW = ".github/workflows/release.yml"


def bundle(depot=DEPOT, workflow=WORKFLOW):
    """Réponse du registre à l'URL d'attestation : une attestation de publication
    (à ignorer) et celle de provenance SLSA, dont la charge DSSE nomme le workflow."""

    def attestation(predicat, charge):
        payload = base64.b64encode(json.dumps(charge).encode()).decode()
        return {
            "predicateType": predicat,
            "bundle": {"dsseEnvelope": {"payload": payload}},
        }

    externes = {
        "workflow": {"ref": "refs/heads/main", "repository": depot, "path": workflow}
    }
    return json.dumps(
        {
            "attestations": [
                attestation(
                    "https://github.com/npm/attestation/tree/main/specs/publish/v0.1",
                    {"predicate": {}},
                ),
                attestation(
                    "https://slsa.dev/provenance/v1",
                    {
                        "predicate": {
                            "buildDefinition": {"externalParameters": externes}
                        }
                    },
                ),
            ]
        }
    )


def flux():
    return yaml.safe_load(FLUX.read_text(encoding="utf-8"))


def etapes():
    return flux()["jobs"]["suivre"]["steps"]


def etape(titre):
    (e,) = [e for e in etapes() if e.get("name") == titre]
    return e


def package_json(version):
    return {"name": "wiki", "dependencies": {PAQUET: version, "clsx": "^2.0.0"}}


def package_lock(version):
    return {
        "name": "wiki",
        "lockfileVersion": 3,
        "packages": {
            "": {"dependencies": {PAQUET: version, "clsx": "^2.0.0"}},
            f"node_modules/{PAQUET}": {"version": version},
        },
    }


def ecrire_paquets(dossier, version):
    (dossier / "package.json").write_text(
        json.dumps(package_json(version), indent=2) + "\n", encoding="utf-8"
    )
    (dossier / "package-lock.json").write_text(
        json.dumps(package_lock(version), indent=2) + "\n", encoding="utf-8"
    )


class BacNpm(Bac):
    """Bac avec un faux npm ; les appels sont notés dans npm.jsonl."""

    def __init__(self, test):
        super().__init__(test)
        executable(self.bin / "npm", f'#!/bin/sh\nexec python3 "{FAUX_NPM}" "$@"\n')

    def lancer(self, script, env, etat):
        env = {
            "FAUX_NPM_LOG": str(self.dir / "npm.jsonl"),
            "PAQUET": "board-connection",
            "PREFIXE": PREFIXE,
            **env,
        }
        return super().lancer(script, env, etat)

    def appels_npm(self):
        journal = self.dir / "npm.jsonl"
        if not journal.exists():
            return []
        return [json.loads(l) for l in journal.read_text(encoding="utf-8").splitlines()]


class TestComparaison(unittest.TestCase):
    def comparer(self, epinglee, derniere, prs=None):
        bac = BacNpm(self)
        ecrire_paquets(bac.travail, epinglee)
        res, s, appels = bac.lancer(
            etape(COMPARAISON)["run"],
            {"FAUX_NPM_VERSION": derniere},
            {"prs": prs or []},
        )
        return res, s, appels, bac

    def test_version_plus_recente_a_epingler(self):
        res, s, _, bac = self.comparer("0.2.0", "0.3.0")
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("pousser"), "true")
        self.assertEqual(s.get("ouvrir"), "true")
        self.assertEqual(s.get("actuel"), "0.2.0")
        self.assertEqual(s.get("derniere"), "0.3.0")
        self.assertEqual(s.get("branche"), "chore/suivre-connexion-v0-3-0")
        self.assertEqual(bac.appels_npm(), [["view", f"{PAQUET}@latest", "version"]])

    def test_comparaison_numerique_pas_alphabetique(self):
        _, s, _, _ = self.comparer("0.9.0", "0.10.0")
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("branche"), "chore/suivre-connexion-v0-10-0")
        _, s, _, _ = self.comparer("0.10.0", "0.9.0")
        self.assertEqual(s.get("nouvelle"), "false")

    def test_version_egale_ou_plus_ancienne_rien_a_faire(self):
        for epinglee, derniere in (("0.3.0", "0.3.0"), ("0.3.0", "0.2.0")):
            with self.subTest(derniere=derniere):
                res, s, _, _ = self.comparer(epinglee, derniere)
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "false")
                self.assertEqual(s.get("a_jour"), "true")
                self.assertEqual(s.get("epinglee"), epinglee)

    def test_version_0_0_0_ou_prerelease_ignoree(self):
        for derniere in (
            "0.0.0",
            "0.0.0-development",
            "0.0.0-semantic-release",
            "0.3.0-beta.1",
            "1.0.0-rc.1",
        ):
            with self.subTest(derniere=derniere):
                res, s, _, _ = self.comparer("0.2.0", derniere)
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "false")
                self.assertNotIn("pousser", s)
                self.assertIn("::warning::", res.stdout)

    def test_version_npm_qui_n_est_pas_x_y_z_strict_ignoree(self):
        for derniere in (
            "0.03.0",
            "01.2.3",
            "1.2.03",
            "0.3",
            "0.3.0.1",
            "v0.3.0",
            "0.3.0\n0.4.0",
            "0.3.0\n\n0.4.0",
        ):
            with self.subTest(derniere=derniere):
                res, s, _, _ = self.comparer("0.2.0", derniere)
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("nouvelle"), "false")
                self.assertNotIn("pousser", s)
                self.assertNotIn("branche", s)
                self.assertIn("::warning::", res.stdout)

    def test_version_epinglee_non_exacte_est_une_erreur(self):
        for epinglee in ("^0.2.0", "~0.2.0", "latest", "0.02.0", "0.2.0\n0.2.1"):
            with self.subTest(epinglee=epinglee):
                res, _, _, _ = self.comparer(epinglee, "0.3.0")
                self.assertNotEqual(res.returncode, 0)
                self.assertIn("::error::", res.stdout)

    def test_pr_deja_ouverte_reprise_telle_quelle(self):
        res, s, appels, _ = self.comparer(
            "0.2.0", "0.3.0", [pr(20, PREFIXE + "v0-3-0")]
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("pousser"), "false")
        self.assertEqual(s.get("ouvrir"), "false")
        self.assertEqual(s.get("pr"), "20")
        self.assertEqual(s.get("branche"), PREFIXE + "v0-3-0")
        self.assertNotEqual(s.get("reconstruire"), "true")
        self.assertFalse(
            any(a[0] == "api" and a[1].endswith("/commits") for a in appels)
        )

    def test_pr_du_robot_en_conflit_reconstruite_depuis_main(self):
        res, s, _, _ = self.comparer(
            "0.2.0",
            "0.3.0",
            [pr(20, PREFIXE + "v0-3-0", mergeable=["UNKNOWN", "CONFLICTING"])],
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pousser"), "true")
        self.assertEqual(s.get("ouvrir"), "false")
        self.assertEqual(s.get("reconstruire"), "true")
        self.assertEqual(s.get("tete"), "tete20")
        self.assertEqual(s.get("pr"), "20")
        self.assertEqual(s.get("derniere"), "0.3.0")
        self.assertIn("::warning::", res.stdout)

    def test_pr_en_conflit_avec_un_commit_humain_laissee_aux_humains(self):
        for etranger in ("nedseb", None):
            with self.subTest(auteur=etranger):
                res, s, _, _ = self.comparer(
                    "0.2.0",
                    "0.3.0",
                    [
                        pr(
                            20,
                            PREFIXE + "v0-3-0",
                            mergeable="CONFLICTING",
                            commits=[f"{ROBOT}[bot]", etranger],
                        )
                    ],
                )
                self.assertEqual(res.returncode, 0, res.stderr)
                self.assertEqual(s.get("pousser"), "false")
                self.assertNotEqual(s.get("reconstruire"), "true")
                self.assertIn("à la main", res.stdout)

    def test_pr_ouverte_par_un_humain_sans_fusion_automatique(self):
        res, s, _, _ = self.comparer(
            "0.2.0", "0.3.0", [pr(20, PREFIXE + "v0-3-0", auteur="nedseb")]
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("nouvelle"), "false")
        self.assertIn("::warning::", res.stdout)

    def test_pr_de_fork_ignoree(self):
        _, s, _, _ = self.comparer(
            "0.2.0", "0.3.0", [pr(20, PREFIXE + "v0-3-0", fork=True)]
        )
        self.assertEqual(s.get("nouvelle"), "true")
        self.assertEqual(s.get("ouvrir"), "true")
        self.assertNotIn("pr", s)

    def test_pr_fermee_ou_fusionnee_pas_de_nouvelle_pr(self):
        for etat in ("CLOSED", "MERGED"):
            with self.subTest(etat=etat):
                _, s, _, _ = self.comparer(
                    "0.2.0", "0.3.0", [pr(20, PREFIXE + "v0-3-0", etat=etat)]
                )
                self.assertEqual(s.get("nouvelle"), "false")

    def test_branche_sans_pr_la_pr_est_ouverte_sur_cette_branche(self):
        bac = BacNpm(self)
        origine = bac.dir / "origine.git"
        git("init", "-q", "--bare", "-b", "main", str(origine), cwd=bac.dir)
        shutil.rmtree(bac.travail)
        git("clone", "-q", str(origine), str(bac.travail), cwd=bac.dir)
        ecrire_paquets(bac.travail, "0.2.0")
        git("add", ".", cwd=bac.travail)
        git("commit", "-qm", "base", cwd=bac.travail)
        git("push", "-q", "origin", "HEAD:main", cwd=bac.travail)
        git(
            "push",
            "-q",
            "origin",
            "HEAD:refs/heads/" + PREFIXE + "v0-3-0",
            cwd=bac.travail,
        )
        res, s, _ = bac.lancer(
            etape(COMPARAISON)["run"], {"FAUX_NPM_VERSION": "0.3.0"}, {"prs": []}
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pousser"), "false")
        self.assertEqual(s.get("ouvrir"), "true")
        self.assertIn("::warning::", res.stdout)


class TestEpinglage(unittest.TestCase):
    """Étape d'épinglage : provenance vérifiée avant toute branche, commit unique."""

    BRANCHE = PREFIXE + "v0-3-0"

    def depot(self, bac):
        origine = bac.dir / "origine.git"
        git("init", "-q", "--bare", "-b", "main", str(origine), cwd=bac.dir)
        shutil.rmtree(bac.travail)
        git("clone", "-q", str(origine), str(bac.travail), cwd=bac.dir)
        ecrire_paquets(bac.travail, "0.2.0")
        (bac.travail / "README.md").write_text("wiki\n", encoding="utf-8")
        git("add", ".", cwd=bac.travail)
        git("commit", "-qm", "base", cwd=bac.travail)
        git("push", "-q", "origin", "HEAD:main", cwd=bac.travail)
        return origine

    def epingler(
        self,
        attestation=ATTESTATION,
        audit="0",
        reconstruire="",
        tete="",
        version="0.3.0",
        contenu=None,
    ):
        bac = BacNpm(self)
        origine = self.depot(bac)
        fichier = bac.dir / "bundle.json"
        fichier.write_text(bundle() if contenu is None else contenu, encoding="utf-8")
        env = {
            "DERNIERE": version,
            "BRANCHE": self.BRANCHE,
            "RECONSTRUIRE": reconstruire,
            "TETE": tete,
            "FAUX_NPM_ATTEST": attestation,
            "FAUX_NPM_AUDIT": audit,
            "FAUX_TELECHARGEMENT": str(fichier),
        }
        res, s, _ = bac.lancer(etape(EPINGLAGE)["run"], env, {"prs": []})
        return res, s, origine, bac

    def branche_poussee(self, origine):
        return git("branch", "--list", self.BRANCHE, cwd=origine) != ""

    def test_version_epinglee_en_un_commit_qui_ne_touche_que_les_deux_fichiers(self):
        res, _, origine, _ = self.epingler()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(
            git("rev-parse", f"{self.BRANCHE}^", cwd=origine),
            git("rev-parse", "main", cwd=origine),
        )
        self.assertEqual(
            sorted(
                git(
                    "diff", "--name-only", "main", self.BRANCHE, cwd=origine
                ).splitlines()
            ),
            ["package-lock.json", "package.json"],
        )
        self.assertEqual(
            git("log", "-1", "--format=%s", self.BRANCHE, cwd=origine),
            f"chore(configs): suivre {PAQUET} 0.3.0",
        )
        self.assertEqual(
            git("log", "-1", "--format=%an", self.BRANCHE, cwd=origine), f"{ROBOT}[bot]"
        )
        self.assertEqual(
            json.loads(git("show", f"{self.BRANCHE}:package.json", cwd=origine))[
                "dependencies"
            ][PAQUET],
            "0.3.0",
        )
        verrou = json.loads(
            git("show", f"{self.BRANCHE}:package-lock.json", cwd=origine)
        )
        self.assertEqual(
            verrou["packages"][f"node_modules/{PAQUET}"]["version"], "0.3.0"
        )

    def test_installation_exacte_sans_scripts_puis_audit_des_signatures(self):
        res, _, _, bac = self.epingler()
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(
            bac.appels_npm(),
            [
                ["view", f"{PAQUET}@0.3.0", "dist.attestations", "--json"],
                ["install", "--save-exact", "--ignore-scripts", f"{PAQUET}@0.3.0"],
                ["audit", "signatures"],
            ],
        )

    def assert_refuse(self, res, origine, bac):
        """Un refus fait échouer le run : ::error::, aucune branche poussée, rien d'installé."""
        self.assertNotEqual(res.returncode, 0)
        self.assertIn("::error::", res.stdout)
        self.assertNotIn("::warning::", res.stdout)
        self.assertFalse(self.branche_poussee(origine))
        self.assertFalse(any(a[0] == "install" for a in bac.appels_npm()))

    def test_sans_attestation_de_provenance_le_run_echoue_et_rien_n_est_pousse(self):
        for attestation in (
            "",
            "{}",
            json.dumps({"url": "https://registry.npmjs.org/x"}),
        ):
            with self.subTest(attestation=attestation):
                res, _, origine, bac = self.epingler(attestation=attestation)
                self.assert_refuse(res, origine, bac)
                self.assertIn("n'a pas d'attestation", res.stdout)

    def test_attestation_d_un_autre_depot_ou_d_un_autre_workflow_refusee(self):
        for depot, workflow in (
            ("https://github.com/pirate/micropython-steami-editor", WORKFLOW),
            ("https://github.com/steamicc/autre-depot", WORKFLOW),
            (DEPOT + "-fork", WORKFLOW),
            (DEPOT, ".github/workflows/autre.yml"),
            (DEPOT, "release.yml"),
        ):
            with self.subTest(depot=depot, workflow=workflow):
                res, _, origine, bac = self.epingler(contenu=bundle(depot, workflow))
                self.assert_refuse(res, origine, bac)
                self.assertIn("au lieu de", res.stdout)
                self.assertIn(depot, res.stdout)

    def test_bundle_illisible_ou_sans_provenance_refuse(self):
        sans_provenance = json.loads(bundle())
        sans_provenance["attestations"] = sans_provenance["attestations"][:1]
        for contenu in ("pas du json", "{}", json.dumps(sans_provenance)):
            with self.subTest(contenu=contenu[:20]):
                res, _, origine, bac = self.epingler(contenu=contenu)
                self.assert_refuse(res, origine, bac)

    def test_url_d_attestation_hors_du_registre_refusee(self):
        attestation = json.dumps(
            {
                "url": "https://exemple.org/attestations",
                "provenance": {"predicateType": "https://slsa.dev/provenance/v1"},
            }
        )
        res, _, origine, bac = self.epingler(attestation=attestation)
        self.assert_refuse(res, origine, bac)
        self.assertIn("URL d'attestation inattendue", res.stdout)

    def test_audit_des_signatures_en_echec_le_run_echoue_et_rien_n_est_pousse(self):
        res, _, origine, bac = self.epingler(audit="1")
        self.assertNotEqual(res.returncode, 0)
        self.assertIn("::error::", res.stdout)
        self.assertNotIn("::warning::", res.stdout)
        self.assertFalse(self.branche_poussee(origine))
        self.assertEqual(bac.appels_npm()[-1], ["audit", "signatures"])

    def reconstruire(self, tete):
        """Branche du robot déjà poussée (ancien épinglage), main a avancé : elle est refaite."""
        bac = BacNpm(self)
        origine = self.depot(bac)
        (bac.dir / "bundle.json").write_text(bundle(), encoding="utf-8")
        git("switch", "-qc", self.BRANCHE, cwd=bac.travail)
        (bac.travail / "ancien.txt").write_text("ancien\n", encoding="utf-8")
        git("add", ".", cwd=bac.travail)
        git("commit", "-qm", "ancien epinglage", cwd=bac.travail)
        git("push", "-q", "origin", self.BRANCHE, cwd=bac.travail)
        ancienne = git("rev-parse", self.BRANCHE, cwd=origine)
        git("switch", "-q", "main", cwd=bac.travail)
        git(
            "branch", "-qD", self.BRANCHE, cwd=bac.travail
        )  # le CI repart d'un checkout de main
        env = {
            "DERNIERE": "0.3.0",
            "BRANCHE": self.BRANCHE,
            "RECONSTRUIRE": "true",
            "TETE": tete or ancienne,
            "FAUX_NPM_ATTEST": ATTESTATION,
            "FAUX_TELECHARGEMENT": str(bac.dir / "bundle.json"),
        }
        res, _, _ = bac.lancer(etape(EPINGLAGE)["run"], env, {"prs": []})
        return res, origine, ancienne

    def test_reconstruction_poussee_avec_un_bail(self):
        res, origine, ancienne = self.reconstruire(None)
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertNotEqual(git("rev-parse", self.BRANCHE, cwd=origine), ancienne)
        self.assertEqual(
            git("rev-parse", f"{self.BRANCHE}^", cwd=origine),
            git("rev-parse", "main", cwd=origine),
        )

    def test_bail_refuse_une_branche_modifiee_entre_temps(self):
        res, origine, ancienne = self.reconstruire("0" * 40)
        self.assertNotEqual(res.returncode, 0)
        self.assertEqual(git("rev-parse", self.BRANCHE, cwd=origine), ancienne)

    def test_conditions_et_parametres(self):
        e = etape(EPINGLAGE)
        self.assertEqual(
            e["if"],
            "steps.comparaison.outputs.nouvelle == 'true' && steps.comparaison.outputs.pousser == 'true'",
        )
        self.assertEqual(
            e["env"]["RECONSTRUIRE"], "${{ steps.comparaison.outputs.reconstruire }}"
        )
        self.assertEqual(e["env"]["TETE"], "${{ steps.comparaison.outputs.tete }}")
        self.assertEqual(
            e["env"]["DERNIERE"], "${{ steps.comparaison.outputs.derniere }}"
        )
        # Les scripts du paquet ne tournent jamais avant la vérification de provenance.
        self.assertIn("--ignore-scripts", e["run"])
        self.assertLess(
            e["run"].index("dist.attestations"), e["run"].index('"$origine" !=')
        )
        self.assertLess(e["run"].index('"$origine" !='), e["run"].index("npm install"))
        self.assertIn(
            'depot_attendu="https://github.com/steamicc/micropython-steami-editor"',
            e["run"],
        )
        self.assertIn('workflow_attendu=".github/workflows/release.yml"', e["run"])
        # Un refus fait échouer le run (pas d'avertissement, pas de sortie « refuse »).
        self.assertIn('echo "::error::$1"\n  exit 1', e["run"])
        self.assertNotIn("refuse=", e["run"])
        self.assertLess(
            e["run"].index("npm install"), e["run"].index("npm audit signatures")
        )
        self.assertLess(
            e["run"].index("npm audit signatures"), e["run"].index("git push")
        )


class TestOuverture(unittest.TestCase):
    def test_titre_et_corps_de_la_pr(self):
        bac = BacNpm(self)
        env = {"ACTUEL": "0.2.0", "DERNIERE": "0.3.0", "BRANCHE": PREFIXE + "v0-3-0"}
        res, s, appels = bac.lancer(etape("Ouvre la PR")["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("pr"), "99")
        creation = next(a for a in appels if a[:2] == ["pr", "create"])
        self.assertEqual(
            creation[creation.index("--title") + 1],
            f"chore(configs): suivre {PAQUET} 0.3.0",
        )
        self.assertEqual(creation[creation.index("--head") + 1], PREFIXE + "v0-3-0")
        self.assertNotIn("--draft", creation)
        corps = (bac.dir / "corps.md").read_text(encoding="utf-8")
        self.assertIn(
            "https://github.com/steamicc/micropython-steami-editor/releases/tag/board-connection-v0.3.0",
            corps,
        )
        self.assertIn(
            "https://www.npmjs.com/package/@steamicc/board-connection/v/0.3.0", corps
        )
        self.assertIn("`package.json`", corps)
        self.assertIn("`package-lock.json`", corps)
        self.assertIn("0.2.0", corps)

    def test_conditions(self):
        e = etape("Ouvre la PR")
        self.assertEqual(
            e["if"],
            "steps.comparaison.outputs.nouvelle == 'true' && steps.comparaison.outputs.ouvrir == 'true'"
            "",
        )


class TestFermeture(unittest.TestCase):
    """Fermeture des PR dépassées : App, même dépôt, préfixe, pas la branche courante ;
    branche gardée si elle porte un commit ajouté à la main."""

    def prs(self):
        return [
            pr(10, PREFIXE + "v0-2-0"),  # fermée, branche supprimée
            pr(11, PREFIXE + "courante"),  # la PR courante
            pr(12, PREFIXE + "v0-1-9", auteur="nedseb"),  # humaine
            pr(13, PREFIXE + "v0-1-8", fork=True),  # fork
            pr(14, "chore/autre-robot-v9-9-9"),  # autre robot
            pr(15, PREFIXE + "v0-1-7", etat="CLOSED"),  # déjà fermée
            pr(
                16,
                PREFIXE + "v0-1-6",
                auteur=f"{ROBOT}[bot]",
                commits=[f"{ROBOT}[bot]", "nedseb"],
            ),  # commit humain
        ]

    def fermetures(self, appels):
        return [a for a in appels if a[:2] == ["pr", "close"]]

    def test_ferme_les_pr_depassees_du_robot_seulement(self):
        bac = BacNpm(self)
        res, _, appels = bac.lancer(
            etape(FERMETURE)["run"],
            {"PR": "11", "BRANCHE": PREFIXE + "courante"},
            {"prs": self.prs()},
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        f = self.fermetures(appels)
        self.assertEqual([a[2] for a in f], ["10", "16"])
        self.assertEqual(
            f[0],
            ["pr", "close", "10", "--delete-branch", "--comment", "Superseded by #11."],
        )
        self.assertNotIn("--delete-branch", f[1])
        self.assertTrue(
            f[1][f[1].index("--comment") + 1].startswith("Superseded by #11.")
        )
        self.assertIn("::warning::", res.stdout)
        self.assertFalse(any("--author" in a for a in appels))

    def test_ferme_tout_si_la_version_est_deja_epinglee(self):
        bac = BacNpm(self)
        res, _, appels = bac.lancer(
            etape(FERMETURE_A_JOUR)["run"], {"EPINGLEE": "0.3.0"}, {"prs": self.prs()}
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        f = self.fermetures(appels)
        self.assertEqual([a[2] for a in f], ["10", "11", "16"])
        self.assertEqual(
            f[0],
            [
                "pr",
                "close",
                "10",
                "--delete-branch",
                "--comment",
                "Superseded: 0.3.0 is already pinned.",
            ],
        )
        self.assertNotIn("--delete-branch", f[2])

    def test_conditions_et_ordre(self):
        e = etape(FERMETURE)
        self.assertEqual(e["if"], "steps.comparaison.outputs.nouvelle == 'true'")
        self.assertEqual(
            e["env"]["PR"],
            "${{ steps.ouverture.outputs.pr || steps.comparaison.outputs.pr }}",
        )
        self.assertEqual(
            e["env"]["BRANCHE"], "${{ steps.comparaison.outputs.branche }}"
        )
        self.assertEqual(
            etape(FERMETURE_A_JOUR)["if"], "steps.comparaison.outputs.a_jour == 'true'"
        )
        titres = [e.get("name") for e in etapes()]
        fusion = titres.index("Active la fusion automatique")
        self.assertLess(titres.index(FERMETURE), fusion)
        self.assertLess(titres.index("Signale la reconstruction de la branche"), fusion)
        fusion = etape("Active la fusion automatique")
        self.assertEqual(fusion["if"], "steps.comparaison.outputs.nouvelle == 'true'")


DOCUSAURUS = {"PAQUET": "docusaurus-steami", "PREFIXE": "chore/suivre-docusaurus-"}


class TestDocusaurus(unittest.TestCase):
    """Le second paquet : ses propres branches, et la copie du service worker."""

    PAQUET = "@steamicc/docusaurus-steami"
    BRANCHE = "chore/suivre-docusaurus-v0-2-0"

    def ecrire(self, dossier):
        """Les deux paquets : le robot ne doit toucher que le sien."""
        ecrire_paquets(dossier, "0.12.1")
        for nom in ("package.json", "package-lock.json"):
            texte = (dossier / nom).read_text(encoding="utf-8")
            donnees = json.loads(texte)
            racine = donnees if nom == "package.json" else donnees["packages"][""]
            racine["dependencies"][self.PAQUET] = "0.1.0"
            if nom == "package-lock.json":
                donnees["packages"][f"node_modules/{self.PAQUET}"] = {
                    "version": "0.1.0"
                }
            (dossier / nom).write_text(
                json.dumps(donnees, indent=2) + "\n", encoding="utf-8"
            )

    def test_les_deux_paquets_sont_suivis_l_un_apres_l_autre(self):
        tache = flux()["jobs"]["suivre"]
        self.assertEqual(
            tache["strategy"],
            {
                "fail-fast": False,
                "max-parallel": 1,
                "matrix": {
                    "include": [
                        {"paquet": "board-connection", "prefixe": PREFIXE},
                        {
                            "paquet": DOCUSAURUS["PAQUET"],
                            "prefixe": DOCUSAURUS["PREFIXE"],
                        },
                    ]
                },
            },
        )
        self.assertEqual(
            tache["env"],
            {"PAQUET": "${{ matrix.paquet }}", "PREFIXE": "${{ matrix.prefixe }}"},
        )

    def test_comparaison(self):
        bac = BacNpm(self)
        self.ecrire(bac.travail)
        res, s, _ = bac.lancer(
            etape(COMPARAISON)["run"],
            {**DOCUSAURUS, "FAUX_NPM_VERSION": "0.2.0"},
            {"prs": [pr(20, PREFIXE + "v0-2-0")]},
        )
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(s.get("actuel"), "0.1.0")
        self.assertEqual(s.get("branche"), self.BRANCHE)
        self.assertEqual(s.get("ouvrir"), "true")

    def epingler(self, isolation):
        bac = BacNpm(self)
        origine = bac.dir / "origine.git"
        git("init", "-q", "--bare", "-b", "main", str(origine), cwd=bac.dir)
        shutil.rmtree(bac.travail)
        git("clone", "-q", str(origine), str(bac.travail), cwd=bac.dir)
        self.ecrire(bac.travail)
        (bac.travail / ".gitignore").write_text("node_modules\n", encoding="utf-8")
        (bac.travail / "static").mkdir()
        (bac.travail / "static" / "isolation.js").write_text("v1\n", encoding="utf-8")
        git("add", ".", cwd=bac.travail)
        git("commit", "-qm", "base", cwd=bac.travail)
        git("push", "-q", "origin", "HEAD:main", cwd=bac.travail)
        fichier = bac.dir / "bundle.json"
        fichier.write_text(bundle(), encoding="utf-8")
        env = {
            **DOCUSAURUS,
            "DERNIERE": "0.2.0",
            "BRANCHE": self.BRANCHE,
            "RECONSTRUIRE": "",
            "TETE": "",
            "FAUX_NPM_ATTEST": ATTESTATION,
            "FAUX_NPM_ISOLATION": isolation,
            "FAUX_TELECHARGEMENT": str(fichier),
        }
        res, _, _ = bac.lancer(etape(EPINGLAGE)["run"], env, {"prs": []})
        self.assertEqual(res.returncode, 0, res.stdout + res.stderr)
        self.assertEqual(
            git("log", "-1", "--format=%s", self.BRANCHE, cwd=origine),
            f"chore(configs): suivre {self.PAQUET} 0.2.0",
        )
        dependances = json.loads(
            git("show", f"{self.BRANCHE}:package.json", cwd=origine)
        )["dependencies"]
        self.assertEqual(dependances[self.PAQUET], "0.2.0")
        self.assertEqual(dependances[PAQUET], "0.12.1")
        return git(
            "diff", "--name-only", "main", self.BRANCHE, cwd=origine
        ).splitlines()

    def test_service_worker_inchange_deux_fichiers(self):
        self.assertEqual(
            sorted(self.epingler("v1\n")), ["package-lock.json", "package.json"]
        )

    def test_service_worker_change_recopie_dans_static(self):
        self.assertEqual(
            sorted(self.epingler("v2\n")),
            ["package-lock.json", "package.json", "static/isolation.js"],
        )

    def test_ne_ferme_que_ses_propres_pr(self):
        bac = BacNpm(self)
        _, _, appels = bac.lancer(
            etape(FERMETURE_A_JOUR)["run"],
            {**DOCUSAURUS, "EPINGLEE": "0.2.0"},
            {"prs": [pr(10, PREFIXE + "v0-2-0"), pr(11, self.BRANCHE)]},
        )
        self.assertEqual([a[2] for a in appels if a[:2] == ["pr", "close"]], ["11"])


class TestFichierDuWorkflow(unittest.TestCase):
    def test_declencheurs_et_garde_de_depot(self):
        on = flux()[True]  # PyYAML lit « on » comme un booléen
        self.assertIn("workflow_dispatch", on)
        self.assertIsNone(
            on["workflow_dispatch"]
        )  # sans entrée : le robot lit la version lui-même
        (cron,) = on["schedule"]
        self.assertRegex(cron["cron"], r"^\d+ \d+ \* \* \*$")
        self.assertEqual(
            flux()["jobs"]["suivre"]["if"],
            "github.repository == 'steamicc/wiki_steami'",
        )
        self.assertEqual(flux()["concurrency"]["group"], "suivre-connexion")

    def test_cron_different_des_autres_robots(self):
        autres = set()
        for f in FLUX.parent.glob("*.yml"):
            if f != FLUX:
                autres.update(
                    l.split("cron:")[1].strip(" '\"")
                    for l in f.read_text(encoding="utf-8").splitlines()
                    if "cron:" in l
                )
        self.assertNotIn(flux()[True]["schedule"][0]["cron"], autres)

    def test_node_comme_les_autres_workflows(self):
        build = yaml.safe_load((FLUX.parent / "build.yml").read_text(encoding="utf-8"))
        attendu = next(
            e
            for e in build["jobs"]["build"]["steps"]
            if "setup-node" in e.get("uses", "")
        )
        (node,) = [e for e in etapes() if "setup-node" in e.get("uses", "")]
        self.assertEqual(node["uses"], attendu["uses"])
        self.assertEqual(node["with"]["node-version"], attendu["with"]["node-version"])

    def test_un_refus_de_provenance_saute_les_etapes_suivantes(self):
        """L'étape d'épinglage échoue : GitHub saute les étapes suivantes (ouverture, fermeture
        des anciennes PR, fusion automatique) tant qu'aucune n'est forcée par always()/failure()."""
        titres = [e.get("name") for e in etapes()]
        for e in etapes()[titres.index(EPINGLAGE) + 1 :]:
            self.assertNotRegex(
                str(e.get("if", "")),
                r"always\(\)|failure\(\)|cancelled\(\)",
                e.get("name"),
            )

    def test_ne_modifie_que_les_deux_fichiers_du_paquet(self):
        run = etape(EPINGLAGE)["run"]
        self.assertIn("git add package.json package-lock.json", run)
        self.assertNotIn("git add .", run)
        self.assertNotIn("git add -A", run)


if __name__ == "__main__":
    unittest.main()
