import React, {
  Suspense,
  lazy,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { usePluginData } from '@docusaurus/useGlobalData';
import { ETAT_INITIAL, carte } from './carte.mjs';
import {
  ETAPE_CONFIRMATION,
  ETAPE_PRET,
  TITRE_CONFIRMATION,
  clicTeleverser,
  suiteReponse,
} from './confirmation.mjs';
import Encart, { confirmation as questionConfirmation } from './Encart';
import { ETAT_INITIAL_DAPLINK, encartVisible, verificationDaplink } from './daplink.mjs';
import EtapesDaplink from './EtapesDaplink';
import { LimiteChargement } from './limite.mjs';
import {
  ETAT_INITIAL_PILE,
  TEXTE_PILE_INDISPONIBLE,
  controlesOccupes,
  erreurCarteVisible,
  estOccupee,
  operateurSurCarte,
  pileRadioVisible,
  relaisPile,
} from '../PileRadio/etat.mjs';
import {
  LIBELLES_STATUT,
  TEXTE_ACCES_REFUSE,
  URL_REGLES_UDEV,
  affichageProgression,
  estEnBas,
  etatWebUSB,
  idValide,
  messageStatut,
  nomFichier,
  sourceValide,
  statutCarte,
  telechargerExemple,
  urlBin,
  voyantVisible,
} from './logique.mjs';
import BlocCode, { AccesConsole } from './BlocCode';
import styles from './styles.module.css';

// Bouton « Vérifier la pile radio » : chargé à la demande, seulement sous un
// exemple Bluetooth (pileRadioVisible : BLE/… de la bibliothèque, croquis du
// sample qui incluent STM32duinoBLE.h, liste fournie par plugins/croquis-ble.js).
// Les autres pages n'en chargent ni le code ni les effets de module (retenue de la carte et de l'onglet). Une
// fois chargé, il branche son parcours sur relaisPile (etat.mjs), que lisent
// les blocs de la page. S'il ne se charge pas, LimiteChargement le remplace
// par un message et l'exemple reste utilisable.
const PileRadio = lazy(() => import('../PileRadio'));

// confirmation : sans bouton « Téléverser », la question « Lancer quand même »
// n'existe pas ; ce qui est modifié reste dit avant le lien.
function Telechargement({ id, source, href, confirmation }) {
  return (
    <>
      {confirmation && (
        <p className={styles.telechargement}>
          <strong>{TITRE_CONFIRMATION}</strong> {confirmation}
        </p>
      )}
      <p className={styles.telechargement}>
        <a href={href} download={nomFichier(id, source)}>
          Télécharger le .bin
        </a>{' '}
        Glisser ce fichier sur le lecteur STEAMI de la carte.
      </p>
    </>
  );
}

// État de la carte : pastille de couleur et libellé, jamais la couleur seule.
// Pas de région aria-live : chaque exemple de la page l'affiche, une
// annonce serait répétée autant de fois. Les annonces passent par les
// messages de l'exemple cliqué. libelle : remplace celui du statut (le
// composant MicroPython dit « installation » au lieu de « téléversement »).
export function EtatCarte({ statut, libelle }) {
  return (
    <p className={styles.etatCarte}>
      <span className={styles.pastille} data-statut={statut} aria-hidden="true" />
      Carte : {libelle ?? LIBELLES_STATUT[statut]}
    </p>
  );
}

// Voyant d'activité série : la clé change à chaque signal (au plus dix par
// seconde, voir activiteASignaler), ce qui recrée le voyant et rejoue son
// clignotement CSS. Avec « réduire les animations », il reste allumé dès que
// des données sont arrivées.
function VoyantSerie({ activite }) {
  const actif = activite > 0;
  return (
    <p className={styles.etatCarte}>
      <span
        key={activite}
        className={styles.voyant}
        data-actif={actif ? 'oui' : 'non'}
        aria-hidden="true"
      />
      Réception série : {actif ? 'données reçues' : 'en attente'}
    </p>
  );
}

// Barre native : les lecteurs d'écran en donnent la valeur. Tant que DAP.js
// n'a pas commencé à écrire, elle est indéterminée (pas d'attribut value) et
// annonce la préparation de la carte. Le texte écrit à côté est pour les yeux
// seulement : « Téléversement en cours… » est déjà annoncé. libelle : nom de
// la barre pour les lecteurs d'écran.
export function Progression({ progression, libelle = 'Progression du téléversement' }) {
  const { valeur, texte } = affichageProgression(progression);
  return (
    <div className={styles.progression}>
      <progress
        className={styles.barre}
        max={100}
        value={valeur ?? undefined}
        aria-label={libelle}
      />
      <span aria-hidden="true">{texte}</span>
    </div>
  );
}

function Controles({ id, source, href, confirmation, children }) {
  const croquisBle = usePluginData('wiki-croquis-ble');
  const etat = useSyncExternalStore(
    carte.abonner,
    () => carte.etat,
    () => ETAT_INITIAL,
  );
  // Vérification de la pile radio (exemples BLE) : une seule par page, lue
  // par le relais (état initial tant que PileRadio n'est pas chargé). Tant
  // qu'elle tient la carte, Téléverser et Déconnecter sont inactifs sous
  // tous les exemples.
  const etatPile = useSyncExternalStore(
    relaisPile.abonner,
    () => relaisPile.etat,
    () => ETAT_INITIAL_PILE,
  );
  const idOperateur = useSyncExternalStore(
    relaisPile.abonner,
    () => relaisPile.idOperateur,
    () => null,
  );
  // DAPLink plus ancien que celui du wiki : un seul encart pour la page,
  // affiché sous l'exemple dont « Connecter la carte » a lancé la
  // vérification, même après un clic sous un autre. Il reste après une
  // déconnexion (redémarrage en MAINTENANCE pendant la mise à jour). Sur une
  // page BLE, il se masque tant que « Vérifier la pile radio » affiche ses
  // propres étapes du DAPLink (encartVisible).
  const etatDaplink = useSyncExternalStore(
    verificationDaplink.abonner,
    () => verificationDaplink.etat,
    () => ETAT_INITIAL_DAPLINK,
  );
  const pileOccupee = estOccupee(etatPile);
  const occupee = controlesOccupes(etat, etatPile);
  const urlDapjs = useBaseUrl('/vendor/dapjs-2.3.0/dap.umd.js');
  const urlFirmwareJson = useBaseUrl('/daplink/firmware.json');
  const urlFirmwareBin = useBaseUrl('/daplink/firmware.bin');
  const consoleRef = useRef(null);
  const connecterRef = useRef(null);
  const televerserRef = useRef(null);
  // Question « Lancer quand même » en attente (exemple avec confirmation).
  const [etape, setEtape] = useState(ETAPE_PRET);
  // Une vérification du DAPLink a été lancée depuis ce bloc, depuis son
  // affichage : l'encart qui en sort prend le focus. Au retour sur une page
  // (navigation sans rechargement), l'encart d'une vérification plus ancienne
  // se réaffiche sans prendre le focus ni faire défiler la page.
  const [verifieIci, setVerifieIci] = useState(false);
  // Après « Déconnecter », le bouton cliqué disparaît : le focus passe à
  // « Connecter la carte », qui le remplace, au lieu de retomber sur la page.
  const refocaliserRef = useRef(false);
  // Pendant une connexion ou un téléversement lancé depuis cet exemple, le
  // bouton cliqué est grisé, voire remplacé : il perd le focus. À la fin de
  // l'opération, le focus revient sur le bouton suivant de cet exemple.
  const focaliserApresRef = useRef(false);
  // Le lecteur était-il en bas de la console à son dernier défilement ?
  const colleRef = useRef(true);

  // Statut et erreur ne s'affichent que sous l'exemple cliqué en dernier.
  // Vérification de la pile radio en erreur sous cet exemple : son message
  // remplace celui de la carte, qui parlerait de MicroPython.
  const clique = etat.dernierClic === id;
  const erreur = clique && erreurCarteVisible(etatPile, id) ? etat.erreur : null;
  const montrerConsole = etat.programmeActif === id && etat.lignes.length > 0;

  // La console suit les nouvelles lignes, sauf si le lecteur est remonté.
  useLayoutEffect(() => {
    const pre = consoleRef.current;
    if (!pre) {
      colleRef.current = true;
      return;
    }
    if (colleRef.current) pre.scrollTop = pre.scrollHeight;
  }, [etat.lignes, montrerConsole]);

  // Valeur de etat.connectee au rendu précédent, pour ne réagir qu'au passage
  // de connectée à déconnectée (et pas au montage du composant).
  const connecteeAvantRef = useRef(etat.connectee);

  useLayoutEffect(() => {
    const vientDeSeDeconnecter = connecteeAvantRef.current && !etat.connectee;
    connecteeAvantRef.current = etat.connectee;
    if (etat.connectee) return;
    if (refocaliserRef.current) {
      refocaliserRef.current = false;
      connecterRef.current?.focus();
      return;
    }
    // Carte débranchée hors de toute opération : « Téléverser » et
    // « Déconnecter » disparaissent. Si le focus est retombé sur la page, il
    // passe à « Connecter la carte » de l'exemple cliqué en dernier.
    // Comportement non couvert par les tests (pas de rendu du composant).
    if (!vientDeSeDeconnecter || !clique) return;
    const actif = document.activeElement;
    if (actif && actif !== document.body) return;
    connecterRef.current?.focus();
  }, [etat.connectee, clique]);

  // Opération finie : « Téléverser » si la carte est connectée, sinon
  // « Connecter la carte » (connexion échouée). Seulement si le focus est
  // perdu (retombé sur la page) : s'il est ailleurs, le lecteur l'y a mis.
  useLayoutEffect(() => {
    if (etat.occupee || !focaliserApresRef.current) return;
    focaliserApresRef.current = false;
    const actif = document.activeElement;
    if (actif && actif !== document.body) return;
    (etat.connectee ? televerserRef : connecterRef).current?.focus();
  }, [etat.occupee, etat.connectee]);

  // Clic sur « Téléverser » : avec une confirmation, la question s'ouvre et
  // rien ne part avant « Lancer quand même ».
  function surClicTeleverser() {
    const suite = clicTeleverser(confirmation);
    setEtape(suite.etape);
    if (suite.televerser) televerser();
  }

  // Réponse à la question. La carte a pu être prise pendant qu'elle était
  // ouverte (débranchée, vérification de la pile radio) : le téléversement ne
  // part que si elle est encore libre.
  function surReponse(reponse) {
    const libre = carte.etat.connectee && !carte.etat.occupee && !estOccupee(relaisPile.etat);
    const suite = suiteReponse(reponse, libre);
    setEtape(suite.etape);
    if (suite.televerser) televerser();
    // Rien ne démarre : aucun changement d'état ne rendra le focus, qui
    // retomberait sur la page quand l'encart disparaît.
    else if (suite.focaliserBouton) televerserRef.current?.focus({ preventScroll: true });
  }

  function televerser() {
    focaliserApresRef.current = true;
    // Le programme de lecture de la pile radio va être remplacé. Une
    // vérification finie en erreur s'efface : l'erreur éventuelle du
    // téléversement doit se voir.
    relaisPile.oublierOperateur();
    relaisPile.oublierErreur();
    carte.televerser(id, () => telechargerExemple(href));
  }

  // Une fois connectée, la version du DAPLink est comparée à celle épinglée
  // par le wiki. verifier ne rejette jamais : un échec laisse l'encart masqué.
  async function connecter() {
    focaliserApresRef.current = true;
    relaisPile.oublierErreur();
    await carte.connecter(id, urlDapjs);
    if (!carte.etat.connectee) return;
    setVerifieIci(true);
    await verificationDaplink.verifier({
      id,
      numeroSerie: carte.numeroSerie,
      lireReponse: carte.lireReponseVersionDaplink,
      chargerEpingle: () => fetch(urlFirmwareJson).then((r) => r.json()),
    });
  }

  // « Plus tard » retire l'encart, qui avait le focus : il revient sur le
  // bouton principal (Téléverser, ou Connecter la carte), comme pour PileRadio.
  function reporterDaplink() {
    verificationDaplink.reporter();
    (carte.etat.connectee ? televerserRef : connecterRef).current?.focus();
  }

  function deconnecter() {
    refocaliserRef.current = true;
    carte.deconnecter();
  }

  // Après une vérification de la pile radio, la carte garde l'operator, que
  // carte.mjs compte comme le programme de cet exemple : l'état affiché est
  // « connectée », sans « Programme téléversé. ». Pendant la vérification,
  // ses propres messages remplacent le statut.
  const operateur = operateurSurCarte(etat, idOperateur);
  const statutEtat = statutCarte(operateur ? { ...etat, programmeActif: null } : etat, id);
  // Téléversement lancé depuis cet exemple, téléchargement du .bin compris.
  const televersement = clique && statutEtat === 'televersement';
  const statut = operateur || (pileOccupee && etatPile.id === id) ? null : messageStatut(etat, id);

  const afficherConfirmation =
    etat.connectee && etape === ETAPE_CONFIRMATION && Boolean(confirmation);
  const afficherDaplink = encartVisible(etatDaplink, id);
  const afficherPile = pileRadioVisible(id, source, croquisBle);
  const aDesDetails = Boolean(
    afficherConfirmation || televersement || statut || erreur || afficherDaplink || afficherPile,
  );

  return (
    <>
      <div className={styles.barreCommandes}>
        <div className={styles.boutons}>
          {etat.connectee ? (
            <>
              <button
                ref={televerserRef}
                type="button"
                className={styles.bouton}
                disabled={occupee}
                onClick={surClicTeleverser}
              >
                Téléverser
              </button>
              {/* Libère la carte tout de suite, pour un Codespace ou l'Arduino
                IDE ; grisé pendant un téléversement ou une vérification de la
                pile radio, qu'il ne faut pas couper. */}
              <button
                type="button"
                className={styles.boutonSecondaire}
                disabled={occupee}
                onClick={deconnecter}
              >
                Déconnecter
              </button>
            </>
          ) : (
            <button
              ref={connecterRef}
              type="button"
              className={styles.bouton}
              disabled={etat.occupee}
              onClick={connecter}
            >
              Connecter la carte
            </button>
          )}
          {children && montrerConsole && <AccesConsole consoleRef={consoleRef} />}
        </div>
        <div className={styles.indicateurs}>
          <EtatCarte statut={statutEtat} />
          {voyantVisible(etat, id) && <VoyantSerie activite={etat.activite} />}
        </div>
      </div>
      <div className={aDesDetails ? styles.details : styles.detailsVide}>
        {afficherConfirmation && (
          <Encart
            {...questionConfirmation(confirmation)}
            ouverture={etape}
            blocRef={televerserRef}
            surReponse={surReponse}
          />
        )}
        {televersement && <Progression progression={etat.progression} />}
        <div className={styles.messages} aria-live="polite">
          {statut && <p className={styles.statut}>{statut}</p>}
          {erreur && <p className={styles.erreur}>{erreur}</p>}
          {erreur === TEXTE_ACCES_REFUSE && (
            <p>
              <Link to={URL_REGLES_UDEV}>Linux : accès à la carte</Link>
            </p>
          )}
        </div>
        {afficherDaplink && (
          <EtapesDaplink
            release={etatDaplink.release}
            href={urlFirmwareBin}
            surPlusTard={reporterDaplink}
            prendreFocus={verifieIci}
            derniereEtape="Cliquer sur « Connecter la carte », puis sur « Téléverser »."
          />
        )}
        {/* WebUSB peut exister mais être inutilisable (poste géré, Linux sans
          règle udev) : après une erreur, le .bin reste accessible. */}
        {erreur && (
          <Telechargement id={id} source={source} href={href} confirmation={confirmation} />
        )}
        {afficherPile && (
          <LimiteChargement message={TEXTE_PILE_INDISPONIBLE} className={styles.erreur}>
            <Suspense fallback={null}>
              <PileRadio id={id} />
            </Suspense>
          </LimiteChargement>
        )}
      </div>
      <BlocCode>{children}</BlocCode>
      {montrerConsole && (
        // Région nommée et accessible au clavier pour défiler ; pas role="log",
        // qui ferait lire cinq lignes par seconde.
        <pre
          ref={consoleRef}
          className={children ? styles.console : styles.consoleSeule}
          role="region"
          aria-label="Console série"
          tabIndex={0}
          onScroll={(evenement) => {
            colleRef.current = estEnBas(evenement.currentTarget);
          }}
        >
          {etat.lignes.join('\n')}
        </pre>
      )}
    </>
  );
}

function Secours({ children, ...props }) {
  return (
    <>
      <div className={styles.controles}>
        <Telechargement {...props} />
      </div>
      <BlocCode>{children}</BlocCode>
    </>
  );
}

function ControlesOuTelechargement(props) {
  const etat = etatWebUSB(navigator, window.top === window.self);
  return etat === 'ok' ? <Controles {...props} /> : <Secours {...props} />;
}

// id : « COMPOSANT/NomExemple », par exemple « VL53L1X/GestureDetection »
// (bibliothèque) ou « ecran/jauge » (sample).
// source : 'bibliotheque' (défaut) ou 'sample' (dépôt arduino-steami-sample).
// confirmation : ce que le croquis modifie durablement sur la carte (facultatif) ;
// le clic sur « Téléverser » demande alors « Lancer quand même » (comme
// `python run confirm="…"` dans EssayerMicroPython). Sans WebUSB, seul le .bin
// est proposé, sans question : le texte s'affiche avant le lien.
export default function EssayerExemple({ id, source = 'bibliotheque', confirmation, children }) {
  const href = useBaseUrl(urlBin(String(id), source) ?? '');
  if (!sourceValide(source)) {
    return <p className={styles.erreur}>Source d'exemple inconnue : {String(source)}</p>;
  }
  if (!idValide(id, source)) {
    return <p className={styles.erreur}>Exemple inconnu : {String(id)}</p>;
  }
  return (
    <div className={children ? styles.exempleAvecCode : styles.essayer}>
      <BrowserOnly
        fallback={
          <Secours id={id} source={source} href={href} confirmation={confirmation}>
            {children}
          </Secours>
        }
      >
        {() => (
          <ControlesOuTelechargement
            id={id}
            source={source}
            href={href}
            confirmation={confirmation || undefined}
          >
            {children}
          </ControlesOuTelechargement>
        )}
      </BrowserOnly>
    </div>
  );
}
