// Composants disponibles dans toutes les pages Markdown sans import : le plugin
// remark des blocs MicroPython exécutables y insère <EssayerMicroPython> ;
// <LienSample id="page/exemple" /> renvoie vers un programme du sample ;
// <Blocs sample="page/exemple" alt="…" /> montre un sample en blocs (static/blocs/) ;
// <Bloc type="…" /> montre un bloc seul de l'éditeur, en ligne.
// <PhotosJacdac modules={['slider']} /> montre des modules Jacdac, avec le crédit.
// Docusaurus : swizzle par enveloppe (le thème d'origine reste la base).
import MDXComponents from '@theme-original/MDXComponents';
import EssayerMicroPython from '@site/src/components/EssayerMicroPython';
import LienSample from '@site/src/components/LienSample';
import Blocs from '@site/src/components/Blocs';
import Bloc from '@site/src/components/Bloc';
import PhotosJacdac from '@site/src/components/PhotosJacdac';
import EcouteurRadio from '@site/src/components/EcouteurRadio';

export default {
  ...MDXComponents,
  EssayerMicroPython,
  LienSample,
  Blocs,
  Bloc,
  EcouteurRadio,
  PhotosJacdac,
};
