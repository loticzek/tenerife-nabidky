// Pomocník pro testy PHP kódu (píše Claude, agent nemění). Převzato z realitnisuperhrdina a upraveno pro public/lib.
// Chování PHP se ověřuje jen když je php v PATH (na PC s runnerem je); kontroly zdrojového textu běží vždy.
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

export const phpAvailable = (() => {
  try {
    return spawnSync('php', ['-v'], { encoding: 'utf8' }).status === 0;
  } catch {
    return false;
  }
})();

/** Absolutní cesta k souboru v public/lib (nebo public/) s lomítky, aby šla vložit do řetězce v PHP. */
export function libFile(name) {
  return resolve('public/lib', name).replaceAll('\\', '/');
}

export function publicFile(name) {
  return resolve('public', name).replaceAll('\\', '/');
}

export function fixtureDir() {
  return resolve('tests/fixtures/canarex').replaceAll('\\', '/');
}

export function tempDir() {
  return mkdtempSync(join(tmpdir(), 'tn-php-')).replaceAll('\\', '/');
}

/** Spustí PHP kód (bez <?php), který musí na konec vypsat JSON; vrací rozparsovanou hodnotu. Varování = chyba. */
export function runPhp(code, env = {}) {
  const result = spawnSync('php', ['-d', 'display_errors=1', '-d', 'error_reporting=-1', '-r', code], {
    encoding: 'utf8',
    env: { ...process.env, ...env }
  });
  if (result.status !== 0) {
    throw new Error(`PHP skončilo s kódem ${result.status}: ${result.stderr || result.stdout}`);
  }
  try {
    return JSON.parse(result.stdout);
  } catch {
    throw new Error(`PHP nevrátilo JSON: ${result.stdout} ${result.stderr}`);
  }
}

/** Kontrola syntaxe souboru (php -l); vrací null, nebo text chyby. */
export function lintPhp(path) {
  const result = spawnSync('php', ['-l', path], { encoding: 'utf8' });
  return result.status === 0 ? null : (result.stdout + result.stderr).trim();
}

/** Převede JS hodnotu na PHP výraz přes JSON (json_decode, asociativní pole). */
export function php(value) {
  return `json_decode(${JSON.stringify(JSON.stringify(value))}, true)`;
}

/** Vypíše výsledek PHP výrazu jako JSON (pro runPhp). */
export function out(expression) {
  return `echo json_encode(${expression}, JSON_UNESCAPED_UNICODE | JSON_PARTIAL_OUTPUT_ON_ERROR);`;
}
