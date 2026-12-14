// Pomocné funkce pro akceptační testy (píše Claude, agent je nemění). Převzato z realitnisuperhrdina (astro-source.mjs).
// Testy čtou zdrojové soubory jako text: ověřují texty a strukturu, ne formátování.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function readSource(relativePath) {
  const path = resolve(process.cwd(), relativePath);
  if (!existsSync(path)) {
    throw new Error(`Soubor ${relativePath} neexistuje`);
  }
  return readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
}

/** Normalizuje mezery (včetně nezlomitelných) na jednu mezeru. */
export function squash(value) {
  return value.replace(/[\s ]+/g, ' ').trim();
}

/** Text bez HTML značek a komentářů, s normalizovanými mezerami. */
export function plainText(source) {
  return squash(source.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]*>/g, ' '));
}

export function count(source, pattern) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  return (source.match(new RegExp(pattern.source, flags)) ?? []).length;
}
