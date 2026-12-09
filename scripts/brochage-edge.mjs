// Brochage illustré du connecteur de bord de la STeaMi V1c.
//
// Source unique : les tables de la section « Tableaux par groupe de broches » de docs/hardware/main-components/connectors/edge-connector.md.
// Le script en tire :
//   - src/data/brochage-edge.json (données lues par le tableau des petites broches de la page
//     Brochage, composant TableauBrochesEdge) ;
//   - static/img/diagrams/brochage-edge-v1c.svg (thème clair) et
//     static/img/diagrams/brochage-edge-v1c-sombre.svg (thème sombre).
// Le Markdown reste donc le seul endroit à modifier : le test scripts/brochage-edge.test.mjs
// échoue tant que le JSON et les SVG versionnés ne sont pas régénérés.
//
// Lancer : node scripts/brochage-edge.mjs   (ou : npm run brochage)
// Vérifier sans écrire : node scripts/brochage-edge.mjs --verifier
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Seule cette section de la page est lue : les autres tables de la page (fonctions, console série)
// n'ont pas la forme « Pin / Signal / Pin STM32WB55 ».
export const DEBUT_TABLEAUX = '## Tableaux par groupe de broches';
export const SOURCE = 'docs/hardware/main-components/connectors/edge-connector.md';
export const SORTIE_JSON = 'src/data/brochage-edge.json';
export const SORTIE_SVG = {
  clair: 'static/img/diagrams/brochage-edge-v1c.svg',
  sombre: 'static/img/diagrams/brochage-edge-v1c-sombre.svg',
};

// Ordre physique des 25 contacts, de gauche à droite sur la face avant (carte vue côté écran).
// Même ordre que le schéma static/img/diagrams/edge-connector.svg. Le tableau Markdown ne le
// porte pas : il est donc écrit ici, et le test le compare à l'ordre des étiquettes de ce schéma.
// Les anneaux « 3V3 » et « GND » ne sont pas dans les tables Markdown (voir ANNEAUX_ALIM).
export const ORDRE = [
  'P3',
  'P0',
  'P4',
  'P5',
  'P6',
  'P7',
  'P1',
  'P8',
  'P9',
  'P10',
  'P11',
  'P12',
  'P2',
  'P13',
  'P14',
  'P15',
  'P16',
  'P17',
  '3V3',
  'P18',
  'P19',
  'P20',
  'P21',
  'GND',
  'P22',
];

// Gros anneaux d'alimentation : docs/hardware/main-components/power/index.md les liste comme
// « 3V3 » et « GND » (Edge Connector / Croc). Les contacts fins sont P17, P18 (3V3), P21, P22 (GND).
const ANNEAUX_ALIM = {
  '3V3': { type: 'pwr', signal: '3V3', mcu: '' },
  GND: { type: 'gnd', signal: 'GND', mcu: '' },
};

const LIBELLE_FONCTION = { Analog: 'Analogique', GPIO: 'GPIO', PWM: 'PWM' };

