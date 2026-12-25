// Ce que le lecteur fait dans chaque démo du bouton « Simuler », et l'effet attendu. Un scénario par
// programme, sous l'identifiant du sample (`<page>/<exemple>`), ou sous celui du bloc
// (`software/….md#<rang>`) pour un programme écrit dans la page. Un bloc `simuler` sans scénario
// fait échouer le contrôle.
//
//   avant({ page })          dès que la carte a le clavier, pendant le chargement (facultatif)
//   jouer({ page, carte })   le programme est en marche
//   finit: true              le programme se termine seul, pendant ou après jouer (facultatif)
//
// carte : creerCarte(), dans simuler.spec.mjs.
import { expect } from '@playwright/test';

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const led = (carte, couleur) => expect(carte.led).toHaveAttribute('data-couleur', couleur);

/** L'écran change après cette action. */
async function change(carte, action) {
  await carte.dessine();
  const avant = await carte.image();
  await action();
  await expect.poll(carte.image).not.toBe(avant);
}

/** Un appui de la durée d'un doigt : le programme ne lit les boutons que de temps en temps. */
const appuyer = (carte, name) => carte.bouton(name).click({ delay: 100 });

const regler = (carte, name, valeur) =>
  carte.cadre.getByRole('slider', { name, exact: true }).fill(valeur);

