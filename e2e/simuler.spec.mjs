// Chaque programme à simuler du wiki, comme un lecteur l'essaie : le déroulé est dans le paquet
// partagé avec le wiki du LAB, les gestes dans scenarios.mjs. Les blocs sont trouvés dans les pages
// (blocs.mjs).
import { expect, test } from '@playwright/test';
import { essayerDemos } from '@steamicc/docusaurus-steami/essais';
import { blocsSimuler } from './blocs.mjs';
import { SCENARIOS } from './scenarios.mjs';

essayerDemos({
  ...{ test, expect },
  blocs: await blocsSimuler(),
  scenarios: SCENARIOS,
  deblocage:
    'Pour débloquer une PR, retirer le mot « simuler » et la consigne du bloc de cette page ' +
    '(CONTRIBUTING.md, « Simuler un programme »).',
});
