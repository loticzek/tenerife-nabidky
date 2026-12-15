// T03-17 a T03-18: src/styles/mapa.css a poptavka.css; T03-24: pozadí panelu filtrů ve variantě REMAX West.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('mapa.css', () => {
  it('rozbalovací mapa, výška mapy, body v barvě značky, bublina, varianta REMAX', () => {
    const css = readSource('src/styles/mapa.css');
    for (const sel of ['.mapa-obal {', '.mapa-obal summary {', '.mapa {', '.mapa--detail {', '.detail-mapa {', '.mapa-poznamka {', '.mapa-bod {', '.rw .mapa-bod {', '.mapa-bublina p {', '.rw .mapa-obal {']) {
      expect(css).toContain(sel);
    }
    expect(css).toMatch(/\.mapa \{[^}]*height: /);
    expect(css).toMatch(/\.mapa-bod \{[^}]*fill: var\(--accent-red\);/);
    expect(css).toMatch(/\.rw \.mapa-bod \{[^}]*fill: var\(--rw-secondary\);/);
  });
});

describe('poptavka.css', () => {
  it('mřížka formuláře, pole, skrytá past, zprávy, tlačítko ve variantě REMAX', () => {
    const css = readSource('src/styles/poptavka.css');
    for (const sel of ['.poptavka {', '.poptavka-pole {', '.poptavka input,', '.poptavka textarea {', '.poptavka-past {', '.poptavka-zprava {', '.poptavka-zprava--ok {', '.poptavka-zprava--chyba {', '.rw .detail-zajem .tlacitko {']) {
      expect(css).toContain(sel);
    }
    expect(css).toMatch(/\.poptavka \{[^}]*display: grid;/);
    expect(css).toMatch(/\.poptavka-past \{[^}]*position: absolute;[^}]*left: -10000px;/);
    expect(css).not.toMatch(/\.poptavka-past \{[^}]*display: none/);
  });
});

describe('remax-vypis.css – pozadí filtrů', () => {
  it('modrá a obrázek města dole uprostřed (data/brand/bg-filter.webp)', () => {
    const css = readSource('src/styles/remax-vypis.css');
    expect(css).toMatch(/\.rw-filtr-panel \{[^}]*background: var\(--rw-primary\) url\('\.\.\/\.\.\/data\/brand\/bg-filter\.webp'\) no-repeat center bottom;/);
    expect(readSource('data/brand/bg-filter.webp').length).toBeGreaterThan(1000);
  });
});
