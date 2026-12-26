// Galerie des démos Jacdac (docs/software/{micropython,arduino}/parcours/jacdac/demos/index.md) :
//   <FiltreDemos />
//   <GalerieDemos langage="micropython" theme="jouer" />
// Les titres des thèmes restent en Markdown dans la page (sommaire, ancres) : le filtre et les
// galeries, séparés, partagent donc le kit choisi par un petit magasin. La vidéo d'une carte
// se charge au survol ou au clavier ; sur un écran tactile, quand la carte est bien visible.
// Rien ne bouge si le système demande moins d'animations.
import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { KITS, THEMES, demosPour } from './demos.mjs';
import styles from './styles.module.css';

let kitChoisi = null;
const abonnes = new Set();
const magasin = {
  abonner(f) {
    abonnes.add(f);
    return () => abonnes.delete(f);
  },
  lire: () => kitChoisi,
  choisir(kit) {
    kitChoisi = kit;
    abonnes.forEach((f) => f());
  },
};
const useKit = () => useSyncExternalStore(magasin.abonner, magasin.lire, () => null);

export function FiltreDemos() {
  const choisi = useKit();
  // Un choix fait sur une autre page de démos ne doit pas cacher des cartes sur celle-ci.
  useEffect(() => () => magasin.choisir(null), []);
  return (
    <div className={styles.filtre} role="group" aria-label="Choisir les démos selon les modules">
      {[[null, 'Toutes'], ...Object.entries(KITS)].map(([kit, nom]) => (
        <button
          key={nom}
          type="button"
          className={styles.choix}
          aria-pressed={choisi === kit}
          onClick={() => magasin.choisir(kit)}
        >
          {nom} <span className={styles.nombre}>{demosPour(kit).length}</span>
        </button>
      ))}
    </div>
  );
}

function Carte({ demo, langage }) {
  const carte = useRef(null);
  const video = useRef(null);
  const [joue, setJoue] = useState(false);
  const image = useBaseUrl(`${demo.media}.webp`);
  const film = useBaseUrl(`${demo.media}.webm`);

  const jouer = (oui) =>
    setJoue(oui && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return undefined;
    const vue = new IntersectionObserver(([e]) => jouer(e.intersectionRatio >= 0.9), {
      threshold: [0, 0.9],
    });
    vue.observe(carte.current);
    return () => vue.disconnect();
  }, []);

  useEffect(() => {
    // La lecture peut être refusée (économie d'énergie) : l'image reste alors affichée.
    if (joue) video.current?.play().catch(() => {});
  }, [joue]);

  return (
    <Link
      ref={carte}
      to={`/docs/software/${langage}/parcours/jacdac/demos/${demo.id}`}
      className={styles.carte}
      // Pas onMouseEnter : Link de Docusaurus le remplace par le sien.
      onPointerEnter={(e) => e.pointerType === 'mouse' && jouer(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && jouer(false)}
      onFocus={() => jouer(true)}
      onBlur={() => jouer(false)}
    >
      <span className={styles.cadre}>
        <img src={image} alt="" width={640} height={360} loading="lazy" />
        {joue && (
          <video ref={video} src={film} poster={image} muted loop playsInline aria-hidden="true" />
        )}
      </span>
      <span className={styles.corps}>
        <span className={styles.titre}>{demo.titre}</span>
        <span className={styles.texte}>{demo.texte}</span>
        <span className={styles.modules}>
          <span className={styles.lecteur}>Modules : </span>
          {demo.modules.map((m, i) => (
            <React.Fragment key={m}>
              {i > 0 && <span className={styles.lecteur}>, </span>}
              <span className={styles.module}>{m}</span>
            </React.Fragment>
          ))}
        </span>
      </span>
    </Link>
  );
}

export default function GalerieDemos({ langage, theme }) {
  if (!THEMES.includes(theme)) throw new Error(`GalerieDemos : thème inconnu « ${theme} »`);
  const kit = useKit();
  const demos = demosPour(kit, theme);
  if (!demos.length)
    return <p className={styles.vide}>Pas de démo de ce thème avec ces modules.</p>;
  return (
    <div className={styles.galerie}>
      {demos.map((demo) => (
        <Carte key={demo.id} demo={demo} langage={langage} />
      ))}
    </div>
  );
}
