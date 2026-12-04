import React from 'react';
import styles from './styles.module.css';

export default function BlocCode({ children }) {
  return children ? <div className={styles.codeExemple}>{children}</div> : null;
}

export function AccesConsole({ consoleRef }) {
  return (
    <button
      type="button"
      className={styles.accesConsole}
      onClick={() => {
        const console = consoleRef.current;
        if (!console) return;
        const reduire = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        console.focus({ preventScroll: true });
        console.scrollIntoView({ block: 'center', behavior: reduire ? 'auto' : 'smooth' });
      }}
    >
      Voir la console
    </button>
  );
}
