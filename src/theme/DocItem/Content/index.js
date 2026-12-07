// Docusaurus : swizzle par enveloppe (le thème d'origine reste la base). Le
// sélecteur MicroPython | Arduino | Blocs précède le contenu des pages qui ont une
// jumelle ; ailleurs, il n'affiche rien.
import React from 'react';
import Content from '@theme-original/DocItem/Content';
import BasculeLangage from '@site/src/components/BasculeLangage';

export default function ContentWrapper(props) {
  return (
    <>
      <BasculeLangage />
      <Content {...props} />
    </>
  );
}