function cellules(ligne) {
  return ligne
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

// Tables Markdown d'une section « ## ... » : [{ titre, entetes, lignes: [{entete: valeur}] }]
export function lireTables(markdown) {
  const tables = [];
  let titre = '';
  const lignes = markdown.split('\n');
  for (let i = 0; i < lignes.length; i++) {
    const m = /^##\s+(.*)$/.exec(lignes[i]);
    if (m) titre = m[1].trim();
    if (lignes[i].startsWith('|') && /^\|\s*:?-{3,}/.test(lignes[i + 1] ?? '')) {
      const entetes = cellules(lignes[i]);
      const rangees = [];
      let j = i + 2;
      while (j < lignes.length && lignes[j].startsWith('|')) {
        const c = cellules(lignes[j]);
        rangees.push(Object.fromEntries(entetes.map((e, k) => [e, c[k] ?? ''])));
        j++;
      }
      tables.push({ titre, entetes, rangees });
      i = j - 1;
    }
  }
  return tables;
}

function busDuSignal(signal) {
  const m = /^(SPI2|I2C3)_([A-Z]+)_EDGE$/.exec(signal);
  return m ? { bus: m[1], ligne: m[2] } : null;
}

function roleDuContact(c) {
  const morceaux = [];
  if (c.type === 'pwr') return 'Alimentation 3,3 V';
  if (c.type === 'gnd') return 'Masse (GND)';
  if (c.type === 'spi') {
    return `GPIO ou bus SPI2 (${{ SCK: 'horloge SCK', MISO: 'MISO', MOSI: 'MOSI' }[c.ligne] ?? c.ligne})`;
  }
  if (c.type === 'i2c') {
    return `GPIO ou bus I2C3 (${{ SCL: 'horloge SCL', SDA: 'données SDA' }[c.ligne] ?? c.ligne}), partagé avec les ports I2C J3 et J4`;
  }
  morceaux.push(
    c.fonctions.includes('Analogique') ? 'Entrée analogique ou GPIO' : 'GPIO numérique',
  );
  if (c.fonctions.includes('PWM')) morceaux.push('PWM');
  let role = morceaux.join(', ');
  if (c.bouton) role += `, partagé avec le bouton ${c.bouton} de la carte`;
  return role;
}

// Lit la source Markdown et renvoie les données du brochage.
export function extraireDonnees(markdown) {
  const debut = markdown.indexOf(DEBUT_TABLEAUX);
  if (debut < 0) throw new Error(`Section « ${DEBUT_TABLEAUX} » absente de ${SOURCE}`);
  const tables = lireTables(markdown.slice(debut));
  const contacts = {};
  for (const t of tables) {
    if (!t.entetes.includes('Pin')) continue; // ex. bus SPI externe : noms de signaux seuls
    if (/crocodile/i.test(t.titre)) continue; // pads P23 à P30 (MCP23009), pas le connecteur de bord
    for (const r of t.rangees) {
      const m = /^(P\d+)(?:\s*\((3V3|GND)\))?$/.exec(r.Pin);
      if (!m) throw new Error(`Contact illisible dans ${t.titre} : « ${r.Pin} »`);
      const id = m[1];
      const bus = busDuSignal(r.Signal);
      const brut = (r.Fonctions ?? '')
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean);
      const bouton = /bouton ([AB])/i.exec(r.Notes ?? '')?.[1] ?? null;
      const c = {
        id,
        signal: r.Signal,
        mcu: r['Pin STM32WB55'] ?? '',
        croc: /^oui$/i.test(r.Croc ?? ''),
        fonctions: [],
        bouton,
        bus: bus?.bus ?? null,
        ligne: bus?.ligne ?? null,
        type: 'gpio',
      };
      if (m[2]) {
        c.type = m[2] === '3V3' ? 'pwr' : 'gnd';
        c.mcu = '';
      } else {
        for (const f of brut) {
          if (f === 'SPI' || f === 'I2C') {
            if (!bus) throw new Error(`${id} : fonction ${f} sans signal SPI2/I2C3 (${r.Signal})`);
            continue;
          }
          if (!LIBELLE_FONCTION[f]) throw new Error(`${id} : fonction inconnue « ${f} »`);
          c.fonctions.push(LIBELLE_FONCTION[f]);
        }
        if (bus) c.type = bus.bus === 'SPI2' ? 'spi' : 'i2c';
        else if (c.fonctions.includes('Analogique')) c.type = 'ana';
      }
      c.role = roleDuContact(c);
      contacts[id] = c;
    }
  }
  for (const [id, a] of Object.entries(ANNEAUX_ALIM)) {
    contacts[id] = {
      id,
      signal: a.signal,
      mcu: a.mcu,
      croc: true,
      fonctions: [],
      bouton: null,
      bus: null,
      ligne: null,
      type: a.type,
      role: roleDuContact({ ...a, fonctions: [] }),
    };
  }
  for (const id of ORDRE) {
    if (!contacts[id]) throw new Error(`Contact ${id} absent des tables de ${SOURCE}`);
  }
  for (const id of Object.keys(contacts)) {
    if (!ORDRE.includes(id))
      throw new Error(`Contact ${id} des tables de ${SOURCE} absent de l'ordre physique (ORDRE)`);
  }
  return {
    source: SOURCE,
    ordre: ORDRE,
    contacts: ORDRE.map((id) => contacts[id]),
  };
}

