// Vue interactive des points de test (page docs/hardware/pin-mapping/test-points.md) :
//   <PointsDeTest version="v1c" />
// La photo d'une face de la carte, chaque TP cliquable. Au survol, au toucher ou au clavier,
// une fiche donne son signal, sa description et sa section. Des puces filtrent par section,
// un champ cherche par numéro ou par signal.
// Données : src/data/points-de-test.json (fiches, tirées des tableaux de la page par
// scripts/points-de-test.mjs) et src/data/points-de-test-positions.json (positions sur les
// photos, produites hors du dépôt) : ne pas les modifier à la main.
import React, { useMemo, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import positions from '@site/src/data/points-de-test-positions.json';
import fiches from '@site/src/data/points-de-test.json';
import { autreFace, pointCourant, pointsAffiches } from './logique.mjs';
import styles from './styles.module.css';

const FACES = [
  { id: 'recto', nom: 'Face avant' },
  { id: 'verso', nom: 'Face arrière' },
];
const NOM_VERSION = { v1b: 'V1b', v1c: 'V1c' };
const RAYON = 11; // rayon des cercles, en pixels de la photo (700 px de large)

function titreSection(id) {
  return fiches.sections.find((s) => s.id === id)?.titre ?? '';
}

function Fiche({ point, face }) {
  if (!point) {
    return (
      <p className={styles.aide}>
        Survoler, toucher ou sélectionner au clavier un point pour afficher sa fiche. Les puces et
        la recherche mettent en avant les points concernés.
      </p>
    );
  }
  const note = positions.notes[point.tp];
  return (
    <dl className={styles.ficheContenu}>
      <dt className={styles.nomTp}>{point.tp}</dt>
      <dd>
        {point.info ? (
          <>
            <code>{point.info.signal}</code>
            {point.info.description && <p>{point.info.description}</p>}
            <p className={styles.section}>Section : {titreSection(point.info.section)}</p>
          </>
        ) : (
          <p>Point non décrit dans les tableaux de cette page.</p>
        )}
        <p className={styles.section}>
          {FACES.find((f) => f.id === face).nom}
          {note ? `, ${note}` : ''}
        </p>
      </dd>
    </dl>
  );
}

export default function PointsDeTest({ version = 'v1c' }) {
  const [face, setFace] = useState('verso');
  const [section, setSection] = useState(null);
  const [recherche, setRecherche] = useState('');
  const [choisi, setChoisi] = useState(null);
  const [survol, setSurvol] = useState(null);

  const vue = positions.versions[version][face];
  const autre = face === 'recto' ? 'verso' : 'recto';
  const filtre = { section, recherche };
  const points = useMemo(
    () => pointsAffiches(vue.points, fiches.points, { section, recherche }),
    [vue, section, recherche],
  );
  const nActifs = points.filter((p) => p.actif).length;
  const nAutre = autreFace(positions.versions[version][autre].points, fiches.points, filtre);
  const courant = pointCourant(points, survol, choisi);
  const image = useBaseUrl(vue.image);

  const changerFace = (f) => {
    setFace(f);
    setChoisi(null);
    setSurvol(null);
  };
  const basculer = (tp) => setChoisi((c) => (c === tp ? null : tp));

  return (
    <div className={styles.cadre}>
      <div className={styles.commandes}>
        <div className={styles.groupe} role="group" aria-label="Face de la carte">
          {FACES.map((f) => (
            <button
              key={f.id}
              type="button"
              className={styles.bouton}
              aria-pressed={face === f.id}
              onClick={() => changerFace(f.id)}
            >
              {f.nom}
            </button>
          ))}
        </div>
        <label className={styles.recherche}>
          Rechercher
          <input
            type="search"
            value={recherche}
            placeholder="TP50, 3V3, NRST…"
            onChange={(e) => setRecherche(e.target.value)}
          />
        </label>
      </div>
      <div className={styles.puces} role="group" aria-label="Section">
        <button
          type="button"
          className={styles.puce}
          aria-pressed={section === null}
          onClick={() => setSection(null)}
        >
          Toutes
        </button>
        {fiches.sections.map((s) => (
          <button
            key={s.id}
            type="button"
            className={styles.puce}
            aria-pressed={section === s.id}
            onClick={() => setSection(section === s.id ? null : s.id)}
          >
            {s.titre}
          </button>
        ))}
      </div>

      <div className={styles.vue}>
        <div className={styles.photo}>
          <img
            src={image}
            width={vue.largeur}
            height={vue.hauteur}
            alt={`${FACES.find((f) => f.id === face).nom} de la STeaMi ${NOM_VERSION[version]}, avec ses points de test`}
          />
          <svg
            className={styles.calque}
            viewBox={`0 0 ${vue.largeur} ${vue.hauteur}`}
            role="group"
            aria-label={`Points de test, ${FACES.find((f) => f.id === face).nom.toLowerCase()}`}
          >
            {points.map((p) => {
              const enAvant = p.tp === courant?.tp;
              return (
                <g
                  key={p.tp}
                  className={[
                    styles.point,
                    p.actif ? '' : styles.estompe,
                    enAvant ? styles.enAvant : '',
                  ].join(' ')}
                  role="button"
                  tabIndex={p.actif ? 0 : -1}
                  aria-pressed={choisi === p.tp}
                  aria-label={p.info ? `${p.tp} : ${p.info.signal}` : p.tp}
                  onMouseEnter={() => setSurvol(p.tp)}
                  onMouseLeave={() => setSurvol(null)}
                  onFocus={() => setSurvol(p.tp)}
                  onBlur={() => setSurvol(null)}
                  onClick={() => basculer(p.tp)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      basculer(p.tp);
                    }
                  }}
                >
                  <circle cx={p.x} cy={p.y} r={RAYON * 1.8} className={styles.cible} />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={enAvant ? RAYON * 1.3 : RAYON}
                    className={styles.cercle}
                  />
                  {enAvant && (
                    <text x={p.x + RAYON * 1.6} y={p.y} className={styles.etiquette}>
                      {p.tp}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        <aside className={styles.fiche} aria-live="polite">
          <Fiche point={courant} face={face} />
          <p className={styles.compte}>
            {nActifs === 0
              ? 'Aucun point retenu'
              : `${nActifs} point${nActifs > 1 ? 's' : ''} retenu${nActifs > 1 ? 's' : ''}`}{' '}
            sur cette face.
            {nAutre > 0 && (
              <>
                {' '}
                <button type="button" className={styles.lien} onClick={() => changerFace(autre)}>
                  {nAutre} sur la {FACES.find((f) => f.id === autre).nom.toLowerCase()}
                </button>
              </>
            )}
          </p>
        </aside>
      </div>
    </div>
  );
}
