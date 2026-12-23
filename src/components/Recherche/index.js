// Recherche dans le wiki : un bouton dans la barre de navigation (ou Ctrl+K) ouvre une
// fenêtre. L'index, écrit au build par plugins/recherche.js, n'est chargé qu'à la première
// ouverture. Les règles de choix et de présentation sont dans logique.mjs.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { annonce, choixInitial, CHOIX, filtres, presenter, TOUS } from './logique.mjs';
import styles from './styles.module.css';

const PAR_LOT = 8;
const ATTENTE_MS = 200;

let moteur; // promesse du module Pagefind, partagée par toutes les ouvertures

function chargerMoteur(adresse) {
  moteur ??= import(/* webpackIgnore: true */ adresse)
    .then(async (pagefind) => {
      await pagefind.init();
      return pagefind;
    })
    .catch((erreur) => {
      moteur = undefined; // réseau coupé : une nouvelle frappe réessaie
      throw erreur;
    });
  return moteur;
}

function Loupe() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m13 13 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Resultat({ resultat, fermer }) {
  const { url, titre, fil, langage, extrait, sections } = resultat;
  return (
    <li className={styles.resultat}>
      <Link to={url} onClick={fermer} className={styles.page} data-resultat>
        <span className={styles.titre}>
          {titre}
          {langage && <span className={styles.langage}>{langage}</span>}
        </span>
        {fil && <span className={styles.fil}>{fil}</span>}
        {/* Extrait d'une page du wiki, échappé par Pagefind : seules balises, <mark>. */}
        <span className={styles.extrait} dangerouslySetInnerHTML={{ __html: extrait }} />
      </Link>
      {sections.map((s) => (
        <Link key={s.url} to={s.url} onClick={fermer} className={styles.section} data-resultat>
          {s.titre}
        </Link>
      ))}
    </li>
  );
}

function Fenetre({ fermer, chemin }) {
  const dialogue = useRef(null);
  const [texte, setTexte] = useState('');
  const [choix, setChoix] = useState(() => choixInitial(chemin));
  const [lot, setLot] = useState(PAR_LOT);
  const [etat, setEtat] = useState({ total: null, pages: [] });
  const [panne, setPanne] = useState(false);
  const adresseMoteur = useBaseUrl('/pagefind/pagefind.js');

  useEffect(() => {
    dialogue.current.showModal();
  }, []);

  useEffect(() => {
    const demande = texte.trim();
    if (!demande) {
      setEtat({ total: null, pages: [] });
      return undefined;
    }
    let perime = false;
    const minuterie = setTimeout(async () => {
      try {
        const pagefind = await chargerMoteur(adresseMoteur);
        const { results } = await pagefind.search(demande, { filters: filtres(choix) });
        const pages = await Promise.all(results.slice(0, lot).map((r) => r.data()));
        if (perime) return;
        setPanne(false);
        setEtat({ total: results.length, pages: pages.map((p) => presenter(p)) });
      } catch {
        if (!perime) setPanne(true);
      }
    }, ATTENTE_MS);
    return () => {
      perime = true;
      clearTimeout(minuterie);
    };
  }, [texte, choix, lot, adresseMoteur]);

  // Flèches : passer du champ aux résultats et d'un résultat à l'autre.
  function auClavier(e) {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const liens = [...dialogue.current.querySelectorAll('[data-resultat]')];
    const rang = liens.indexOf(document.activeElement);
    const champ = dialogue.current.querySelector('input');
    if (rang < 0 && document.activeElement !== champ) return;
    e.preventDefault();
    const suivant = rang + (e.key === 'ArrowDown' ? 1 : -1);
    if (suivant < 0) champ.focus();
    else liens[suivant]?.focus();
  }

  function valider(e) {
    e.preventDefault();
    dialogue.current.querySelector('[data-resultat]')?.click();
  }

  const { total, pages } = etat;
  return (
    <dialog
      ref={dialogue}
      className={styles.fenetre}
      aria-label="Rechercher dans le wiki"
      onClose={fermer}
      onKeyDown={auClavier}
      onClick={(e) => e.target === dialogue.current && fermer()}
    >
      <div className={styles.cadre}>
        <form className={styles.entete} role="search" onSubmit={valider}>
          <input
            type="search"
            className={styles.champ}
            placeholder="Un composant, une fonction, un projet…"
            aria-label="Rechercher dans le wiki"
            autoComplete="off"
            autoFocus
            value={texte}
            onChange={(e) => {
              setTexte(e.target.value);
              setLot(PAR_LOT);
            }}
          />
          <button type="button" className={styles.fermer} onClick={fermer}>
            Fermer
          </button>
        </form>
        <div className={styles.choix} role="group" aria-label="Langage">
          {CHOIX.map(({ id, libelle }) => (
            <button
              key={id}
              type="button"
              aria-pressed={choix === id}
              onClick={() => {
                setChoix(id);
                setLot(PAR_LOT);
              }}
            >
              {libelle}
            </button>
          ))}
        </div>
        <div className={styles.liste}>
          <p className={styles.annonce} role="status">
            {panne
              ? "La recherche n'a pas pu se charger. Vérifier la connexion, puis réessayer."
              : total !== null && annonce(total)}
          </p>
          {!panne && total === 0 && choix !== TOUS && (
            <button type="button" className={styles.suite} onClick={() => setChoix(TOUS)}>
              Chercher dans tout le wiki
            </button>
          )}
          {!panne && (
            <ul>
              {pages.map((p) => (
                <Resultat key={p.url} resultat={p} fermer={fermer} />
              ))}
            </ul>
          )}
          {!panne && total > pages.length && pages.length > 0 && (
            <button type="button" className={styles.suite} onClick={() => setLot(lot + PAR_LOT)}>
              Afficher plus de résultats
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Recherche() {
  const { pathname } = useLocation();
  const [ouverte, setOuverte] = useState(false);
  const fermer = useCallback(() => setOuverte(false), []);

  useEffect(() => {
    function raccourci(e) {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOuverte(true);
      }
    }
    window.addEventListener('keydown', raccourci);
    return () => window.removeEventListener('keydown', raccourci);
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.bouton}
        onClick={() => setOuverte(true)}
        aria-label="Rechercher"
        aria-keyshortcuts="Control+K Meta+K"
        title="Rechercher (Ctrl+K)"
      >
        <Loupe />
        <span className={styles.libelle}>Rechercher</span>
      </button>
      {/* Hors de la barre de navigation, dont les styles s'appliqueraient à la fenêtre. */}
      {ouverte && createPortal(<Fenetre fermer={fermer} chemin={pathname} />, document.body)}
    </>
  );
}