// ---------- Dessin ----------

const PALETTES = {
  clair: {
    fond: '#ffffff',
    cadre: '#d0d7de',
    zebre: '#f6f8fa',
    texte: '#1f2328',
    discret: '#57606a',
    carte: '#2b2f36',
    or: '#e0b53c',
    orBord: '#8a6d12',
    trou: '#ffffff',
    ana: ['#fff3e0', '#b35400', '#1f2328'],
    gpio: ['#f6f8fa', '#57606a', '#1f2328'],
    pwm: ['#f3e5f5', '#7b1fa2', '#1f2328'],
    spi: ['#e8eaf6', '#303f9f', '#1f2328'],
    i2c: ['#e0f2f1', '#00796b', '#1f2328'],
    btn: ['#e8f5e9', '#2e7d32', '#1f2328'],
    pwr: ['#ffebee', '#c62828', '#1f2328'],
    gnd: ['#424a53', '#1f2328', '#ffffff'],
    croc: ['#fffde7', '#8a6d12', '#1f2328'],
    alerte: '#c62828',
  },
  sombre: {
    fond: '#1b1b1d',
    cadre: '#3a3f47',
    zebre: '#242629',
    texte: '#e6edf3',
    discret: '#9aa4af',
    carte: '#0e0f11',
    or: '#d4a72c',
    orBord: '#f0cf65',
    trou: '#1b1b1d',
    ana: ['#4a3317', '#ffb74d', '#ffe9cc'],
    gpio: ['#30363d', '#9aa4af', '#e6edf3'],
    pwm: ['#3e2a47', '#ce93d8', '#f3e5f5'],
    spi: ['#2a2f5a', '#9fa8da', '#e8eaf6'],
    i2c: ['#173f3b', '#4db6ac', '#e0f2f1'],
    btn: ['#1f3d24', '#81c784', '#e8f5e9'],
    pwr: ['#5a1f24', '#ef9a9a', '#ffebee'],
    gnd: ['#e6edf3', '#e6edf3', '#1b1b1d'],
    croc: ['#4a4318', '#f0cf65', '#fffde7'],
    alerte: '#ff8a80',
  },
};

const CLASSES_PUCES = ['ana', 'gpio', 'pwm', 'spi', 'i2c', 'btn', 'pwr', 'gnd', 'croc'];