export const SCENARIOS = {
  'inovmicro/i01-led': {
    async jouer({ carte }) {
      await led(carte, 'bleue');
      await led(carte, 'eteinte');
      await led(carte, 'bleue');
    },
  },

  // Écrit dans la page. Le son lui-même ne s'entend pas ici.
  'software/micropython/apprendre/premiers-programmes/son.md#1': {
    async jouer({ page, carte }) {
      await carte.bouton('Activer le son').click();
      await expect(carte.bouton('Couper le son')).toBeVisible();
      await carte.bouton('Bouton A').hover();
      await page.mouse.down();
      await page.mouse.up();
    },
  },

  'inovmicro/i10-texte-ecran': { finit: true, jouer: ({ carte }) => carte.dessine() },

  'carte/premier-programme': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Température', '5'));
      await expect(carte.texte).toContainText('5 °C');
    },
  },

  'inovmicro/i09-inclinaison': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Inclinaison gauche / droite', '60'));
      await change(carte, () => carte.bouton('Retourner').click());
    },
  },

  'bases/variables': {
    jouer: ({ carte }) => change(carte, () => appuyer(carte, 'Bouton A')),
  },

  'bases/booleens': {
    async jouer({ carte }) {
      // Rien ne dit que le programme lit déjà les boutons : recommencer jusqu'à ce qu'il réponde.
      await expect(async () => {
        await appuyer(carte, 'Bouton A');
        await expect(carte.led).toHaveAttribute('data-couleur', 'verte', { timeout: 1000 });
      }).toPass({ timeout: 15_000 });
      await appuyer(carte, 'Bouton A');
      await led(carte, 'eteinte');
    },
  },

  'bases/hasard': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await expect(carte.texte).toContainText(/Dessiner|Lire|Danser|Ranger|Coder|Dormir/);
    },
  },

  'bases/conditions': {
    async jouer({ carte }) {
      await led(carte, 'verte');
      await regler(carte, 'Température', '10');
      await led(carte, 'bleue');
      await regler(carte, 'Température', '30');
      await led(carte, 'rouge');
    },
  },

  // Les deux boutons ensemble, avec les touches du clavier.
  'bases/et-ou-non': {
    async jouer({ page, carte }) {
      await page.keyboard.down('a');
      await led(carte, 'bleue');
      await page.keyboard.down('b');
      await led(carte, 'verte');
      await page.keyboard.up('a');
      await page.keyboard.up('b');
      await led(carte, 'eteinte');
    },
  },

  'bases/boucle-for': {
    finit: true,
    jouer: ({ carte }) => expect(carte.texte).toContainText('Partez !', { timeout: 10_000 }),
  },

  'bases/boucle-while': {
    finit: true,
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Distance', '100'));
      await expect(carte.texte).toContainText('Une main à');
    },
  },

  'bases/boucles-imbriquees': {
    finit: true,
    async jouer({ carte }) {
      await carte.dessine();
      await expect(carte.texte).toContainText('64 cases');
    },
  },

  'bases/listes': {
    jouer: ({ carte }) => change(carte, () => appuyer(carte, 'Croix : droite')),
  },

  'bases/listes-calculs': {
    finit: true,
    jouer: ({ carte }) => expect(carte.texte).toContainText('Moyenne :'),
  },

  'bases/texte': {
    finit: true,
    async jouer({ carte }) {
      await carte.dessine();
      await expect(carte.texte).toContainText('ellimaC');
    },
  },

  'bases/texte-formate': {
    async jouer({ carte }) {
      await regler(carte, 'Humidité', '80');
      await expect(carte.texte).toContainText('80 %');
    },
  },

  'bases/fonctions': {
    finit: true,
    jouer: ({ carte }) => expect(carte.texte).toContainText('Fini', { timeout: 10_000 }),
  },

  'bases/fonctions-resultat': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Température', '20'));
      await expect(carte.texte).toContainText('68.0 °F');
    },
  },

  'bases/erreurs': {
    finit: true,
    jouer: ({ carte }) => expect(carte.texte).toContainText('Total : 50'),
  },

  'inovmicro/t06-bases-micropython': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Rouge (A) ou bleu (B) ?');
      await appuyer(carte, 'Bouton A');
      await expect(carte.texte).toContainText(/Gagné !|Perdu !/);
    },
  },

  'bases/binaire': {
    jouer: ({ carte }) => change(carte, () => appuyer(carte, 'Croix : haut')),
  },

  'bases/code-secret': {
    finit: true,
    jouer: ({ carte }) => expect(carte.texte).toContainText('ERQMRXU VWHDPL'),
  },

  // L'aiguille avance seule.
  'bases/trigonometrie': { jouer: ({ carte }) => change(carte, async () => {}) },

  // Tenir A allume la LED, relâcher l'éteint.
  'inovmicro/i03-boutons': {
    async jouer({ page, carte }) {
      await expect(carte.led).toHaveAttribute('data-couleur', 'eteinte');
      await carte.bouton('Bouton A').hover();
      await page.mouse.down();
      await expect(carte.led).toHaveAttribute('data-couleur', 'rouge');
      await page.mouse.up();
      await expect(carte.led).toHaveAttribute('data-couleur', 'eteinte');
    },
  },

  // Le curseur à 5 °C change l'écran.
  'inovmicro/i11-thermometre': {
    async jouer({ carte }) {
      await carte.dessine();
      const avant = await carte.image();
      await carte.cadre.getByRole('slider', { name: 'Température' }).fill('5');
      await expect.poll(carte.image).not.toBe(avant);
    },
  },

  // Espace (MENU) juste après « Simuler » lance la partie ; perdue, MENU la relance.
  'activites/dino-steam': {
    avant: ({ page }) => page.keyboard.press(' '),
    async jouer({ page, carte }) {
      await carte.bouge();
      await carte.fige();
      await page.keyboard.press(' ');
      await carte.bouge();
    },
  },

  // Retournée, puis de nouveau face à soi.
  'projets/boule-magique': {
    async jouer({ carte }) {
      await carte.dessine();
      await appuyer(carte, 'Retourner');
      await pause(500);
      await appuyer(carte, 'Retourner');
      await expect(carte.texte).toContainText('Réponse :');
    },
  },

  'projets/de': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await appuyer(carte, 'Secouer');
      await expect(carte.texte).toContainText('Lancer : [');
    },
  },

  'projets/mot-sur-le-front': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await change(carte, () => regler(carte, 'Inclinaison avant / arrière', '90'));
      await pause(500);
      await appuyer(carte, 'Retourner');
      await expect(carte.texte).toContainText('Trouvé :');
    },
  },

  'projets/oeuf-cuillere': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await regler(carte, 'Inclinaison gauche / droite', '45');
      await expect(carte.texte).toContainText('Tenu', { timeout: 10_000 });
    },
  },

  'projets/pierre-feuille-ciseaux': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Croix : haut'));
      await expect(carte.texte).toContainText('Feuille contre');
    },
  },

  'projets/quiz-tables': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await expect(carte.texte).toContainText(/(Juste|Non) : \d/);
    },
  },

  'mcp23009e/reaction-timer': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText(/Manche 1\s+GO !/, { timeout: 15_000 });
      await appuyer(carte, 'Croix : haut');
      await expect(carte.texte).toContainText('Temps de réaction :');
    },
  },

  'projets/sept-secondes': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await appuyer(carte, 'Bouton A');
      await expect(carte.texte).toContainText('Temps :');
    },
  },

  // Refaire la première suite, d'une seule direction.
  'mcp23009e/simon': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('À répéter :');
      const [, nom] = (await carte.texte.textContent()).match(/Séquence :\s+(\w+)/);
      const sens = { UP: 'haut', DOWN: 'bas', LEFT: 'gauche', RIGHT: 'droite' }[nom];
      await appuyer(carte, `Croix : ${sens}`);
      await expect(carte.texte).toContainText('Correct !');
    },
  },

  'activites/snake': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton MENU'));
      await change(carte, () => appuyer(carte, 'Bouton A'));
    },
  },

  'activites/tic-tac-toe': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton MENU'));
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await change(carte, () => appuyer(carte, 'Bouton MENU'));
    },
  },

  // B tire seul : les appuis faits pendant le compte à rebours ne comptent pas.
  'projets/tir-a-la-corde': {
    async jouer({ carte }) {
      await expect(async () => {
        for (let i = 0; i < 5; i += 1) await carte.bouton('Bouton B').click({ delay: 40 });
        await expect(carte.texte).toContainText('Gagné par B', { timeout: 100 });
      }).toPass({ timeout: 25_000, intervals: [50] });
    },
  },
};
