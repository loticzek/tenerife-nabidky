// T01-13 až T01-15: src/styles/brand.css (převzato z RSH), zaklad.css, nabidky.css.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('brand.css', () => {
  it('barvy REMAX jako v RSH a písmo Montserrat z data/brand/fonts', () => {
    const css = readSource('src/styles/brand.css');
    expect(css).toContain("src: url('../../data/brand/fonts/montserrat-latin-ext-wght-normal.woff2') format('woff2');");
    expect(css).toContain("src: url('../../data/brand/fonts/montserrat-latin-wght-normal.woff2') format('woff2');");
    expect(css).not.toContain("url('/fonts/");
    for (const token of ['--paper: #f7f5ee;', '--ink: #0c2749;', '--muted: #475a72;', '--line: #cdd0d0;', '--action: #0043ff;', '--notice: #deebef;', '--accent-red: #aa1120;', "--font-body: 'Montserrat', Arial, sans-serif;"]) {
      expect(css).toContain(token);
    }
  });
});

describe('zaklad.css', () => {
  it('základ stránky a tlačítko jen z proměnných brandu', () => {
    const css = readSource('src/styles/zaklad.css');
    for (const sel of ['body {', '.wrap {', '.skip-link {', '.skip-link:focus {', '.tlacitko {', '.tlacitko:hover {', 'a:focus-visible,']) {
      expect(css).toContain(sel);
    }
    expect(css).toMatch(/\.wrap \{[^}]*max-width: 72rem;/);
    expect(css).toMatch(/body \{[^}]*font-family: var\(--font-body\);/);
    expect(css).toMatch(/\.tlacitko \{[^}]*min-height: 2\.75rem;/);
  });
});

describe('nabidky.css', () => {
  it('styly pro HTML z PHP: filtry, karty, stránkování, detail, galerie', () => {
    const css = readSource('src/styles/nabidky.css');
    for (const sel of ['.uvod {', '.filtry {', '.vypis-mrizka {', '.karta {', '.karta-foto {', '.karta-stitek {', '.karta-cena {', '.strankovani ul {', '.detail-hlavicka h1 {', '.galerie {', '.galerie-foto--hlavni {', '.galerie-dalsi summary {', '.detail-vybaveni ul {', '.detail-zajem {', '.detail-nenalezeno {']) {
      expect(css).toContain(sel);
    }
    // fotky karet a galerie mají pevný poměr stran (obrázek je absolutně v rámečku, výška karet je stejná)
    expect(css).toMatch(/\.karta-foto \{[^}]*overflow: hidden;[^}]*aspect-ratio: 3 \/ 2;/);
    expect(css).toMatch(/\.karta-foto img \{[^}]*position: absolute;[^}]*inset: 0;[^}]*object-fit: cover;/);
    expect(css).toMatch(/\.galerie-foto img \{[^}]*position: absolute;/);
    expect(css).toMatch(/\.vypis-mrizka \{[^}]*grid-template-columns: repeat\(auto-fill, minmax\(17rem, 1fr\)\);/);
  });
});
