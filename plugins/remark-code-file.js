/**
 * Remark plugin to import code from external files.
 *
 * Usage in Markdown:
 *
 *   ```python file=.external/micropython-steami-lib/lib/ism330dl/examples/basic_read.py
 *   ```
 *
 * The empty code block with a `file=path` meta attribute is replaced
 * at build time with the content of the referenced file.
 *
 * Security: only relative paths under allowed directories are accepted.
 */
const fs = require('fs');
const path = require('path');

/** Minimal AST visitor to avoid external dependency on unist-util-visit. */
function visit(tree, type, fn) {
  if (tree.type === type) fn(tree);
  if (tree.children) {
    for (const child of tree.children) {
      visit(child, type, fn);
    }
  }
}

/** Allowed base directories for file imports. */
const ALLOWED_DIRS = ['.external/'];

/**
 * Check that `filePath` is relative, without `..`, under an allowed directory,
 * and return its absolute path. Shared with remark-micropython-run (files=).
 */
function resolveAllowedPath(filePath, rootDir, label) {
  // Security: reject absolute paths
  if (path.isAbsolute(filePath)) {
    throw new Error(`[${label}] Absolute paths are not allowed: ${filePath}`);
  }

  // Security: reject path traversal
  const normalized = path.normalize(filePath);
  if (normalized.startsWith('..')) {
    throw new Error(`[${label}] Path traversal is not allowed: ${filePath}`);
  }

  // Security: restrict to allowed directories
  const allowed = ALLOWED_DIRS.some((dir) => normalized.startsWith(dir));
  if (!allowed) {
    throw new Error(
      `[${label}] File must be in one of: ${ALLOWED_DIRS.join(', ')}. Got: ${filePath}`,
    );
  }

  return path.resolve(rootDir, normalized);
}

/**
 * Les croquis d'arduino-steami-sample commencent par un en-tête « // Croquis
 * de la page du wiki … » suivi d'une ligne vide : il sert à retrouver la page
 * depuis le dépôt, mais n'a rien à faire dans le bloc affiché par la page
 * qu'il désigne.
 */
function stripSampleHeader(content, normalizedPath) {
  if (!normalizedPath.split(path.sep).join('/').startsWith('.external/arduino-steami-sample/')) {
    return content;
  }
  return content.replace(/^\/\/ Croquis de la page du wiki[^\n]*\n(?:\/\/[^\n]*\n)*\n*/, '');
}

/**
 * Programme principal d'un exemple de micropython-steami-sample :
 * `.external/micropython-steami-sample/examples/<page>/<exemple>/main.py`.
 * (L'archive v1.0.2 n'a pas de sous-dossier par carte : seul ce niveau existe.)
 */
const PROGRAMME_SAMPLE =
  /^\.external\/micropython-steami-sample\/examples\/[^/]+\/[^/]+\/main\.py$/;

/**
 * Programme d'un exemple du sample ou sa variante pour les blocs de
 * Vittascience, `main-vittascience.py`, dans le même dossier : la docstring de
 * tête de l'un comme de l'autre est retirée (stripSampleDocstring), à
 * l'affichage comme pour les blocs (scripts/blocs/extraire.mjs).
 */
const PROGRAMME_OU_VARIANTE_SAMPLE =
  /^\.external\/micropython-steami-sample\/examples\/[^/]+\/[^/]+\/main(?:-vittascience)?\.py$/;

/**
 * Retire la docstring de tête d'un programme du sample (main.py ou
 * main-vittascience.py), ainsi que les lignes vides qui la suivent : elle
 * décrit l'exemple pour le dépôt, la page du wiki le décrit déjà. Règle sûre : seul un fichier qui COMMENCE (premier octet) par
 * une chaîne entre triples guillemets, dont la fin est seule sur sa ligne, est
 * modifié. Un shebang, un commentaire ou un `r"""` avant, du code après les
 * guillemets fermants, une docstring non fermée ou un fichier qui n'aurait plus
 * rien ensuite : rien n'est retiré.
 */
function stripSampleDocstring(content, normalizedPath) {
  if (!PROGRAMME_OU_VARIANTE_SAMPLE.test(normalizedPath.split(path.sep).join('/'))) return content;
  const debut = content.slice(0, 3);
  if (debut !== '"' + '""' && debut !== "'" + "''") return content;
  let i = 3;
  while (i < content.length && !content.startsWith(debut, i)) {
    i += content[i] === '\\' ? 2 : 1;
  }
  if (i >= content.length) return content;
  const fin = i + 3;
  const finLigne = content.indexOf('\n', fin);
  if (finLigne === -1 || content.slice(fin, finLigne).trim() !== '') return content;
  const suite = content.slice(finLigne + 1).replace(/^(?:[ \t]*\r?\n)+/, '');
  return suite.trim() === '' ? content : suite;
}

function remarkCodeFile() {
  return (tree, file) => {
    visit(tree, 'code', (node) => {
      if (!node.meta) return;

      const match = node.meta.match(/(?:^|\s)file=(\S+)/);
      if (!match) return;

      const filePath = match[1];

      const rootDir = file.cwd || process.cwd();
      const absolutePath = resolveAllowedPath(filePath, rootDir, 'remark-code-file');
      const normalized = path.normalize(filePath);

      try {
        const content = stripSampleDocstring(
          stripSampleHeader(fs.readFileSync(absolutePath, 'utf-8'), normalized),
          normalized,
        ).trimEnd();
        node.value = content;
        // Keep the source path for later plugins (remark-micropython-run).
        node.data = { ...node.data, sourceFile: normalized.split(path.sep).join('/') };
        // Remove file= from meta
        const cleanedMeta = node.meta.replace(/(?:^|\s)file=\S+/, ' ').trim();
        if (cleanedMeta) {
          node.meta = cleanedMeta;
        } else {
          delete node.meta;
        }
      } catch {
        const relPath = path.relative(rootDir, absolutePath);
        throw new Error(
          `[remark-code-file] File not found: ${relPath}. Run "npm run prebuild" to fetch external examples. ` +
            'If they are already fetched, the example was probably removed or renamed upstream: ' +
            '"npm run lint:arduino-examples" lists the Arduino ones.',
        );
      }
    });
  };
}

module.exports = remarkCodeFile;
module.exports.resolveAllowedPath = resolveAllowedPath;
module.exports.stripSampleHeader = stripSampleHeader;
module.exports.stripSampleDocstring = stripSampleDocstring;
module.exports.PROGRAMME_SAMPLE = PROGRAMME_SAMPLE;
