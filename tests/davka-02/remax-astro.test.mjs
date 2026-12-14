// T02-14 až T02-20: varianta REMAX West ve vzhledu (styly, hlavička, patička, kostra, šablony výpisu a detailu).
// Hodnoty podle uložené stránky remax-west.cz (_podklady/remax-west): barvy, písmo, rozložení, texty hlavičky a patičky.
import { describe, expect, it } from 'vitest';
import { count, plainText, readSource } from '../helpers/source.mjs';

describe('remax.css', () => {
  it('barvy a písmo REMAX West jen pod body.rw, tlačítko, hlavička, drobečky, nadpis, patička', () => {
    const css = readSource('src/styles/remax.css');
    expect(css).toMatch(/body\.rw \{[^}]*--rw-primary: #0c284b;[^}]*--rw-secondary: #ff1100;[^}]*--rw-accent: #000e33;[^}]*background: #ffffff;/);
    for (const sel of ['.rw-obal {', '.rw-skryte {', '.rw-tlacitko {', '.rw-tlacitko--cervene {', '.rw-hlavicka {', '.rw-hlavicka-obal {', '.rw-logo {', '.rw-logo-pobocka {', '.rw-menu a {', '.rw-hamburger', '.rw-drobecky {', '.rw-nadpis {', '.rw-paticka-obsah {', '.rw-paticka-remax {', '.rw-copyright {', '.rw-detail {']) {
      expect(css).toContain(sel);
    }
    expect(css).toMatch(/\.rw-obal \{[^}]*max-width: 1400px;/);
    expect(css).toMatch(/\.rw-tlacitko \{[^}]*border-radius: 2rem;[^}]*text-transform: uppercase;/);
    expect(css).toMatch(/\.rw-paticka-obsah \{[^}]*background: #000000;/);
    expect(css).toMatch(/\.rw-menu-prepinac:checked ~ \.rw-menu \{\s*display: block;/);
  });
});

describe('remax-vypis.css', () => {
  it('panel filtrů, zaškrtávátka, řazení záložkami, karty se štítkem a rámečkem, mobil', () => {
    const css = readSource('src/styles/remax-vypis.css');
    for (const sel of ['.rw-filtr-prepnout {', '.rw-filtr-panel {', '.rw-filtr-mrizka {', '.rw-pole {', '.rw-check label {', '.rw-check-ctverec {', '.rw-dalsi > summary {', '.rw-tlacitka {', '.rw-razeni-zalozky a {', '.rw-karty {', '.rw-stitky {', '.rw-karta-foto {', '.rw-karta-text {', '.rw-karta-cena {', '.rw-dalsi-strana {', '.rw-zprava {']) {
      expect(css).toContain(sel);
    }
    expect(css).toMatch(/\.rw-filtr-panel \{[^}]*background: var\(--rw-primary\);/);
    expect(css).toMatch(/\.rw-filtr:not\(\[open\]\) \.rw-filtr-skryt,\s*\.rw-filtr\[open\] \.rw-filtr-zobrazit \{\s*display: none;/);
    expect(css).toMatch(/\.rw-karty \{[^}]*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/);
    expect(css).toMatch(/\.rw-karta-foto a \{[^}]*aspect-ratio: 415 \/ 405;/);
    expect(css).toMatch(/\.rw-karta-text \{[^}]*position: absolute;[^}]*bottom: -45px;/);
    expect(css).toMatch(/\.rw-karta-foto a::after \{[^}]*content: 'detail nemovitosti';/);
    expect(css).toMatch(/@media \(max-width: 767px\) \{[\s\S]*?\.rw-razeni-zalozky \{\s*display: none;/);
  });
});

describe('RemaxHeader', () => {
  it('logo REMAX West, menu jako remax-west.cz (Nemovitosti aktivní), hamburger bez JavaScriptu, drobečky', () => {
    const src = readSource('src/components/RemaxHeader.astro');
    expect(src).toContain("import logo from '../../data/brand/remax-logo.svg?url';");
    expect(src).toContain('<a class="rw-logo" href={home} title="domů">');
    expect(src).toContain('<img src={logo} alt="REMAX" width="147" height="40" />');
    expect(src).toContain('<span class="rw-logo-pobocka">West</span>');
    const menu = ['Úvod', 'Prodat', 'Nemovitosti', 'Služby', 'Realizované obchody', 'Nábor makléřů', 'O nás', 'Aktuality', 'Náš tým', 'Kontakty'];
    const pozice = menu.map((t) => src.indexOf(`text: '${t}'`));
    expect(pozice.every((i) => i > 0)).toBe(true);
    expect(pozice).toEqual([...pozice].sort((a, b) => a - b));
    expect(src).toContain("{ text: 'Nemovitosti', href: home, aktivni: true },");
    expect(src).toContain("const web = 'https://www.remax-west.cz/';");
    expect(src).toContain('<input class="rw-menu-prepinac" type="checkbox" id="rw-menu-prepinac" />');
    expect(src).toContain('<label class="rw-hamburger" for="rw-menu-prepinac">');
    expect(src).toContain('<nav class="rw-menu" aria-label="Hlavní navigace">');
    expect(src).toContain('<div class="rw-drobecky">');
    expect(src).toContain('<span>{drobecek}</span>');
    expect(src).not.toMatch(/<script/);
  });
});

describe('RemaxFooter', () => {
  it('černý pruh s odkazy a adresou kanceláře (bez telefonů), logo, věta o síti REMAX a CanarexReal', () => {
    const src = readSource('src/components/RemaxFooter.astro');
    expect(src).toContain("import logo from '../../data/brand/remax-logo.svg?url';");
    expect(src).toContain('<footer class="rw-paticka" id="kontakt">');
    const text = plainText(src.replace(/^---[\s\S]*?---/, ''));
    for (const t of ['REMAX Klientská zóna', 'Ochrana oznamovatelů', 'Informační povinnost', 'Podmínky používání cookies', 'REMAX West', 'náměstí Karla IV. 157', '362 21 Nejdek', 'west@re-max.cz', 'mezinárodní síť finančně a právně nezávislých kanceláří', 'Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.', 'BeDeko s.r.o., IČ 28703456']) {
      expect(text).toContain(t);
    }
    expect(src).toContain('<a href="mailto:west@re-max.cz">west@re-max.cz</a>');
    expect(src).not.toMatch(/tel:|Poski/);
  });
});

describe('RemaxLayout', () => {
  it('kostra s body.rw, místo pro lištu, hlavička s drobečky, obsah, patička; styly varianty', () => {
    const src = readSource('src/layouts/RemaxLayout.astro');
    for (const imp of ["import RemaxHeader from '../components/RemaxHeader.astro';", "import RemaxFooter from '../components/RemaxFooter.astro';", "import '../styles/brand.css';", "import '../styles/zaklad.css';", "import '../styles/nabidky.css';", "import '../styles/prepinac.css';", "import '../styles/remax.css';", "import '../styles/remax-vypis.css';"]) {
      expect(src).toContain(imp);
    }
    expect(src).toContain("const robots = isStaging ? 'noindex,nofollow' : 'index,follow';");
    expect(src).toContain('<body class="rw">');
    expect(src).toMatch(/<a class="skip-link" href="#obsah">Přeskočit na obsah<\/a>\s*%%TN_PREPINAC%%\s*<RemaxHeader drobecek=\{drobecek\} \/>\s*<main id="obsah">\s*<slot \/>\s*<\/main>\s*<RemaxFooter \/>/);
    expect(src).toContain('{image && <meta property="og:image" content={image} />}');
  });
});

describe('sablony/vypis-remax.astro', () => {
  it('nadpis „Nabídka nemovitostí“ a místo pro výpis', () => {
    const src = readSource('src/pages/sablony/vypis-remax.astro');
    expect(src).toContain("import RemaxLayout from '../../layouts/RemaxLayout.astro';");
    expect(src).toContain('title="Nemovitosti na Tenerife | REMAX West"');
    expect(src).toContain('drobecek="Tenerife"');
    expect(src).toMatch(/<div class="rw-obal rw-vypis">\s*<h1 class="rw-nadpis"><span>Nabídka<\/span> nemovitostí<\/h1>\s*%%TN_VYPIS%%\s*<\/div>/);
    expect(count(src, /<h1\b/)).toBe(1);
  });
});

describe('sablony/detail-remax.astro', () => {
  it('detail v kostře REMAX West, bez vlastního h1', () => {
    const src = readSource('src/pages/sablony/detail-remax.astro');
    expect(src).toContain("import RemaxLayout from '../../layouts/RemaxLayout.astro';");
    expect(src).toContain('<RemaxLayout title="%%TN_TITULEK%% | REMAX West" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%" drobecek="Detail nabídky">');
    expect(src).toContain('<div class="wrap detail-obal rw-detail">%%TN_DETAIL%%</div>');
    expect(count(src, /<h1\b/)).toBe(0);
  });
});
