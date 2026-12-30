// Ce que le lecteur fait dans chaque démo du bouton « Simuler », et l'effet attendu. Un scénario par
// programme, sous l'identifiant du sample (`<page>/<exemple>`), ou sous celui du bloc
// (`software/….md#<rang>`) pour un programme écrit dans la page. Un bloc `simuler` sans scénario
// fait échouer le contrôle.
//
//   avant({ page })          dès que la carte a le clavier, pendant le chargement (facultatif)
//   jouer({ page, carte })   le programme est en marche
//   finit: true              le programme se termine seul, pendant ou après jouer (facultatif)
//
// carte : creerCarte(), dans @steamicc/docusaurus-steami (src/essais/index.mjs).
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

  // Musique. Le son lui-même ne s'entend pas ici.
  'mcp23009e/dpad-piano': {
    async jouer({ carte }) {
      await carte.bouton('Activer le son').click();
      await expect(async () => {
        await appuyer(carte, 'Croix : haut');
        await expect(carte.texte).toContainText('Note : UP', { timeout: 300 });
      }).toPass();
    },
  },

  'inovmicro/i06-code-morse': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Émetteur Morse prêt');
      await carte.bouton('Activer le son').click();
      await appuyer(carte, 'Bouton A');
      await appuyer(carte, 'Bouton B');
      await expect(carte.texte).toContainText('.-');
    },
  },

  'io/melodie': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('A : joyeuse');
      await appuyer(carte, 'Bouton A');
      await expect(carte.texte).toContainText('Mélodie joyeuse');
    },
  },

  'inovmicro/i07-musique': {
    async jouer({ carte }) {
      await carte.bouton('Activer le son').click();
      await expect(carte.bouton('Couper le son')).toBeVisible();
    },
  },

  'projets/metronome': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Croix : droite'));
      await appuyer(carte, 'Bouton A');
      await expect(carte.texte).toContainText('Tempo 110 à 4 temps');
      await led(carte, 'rouge');
    },
  },

  // Un point puis un tiret : la lettre A.
  'mcp23009e/morse-code': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('DOWN');
      await appuyer(carte, 'Croix : droite');
      await expect(carte.texte).toContainText('Point -> .');
      await carte.bouton('Croix : droite').click({ delay: 800 });
      await expect(carte.texte).toContainText('Tiret -> .-');
      await appuyer(carte, 'Croix : gauche');
      await expect(carte.texte).toContainText('Lettre : A');
    },
  },

  'mcp23009e/music-player': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Lecteur de mélodies');
      await carte.bouton('Activer le son').click();
      await appuyer(carte, 'Croix : haut');
      await expect(carte.bouton('Couper le son')).toBeVisible();
    },
  },

  'io/roi-de-la-montagne': {
    jouer: ({ carte }) => expect(carte.texte).toContainText('Tour 1'),
  },

  'inovmicro/i08-theremine-ecran': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Distance', '100'));
      await change(carte, () => regler(carte, 'Distance', '400'));
    },
  },

  'activites/tuner': {
    async jouer({ carte }) {
      await regler(carte, 'Bruit', '80');
      await regler(carte, 'Fréquence du son', '440');
      await expect(carte.texte).toContainText('Hz  A4');
    },
  },

  // Objets.
  'inovmicro/i12-alarme-mouvement': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Alarme prête');
      await regler(carte, 'Distance', '1000');
      await appuyer(carte, 'Bouton MENU');
      await expect(carte.texte).toContainText('Alarme ARMÉE');
      await pause(1500);
      await regler(carte, 'Distance', '100');
      await expect(carte.texte).toContainText('Présence détectée !');
    },
  },

  'projets/badge': {
    async jouer({ carte }) {
      await carte.bouge();
      await appuyer(carte, 'Retourner');
      await carte.fige();
      await appuyer(carte, 'Retourner');
      await carte.bouge();
    },
  },

  'projets/bougie': {
    async jouer({ carte }) {
      await regler(carte, 'Bruit', '95');
      await expect(carte.texte).toContainText('Éteinte');
      await regler(carte, 'Bruit', '40');
      await expect(async () => {
        await appuyer(carte, 'Bouton A');
        await expect(carte.texte).toContainText('Allumée', { timeout: 500 });
      }).toPass();
    },
  },

  'activites/clap-led': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Taper des mains');
      await appuyer(carte, 'Taper dans les mains');
      await led(carte, 'bleue');
    },
  },

  'mcp23009e/combination-lock': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Saisir la séquence');
      const saisie = [];
      for (const [sens, nom] of [
        ['haut', 'UP'],
        ['haut', 'UP'],
        ['bas', 'DOWN'],
        ['gauche', 'LEFT'],
        ['droite', 'RIGHT'],
      ]) {
        await appuyer(carte, `Croix : ${sens}`);
        saisie.push(nom);
        await expect(carte.texte).toContainText(`Saisie : ${saisie.join('-')}`);
      }
      await expect(carte.texte).toContainText('OUVERT');
    },
  },

  'inovmicro/i14-minuteur': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await change(carte, () => pause(1000));
    },
  },

  'projets/respiration': {
    async jouer({ carte }) {
      await carte.bouge();
      await appuyer(carte, 'Bouton A');
      await carte.fige();
    },
  },

  // La créature réclame après une seconde ; son menu suit alors la croix.
  'bq27441/tamagotchi': {
    async jouer({ carte }) {
      await carte.dessine();
      await pause(3000);
      await change(carte, () => appuyer(carte, 'Croix : bas'));
    },
  },

  'projets/tortue': {
    async jouer({ carte }) {
      for (const dessin of ['Étoile', 'Spirale', 'Rosace']) {
        await change(carte, () => appuyer(carte, 'Bouton A'));
        await expect(carte.texte).toContainText(dessin);
      }
    },
  },

  'projets/tour-de-magie': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Champ au repos');
      await regler(carte, 'Aimant', '100');
      await expect(carte.texte).toContainText('Abracadabra !');
    },
  },

  // Instruments.
  'projets/etages': {
    async jouer({ carte }) {
      await carte.dessine();
      await regler(carte, 'Pression', '1000');
      await expect(carte.texte).toContainText('Étages : 1');
    },
  },

  'projets/morse-micro': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText("J'écoute");
      await regler(carte, 'Bruit', '90');
      await pause(600);
      await regler(carte, 'Bruit', '40');
      await expect(carte.texte).toContainText('Lettre : T');
    },
  },

  'projets/isolant-phonique': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('A : mesurer');
      await regler(carte, 'Bruit', '80');
      await appuyer(carte, 'Bouton A');
      await expect(carte.texte).toContainText('Référence :', { timeout: 10_000 });
      await regler(carte, 'Bruit', '70');
      await appuyer(carte, 'Bouton B');
      await expect(carte.texte).toContainText(/Matériau 1 : \d/, { timeout: 10_000 });
    },
  },

  'projets/podometre': {
    async jouer({ carte }) {
      await carte.dessine();
      await appuyer(carte, 'Secouer');
      await expect(carte.texte).toContainText('Pas : 1');
    },
  },

  'activites/sound-meter': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Bruit', '90'));
      await expect(carte.texte).toContainText(/(8[5-9]|9\d)\.\d dB SPL/);
    },
  },

  'steami-screen/station-env': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Température', '35'));
      await expect(carte.texte).toContainText('T:35');
    },
  },

  'projets/thermometre-mini-maxi': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Température', '35'));
      await expect(carte.texte).toContainText('maxi: 35');
    },
  },

  'projets/visage-confort': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Température', '45'));
      await expect(carte.texte).toContainText('CHAUD');
      await change(carte, () => regler(carte, 'Température', '10'));
      await expect(carte.texte).toContainText('FROID');
    },
  },

  // L'ordre est tiré au hasard : attendre qu'il arrive, sans y répondre.
  'projets/reflexes': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await expect(carte.texte).toContainText('Manche 1 : ', { timeout: 20_000 });
    },
  },

  'projets/instrument-air': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Distance', '80'));
      await expect(carte.texte).toContainText('DO medium : 523 Hz');
      await change(carte, () => regler(carte, 'Inclinaison gauche / droite', '40'));
      await expect(carte.texte).toContainText('DO aigu : 1046 Hz');
    },
  },

  'projets/vitesse': {
    async jouer({ carte }) {
      await expect(async () => {
        await regler(carte, 'Distance', '1000');
        await pause(1000);
        await regler(carte, 'Distance', '400');
        await pause(1000);
        await regler(carte, 'Distance', '100');
        await expect(carte.texte).toContainText('m/s, en', { timeout: 1000 });
      }).toPass();
    },
  },

  'steami-board/weather-station': {
    jouer: ({ carte }) => change(carte, () => appuyer(carte, 'Bouton A')),
  },

  // Modèles.
  'projets/etats-matiere': {
    async jouer({ carte }) {
      await regler(carte, 'Température', '10');
      await expect(carte.texte).toContainText('Solide à 10');
      await regler(carte, 'Température', '40');
      await expect(carte.texte).toContainText('Gaz à 40');
    },
  },

  'projets/jeu-de-la-vie': {
    async jouer({ carte }) {
      await expect(async () => {
        await appuyer(carte, 'Bouton A');
        await expect(carte.texte).toContainText('cellules', { timeout: 500 });
      }).toPass();
    },
  },

  'projets/pi-au-hasard': { finit: true, jouer: ({ carte }) => carte.bouge() },

  // Les capteurs dont le programme importe le pilote lui-même.
  'ism330dl/falling-blocks': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await change(carte, () => regler(carte, 'Inclinaison gauche / droite', '45'));
    },
  },

  // Un labyrinthe tiré au hasard : l'un des deux sens est libre au départ.
  'ism330dl/maze-game': {
    async jouer({ carte }) {
      await carte.dessine();
      await change(carte, async () => {
        for (const valeur of ['-45', '45', '0'])
          for (const axe of ['Inclinaison avant / arrière', 'Inclinaison gauche / droite']) {
            await regler(carte, axe, valeur);
            await pause(500);
          }
      });
    },
  },

  'vl53l1x/parking-sensor': {
    async jouer({ carte }) {
      await regler(carte, 'Distance', '100');
      await expect(carte.texte).toContainText(/Distance : (9\d|10\d) mm/);
    },
  },

  'ism330dl/spirit-level': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Incliner la carte');
      await change(carte, () => regler(carte, 'Inclinaison gauche / droite', '20'));
    },
  },

  'lis2mdl/metal-detector': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Approcher un objet', { timeout: 10_000 });
      await regler(carte, 'Aimant', '100');
      await expect(carte.texte).toContainText('ALERTE');
    },
  },
};
