// Essais du bouton « Simuler » dans un navigateur, sur le site construit (build/), servi comme en
// ligne, sans en-tête d'isolation. Lancer : npm run build && npm run test:simuler
//
// NAVIGATEUR=firefox ou webkit : l'autre navigateur ; la CI n'essaie que Chromium. Au premier
// usage : npx playwright install chromium.
// Sous 32768 : au-dessus, une connexion sortante peut l'occuper.
const PORT = 4610;
const nom = process.env.NAVIGATEUR || 'chromium';

export default {
  testDir: 'e2e',
  fullyParallel: true,
  workers: process.env.CI ? 4 : 2,
  // Ces essais font partie d'un contrôle que toutes les PR attendent.
  timeout: 45_000,
  globalTimeout: 600_000,
  retries: 1,
  reporter: [['list', { printSteps: false }]],
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL: `http://localhost:${PORT}`,
    browserName: nom,
    viewport: { width: 1280, height: 800 },
    launchOptions: { args: nom === 'chromium' ? ['--mute-audio'] : [] },
  },
  webServer: {
    command: `npx docusaurus serve --host localhost --port ${PORT} --no-open`,
    url: `http://localhost:${PORT}/isolation.js`,
    reuseExistingServer: false,
  },
};