function echapper(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Puces d'un contact : [{ texte, classe }]
export function puces(c) {
  if (c.type === 'pwr') return [{ texte: 'Alimentation 3,3 V', classe: 'pwr' }];
  if (c.type === 'gnd') return [{ texte: 'Masse', classe: 'gnd' }];
  const liste = [];
  for (const f of c.fonctions) {
    liste.push({ texte: f, classe: f === 'Analogique' ? 'ana' : f === 'PWM' ? 'pwm' : 'gpio' });
  }
  if (c.bus) liste.push({ texte: `${c.bus} ${c.ligne}`, classe: c.type });
  if (c.bouton) liste.push({ texte: `Bouton ${c.bouton} (partagé)`, classe: 'btn' });
  return liste;
}

const largeurPuce = (t) => Math.round(t.length * 7.6 + 20);

export function genererSvg(donnees, theme = 'clair') {
  const p = PALETTES[theme];
  // Profondeur de carte montrée en plus des contacts : de quoi tracer la sérigraphie.
  const PROF = 50;
  const L = 560 + PROF;
  const HAUT_PETIT = 30;
  const HAUT_ANNEAU = 56;
  const Y0 = 128;
  // Coins du circuit : les contacts des extrémités suivent l'arrondi, comme sur le micro:bit.
  const RAYON_COIN = 36;
  // Bord de la carte : les contacts dépassent et le contour de la carte les coupe net à ce bord.
  const BORD = 106 + PROF;
  // Contacts dorés : sur le circuit, la dorure occupe environ deux tiers du pas, et les contacts
  // fins font environ deux tiers de la longueur des gros anneaux.
  const DEMI_ANNEAU = (HAUT_ANNEAU - 6) / 2;
  const LONG_ANNEAU = 3.4 * DEMI_ANNEAU;
  const HAUT_FIN = 22;
  const LONG_FIN = (2 * LONG_ANNEAU) / 3;
  const X_NOM = 124 + PROF;
  const X_PUCES = 190 + PROF;
  const X_MCU = 540 + PROF;

  const lignes = [];
  let y = Y0;
  const geo = donnees.contacts.map((c) => {
    const anneau = c.croc;
    const h = anneau ? HAUT_ANNEAU : HAUT_PETIT;
    const g = { c, anneau, y, h };
    y += h;
    return g;
  });
  const yFin = y;

  const css = `
    .fond { fill: ${p.fond}; stroke: ${p.cadre}; }
    .zebre { fill: ${p.zebre}; }
    .sep { fill: none; stroke: ${p.cadre}; stroke-width: 1; }
    .titre { font-size: 22px; font-weight: 700; fill: ${p.texte}; }
    .detail { font-size: 14px; fill: ${p.discret}; }
    .entete { font-size: 13px; font-weight: 600; fill: ${p.discret}; }
    .nom { font-size: 19px; font-weight: 700; fill: ${p.texte}; }
    .mcu { font-size: 14px; fill: ${p.discret}; }
    .carte { fill: ${p.carte}; }
    .carte-txt { font-size: 17px; font-weight: 700; fill: #f0f3f6; letter-spacing: 1px; }
    .serigraphie { fill: none; stroke: #f0f3f6; stroke-width: 2.5; }
    .or { fill: ${p.or}; stroke: ${p.orBord}; stroke-width: 1.5; }
    .trou { fill: ${p.trou}; stroke: ${p.orBord}; stroke-width: 2; }
    .alerte-txt { font-size: 15px; font-weight: 700; fill: ${p.alerte}; }
    .puce-txt { font-size: 13px; font-weight: 600; }
    ${CLASSES_PUCES.map((k) => `.f-${k} { fill: ${p[k][0]}; stroke: ${p[k][1]}; stroke-width: 1.5; } .t-${k} { fill: ${p[k][2]}; }`).join('\n    ')}`;

  const rangees = geo.map(({ c, anneau, y: gy, h }, i) => {
    const cy = gy + h / 2;
    const nom = c.type === 'pwr' ? '3V3' : c.type === 'gnd' ? 'GND' : c.id;
    const parts = [];
    if (i % 2 === 0 && !anneau)
      parts.push(
        `<rect class="zebre" x="${BORD}" y="${gy}" width="${L - BORD - 8}" height="${h}"/>`,
      );
    if (anneau)
      parts.push(
        // Cadre de la rangée : coins carrés côté carte, arrondis de l'autre côté.
        `<path class="f-${c.type === 'pwr' ? 'pwr' : c.type === 'gnd' ? 'gnd' : 'ana'}" d="M${BORD + 6} ${gy + 2} H${L - 16} A8 8 0 0 1 ${L - 8} ${gy + 10} V${gy + h - 10} A8 8 0 0 1 ${L - 16} ${gy + h - 2} H${BORD + 6} Z" fill-opacity="0.35" stroke-opacity="0.9"/>`,
      );
    // Contact doré : fin = languette, anneau = plot avec trou.
    if (anneau) {
      // Languette arrondie côté intérieur, trou concentrique à l'arrondi, jusqu'au bord de la
      // carte ; environ 1,7 fois plus longue que large, comme sur le circuit.
      const demi = DEMI_ANNEAU;
      const x0 = BORD - LONG_ANNEAU;
      parts.push(
        `<path class="or" d="M${BORD + 6} ${cy - demi} L${x0 + demi} ${cy - demi} A${demi} ${demi} 0 0 0 ${x0 + demi} ${cy + demi} L${BORD + 6} ${cy + demi} Z" clip-path="url(#corps)"/>`,
      );
      parts.push(
        `<circle class="trou" cx="${x0 + demi}" cy="${cy}" r="${Math.round(demi * 0.72)}"/>`,
      );
    } else {
      parts.push(
        `<rect class="or" x="${BORD - LONG_FIN}" y="${cy - HAUT_FIN / 2}" width="${LONG_FIN + 6}" height="${HAUT_FIN}" rx="3" clip-path="url(#corps)"/>`,
      );
    }
    parts.push(`<text class="nom" x="${X_NOM}" y="${cy + 7}">${echapper(nom)}</text>`);
    let x = X_PUCES;
    const toutes = puces(c);
    if (c.croc) toutes.push({ texte: 'Pince crocodile', classe: 'croc' });
    for (const pu of toutes) {
      const w = largeurPuce(pu.texte);
      parts.push(
        `<rect class="f-${pu.classe}" x="${x}" y="${cy - 11}" width="${w}" height="22" rx="11"/>`,
      );
      parts.push(
        `<text class="puce-txt t-${pu.classe}" x="${x + w / 2}" y="${cy + 5}" text-anchor="middle">${echapper(pu.texte)}</text>`,
      );
      x += w + 6;
    }
    if (x > (c.mcu ? X_MCU - 50 : X_MCU))
      throw new Error(`Les puces de ${c.id} dépassent la largeur du schéma`);
    if (c.mcu)
      parts.push(
        `<text class="mcu" x="${X_MCU}" y="${cy + 5}" text-anchor="end">${echapper(c.mcu)}</text>`,
      );
    return `  <g>\n    ${parts.join('\n    ')}\n  </g>`;
  });

  // Bandeau de la carte : trait vertical sur toute la hauteur des contacts.
  const hauteurContacts = yFin - Y0;
  // Sérigraphie : un trait blanc parallèle au bord, juste avant les gros anneaux, et le nom
  // de la carte au-dessus, centré sur toute sa longueur.
  const centreCarte = Y0 + hauteurContacts / 2;
  const xSerigraphie = BORD - LONG_ANNEAU - 8;
  const xNomCarte = (16 + xSerigraphie) / 2 + 6;

  // Contour du corps : la carte continue à gauche (coins carrés) ; ses coins sont arrondis
  // du côté du bord, où sont les contacts, avec une encoche en demi-cercle dans le
  // bord de la carte au milieu de chaque gros anneau, comme sur le circuit.
  const ENCOCHE = 6;
  const bx0 = 16;
  const bx1 = BORD;
  const by0 = Y0 - 2;
  const by1 = yFin + 2;
  const r = RAYON_COIN;
  const encoches = geo.filter((g) => g.anneau).map((g) => g.y + g.h / 2);
  const bord = encoches
    .map((cy) => `L${bx1} ${cy - ENCOCHE} A${ENCOCHE} ${ENCOCHE} 0 0 0 ${bx1} ${cy + ENCOCHE}`)
    .join(' ');
  const contour =
    `M${bx0} ${by0} L${bx1 - r} ${by0} A${r} ${r} 0 0 1 ${bx1} ${by0 + r} ${bord} ` +
    `L${bx1} ${by1 - r} A${r} ${r} 0 0 1 ${bx1 - r} ${by1} L${bx0} ${by1} Z`;

  // Légende
  const leg = [
    ['Analogique', 'ana'],
    ['GPIO', 'gpio'],
    ['PWM', 'pwm'],
    ['SPI2', 'spi'],
    ['I2C3', 'i2c'],
    ['Bouton partagé', 'btn'],
    ['Alimentation 3,3 V', 'pwr'],
    ['Masse', 'gnd'],
    ['Pince crocodile', 'croc'],
  ];
  let lx = 24;
  let ly = yFin + 62;
  const puceLeg = leg.map(([t, k]) => {
    const w = largeurPuce(t);
    if (lx + w > L - 24) {
      lx = 24;
      ly += 32;
    }
    const s = `<rect class="f-${k}" x="${lx}" y="${ly}" width="${w}" height="22" rx="11"/><text class="puce-txt t-${k}" x="${lx + w / 2}" y="${ly + 15}" text-anchor="middle">${echapper(t)}</text>`;
    lx += w + 8;
    return s;
  });
  const yBas = ly + 22 + 70;
  const H = yBas;

  const description = `Les 25 contacts du connecteur de bord de la STeaMi V1c dans l'ordre physique, de gauche à droite sur la face avant : ${donnees.contacts.map((c) => (c.type === 'pwr' ? (c.croc ? '3V3 (anneau)' : '3V3') : c.type === 'gnd' ? (c.croc ? 'GND (anneau)' : 'GND') : c.id)).join(', ')}. Anneaux pour pince crocodile : P0, P1, P2, 3V3, GND. Brochage identique sur V1a, V1b et V1c.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${H}" width="${L}" height="${H}"
     role="img" aria-labelledby="titre desc"
     font-family="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif">
  <!-- Fichier généré par scripts/brochage-edge.mjs depuis ${SOURCE} : ne pas modifier à la main. -->
  <title id="titre">Brochage illustré du connecteur de bord de la STeaMi V1c</title>
  <desc id="desc">${echapper(description)}</desc>
  <defs>
    <clipPath id="corps"><path d="${contour}"/></clipPath>
    <style>${css}
    </style>
  </defs>
  <rect class="fond" x="0.5" y="0.5" width="${L - 1}" height="${H - 1}" rx="12"/>
  <text class="titre" x="24" y="40">Connecteur de bord, STeaMi V1c</text>
  <text class="detail" x="24" y="66">Carte vue de face (côté écran), tournée d'un quart de tour :</text>
  <text class="detail" x="24" y="86">les contacts se lisent de gauche à droite sur la carte, ici de haut en bas.</text>
  <text class="entete" x="${X_NOM}" y="${Y0 - 10}">Contact</text>
  <text class="entete" x="${X_PUCES}" y="${Y0 - 10}">Fonctions</text>
  <text class="entete" x="${X_MCU}" y="${Y0 - 10}" text-anchor="end">STM32WB55</text>
  <path class="sep" d="M24 ${Y0 - 2} H${L - 24}"/>

  <!-- Corps de la carte sous les contacts dorés, coins arrondis comme ceux du circuit -->
  <path class="carte" d="${contour}"/>
  <path class="serigraphie" d="M${xSerigraphie} ${Y0 - 2} V${yFin + 2}"/>
  <text class="carte-txt" transform="translate(${xNomCarte} ${centreCarte}) rotate(-90)" text-anchor="middle">Carte STeaMi</text>

${rangees.join('\n')}

  <path class="sep" d="M24 ${yFin + 16} H${L - 24}"/>
  <text class="entete" x="24" y="${yFin + 46}">Légende</text>
  ${puceLeg.join('\n  ')}
  <text class="detail" x="24" y="${yBas - 36}">Contacts fins : P17 et P18 (3V3), P21 et P22 (GND).</text>
  <text class="alerte-txt" x="24" y="${yBas - 14}">Ne jamais relier 3V3 et GND.</text>
</svg>
`;
}

export function lireSource(racine = RACINE) {
  return fs.readFileSync(path.join(racine, SOURCE), 'utf8');
}

export function toutGenerer(markdown) {
  const donnees = extraireDonnees(markdown);
  return {
    [SORTIE_JSON]: `${JSON.stringify(donnees, null, 2)}\n`,
    [SORTIE_SVG.clair]: genererSvg(donnees, 'clair'),
    [SORTIE_SVG.sombre]: genererSvg(donnees, 'sombre'),
  };
}

function main() {
  const verifier = process.argv.includes('--verifier');
  const sorties = toutGenerer(lireSource());
  let ecart = false;
  for (const [relatif, contenu] of Object.entries(sorties)) {
    const fichier = path.join(RACINE, relatif);
    const actuel = fs.existsSync(fichier) ? fs.readFileSync(fichier, 'utf8') : null;
    if (verifier) {
      if (actuel !== contenu) {
        console.error(`À régénérer : ${relatif}`);
        ecart = true;
      }
    } else {
      fs.mkdirSync(path.dirname(fichier), { recursive: true });
      fs.writeFileSync(fichier, contenu);
      console.log(`Écrit : ${relatif}`);
    }
  }
  if (ecart) process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
