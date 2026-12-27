// Composants disponibles dans toutes les pages Markdown sans import : le plugin
// remark des blocs MicroPython exécutables y insère <EssayerMicroPython> ;
// <LienSample id="page/exemple" /> renvoie vers un programme du sample ;
// <Blocs sample="page/exemple" alt="…" /> montre un sample en blocs (static/blocs/) ;
// <Bloc type="…" /> montre un bloc seul de l'éditeur, en ligne.
// <PhotosJacdac modules={['slider']} /> montre des modules Jacdac, avec le crédit.
// Docusaurus : swizzle par enveloppe (le thème d'origine reste la base).
import MDXComponents from '@theme-original/MDXComponents';
import EssayerMicroPython from '@steamicc/docusaurus-steami/essayer-micropython';
import LienSample from '@site/src/components/LienSample';
import Blocs from '@steamicc/docusaurus-steami/blocs';
import Bloc from '@steamicc/docusaurus-steami/bloc';
import PhotosJacdac from '@site/src/components/PhotosJacdac';
import EcouteurRadio from '@steamicc/docusaurus-steami/ecouteur-radio';

export default {
  ...MDXComponents,
  EssayerMicroPython,
  LienSample,
  Blocs,
  Bloc,
  EcouteurRadio,
  PhotosJacdac,
};
