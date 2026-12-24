// Une page isolée (en-têtes COOP et COEP, demandés par la mémoire partagée du simulateur) bloque
// les contenus incorporés d'une autre origine, et Chromium et WebKit n'y affichent plus un SVG
// placé dans une balise object, même s'il vient du wiki. L'isolation suit le lecteur d'une page à
// l'autre par les liens internes : aucune page ne doit donc en contenir.
//
// Le contrôle lit les sources de docs/ et src/. Les blocs de code du Markdown ne comptent pas.
// Lancer : node --test scripts/contenu-isolable.test.mjs
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(import.meta.dirname, '..');

// Une balise entière : un « > » entre guillemets ou dans une flèche « => » ne la ferme pas.
const BALISE =
  /<(object|embed|iframe|img|video|audio|source|track|script)\b(?:=>|"[^"]*"|'[^']*'|[^>"'])*>/gi;
const ADRESSE_EXTERNE = /\b(?:src|srcset|poster)\s*=\s*\{?\s*["'`]\s*(?:https?:)?\/\/[^"'`]*["'`]/i;
const IMAGE_MARKDOWN = /!\[[^\]]*\]\(\s*<?(?:https?:)?\/\/[^)]*\)/gi;
const ADRESSE_CSS = /(?:url\(\s*["']?|@import\s+["'])(?:https?:)?\/\/[^"')]*/gi;

// Le code cité dans une page n'est pas du contenu incorporé. Les sauts de ligne restent, pour que
// les numéros de ligne soient justes.
function sansCode(markdown) {
  const vider = (code) => code.replace(/[^\n]/g, ' ');
  return markdown
    .replace(/^[ \t>]*(`{3,}|~{3,})[\s\S]*?^[ \t>]*\1/gm, vider)
    .replace(/(`+)(?!`)[^\n]*?[^`\n]\1(?!`)/g, vider);
}

function contenusRefuses(texte, { markdown = false } = {}) {
  const source = markdown ? sansCode(texte) : texte;
  const trouves = [];
  const noter = (m) =>
    trouves.push({
      ligne: source.slice(0, m.index).split('\n').length,
      extrait: m[0].replace(/\s+/g, ' ').slice(0, 120),
    });
  for (const m of source.matchAll(BALISE)) {
    if (/^(object|embed)$/i.test(m[1]) || ADRESSE_EXTERNE.test(m[0])) noter(m);
  }
  for (const m of source.matchAll(ADRESSE_CSS)) noter(m);
  if (markdown) for (const m of source.matchAll(IMAGE_MARKDOWN)) noter(m);
  return trouves;
}

describe('contenusRefuses', () => {
  const refuse = (texte, options) => contenusRefuses(texte, options).length > 0;

  it('refuse object et embed, même avec un fichier du wiki', () => {
    assert.ok(refuse('<object data={url} type="image/svg+xml" />'));
    assert.ok(refuse('<embed src="/img/a.svg">'));
  });

  it("refuse les médias, cadres et scripts d'un autre site", () => {
    assert.ok(refuse('<iframe title="a > b"\n  src="https://exemple.org/"></iframe>'));
    assert.ok(refuse("<img onLoad={() => lire()} src={'//exemple.org/a.png'} />"));
    assert.ok(refuse('<video poster="http://exemple.org/a.png" src="/a.webm" />'));
    assert.ok(refuse('<script src="https://exemple.org/a.js"></script>'));
    assert.ok(refuse('![photo](https://exemple.org/a.png)', { markdown: true }));
    assert.ok(refuse('.a { background: url("https://exemple.org/a.png"); }'));
  });

  it('accepte les fichiers du wiki et les simples liens', () => {
    assert.ok(!refuse('<iframe src={url} title="Schéma" />'));
    assert.ok(!refuse('<img src="/img/a.png" alt="voir https://exemple.org" />'));
    assert.ok(!refuse('<a href="https://exemple.org/a.png">photo</a>'));
    assert.ok(!refuse('[site](https://exemple.org) ![photo](/img/a.png)', { markdown: true }));
  });

  it('ne lit pas le code cité par une page, et garde les numéros de ligne', () => {
    const page = 'La balise `<object>`.\n\n```html\n<embed src="a">\n```\n\n<object data="a" />\n';
    assert.deepEqual(contenusRefuses(page, { markdown: true }), [
      { ligne: 7, extrait: '<object data="a" />' },
    ]);
  });
});

it('docs/ et src/ ne contiennent rien que bloque une page isolée', () => {
  const trouves = [];
  for (const dossier of ['docs', 'src']) {
    for (const nom of fs.readdirSync(path.join(SITE, dossier), { recursive: true })) {
      if (!/\.(mdx?|[cm]?jsx?|tsx?|css)$/.test(nom) || nom.endsWith('.test.mjs')) continue;
      const fichier = path.join(dossier, nom);
      const texte = fs.readFileSync(path.join(SITE, fichier), 'utf-8');
      for (const { ligne, extrait } of contenusRefuses(texte, { markdown: /\.mdx?$/.test(nom) })) {
        trouves.push(`${fichier}:${ligne} : ${extrait}`);
      }
    }
  }
  assert.deepEqual(
    trouves,
    [],
    'Contenu bloqué sur une page isolée. Mettre le fichier sous static/, et un SVG à liens dans ' +
      `un cadre (composant DiagrammeCliquable).\n${trouves.join('\n')}`,
  );
});
