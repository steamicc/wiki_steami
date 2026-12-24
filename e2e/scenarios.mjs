// Ce que le lecteur fait dans chaque démo du bouton « Simuler », et l'effet attendu. Un scénario par
// programme, sous l'identifiant du sample (`<page>/<exemple>`), ou sous celui du bloc
// (`software/….md#<rang>`) pour un programme écrit dans la page. Un bloc `simuler` sans scénario
// fait échouer le contrôle.
//
//   avant({ page })          dès que la carte a le clavier, pendant le chargement (facultatif)
//   jouer({ page, carte })   le programme est en marche
//
// carte : creerCarte(), dans simuler.spec.mjs.
import { expect } from '@playwright/test';

export const SCENARIOS = {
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
};
