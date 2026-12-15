// T03-21: stránka o ochraně osobních údajů; T03-22 a T03-23: odkazy z patiček obou variant, provozovatel ve variantě Claude.
import { describe, expect, it } from 'vitest';
import { plainText, readSource } from '../helpers/source.mjs';

const bezStylu = (src) => src.replace(/<style>[\s\S]*<\/style>/, '').replace(/^---[\s\S]*?---/, '');

describe('ochrana-osobnich-udaju.astro', () => {
  it('kostra REMAX West, nadpis, správce BeDeko, údaje z formuláře, 12 měsíců, OpenStreetMap, práva, odkaz zpět', () => {
    const src = readSource('src/pages/ochrana-osobnich-udaju.astro');
    expect(src).toContain("import RemaxLayout from '../layouts/RemaxLayout.astro';");
    expect(src).toContain('title="Ochrana osobních údajů | Nemovitosti na Tenerife"');
    expect(src).toMatch(/<RemaxLayout[^>]*prepinac=\{false\}/);
    const text = plainText(bezStylu(src));
    for (const t of [
      'Informace o zpracování osobních údajů',
      'Správcem je BeDeko s.r.o., IČ 28703456',
      'jméno, e-mail, telefon (když ho vyplníte), vaši zprávu a číslo nabídky',
      '12 měsíců od odeslání poptávky',
      'OpenStreetMap',
      'Úřadu pro ochranu osobních údajů',
      '← Všechny nabídky'
    ]) {
      expect(text).toContain(t);
    }
    expect(src).toContain('<a href="mailto:west@re-max.cz">west@re-max.cz</a>');
    expect(text).not.toMatch(/výsledek testu|kampaně|spolupráci s tebou|\btvoje\b/i);
  });
});

describe('SiteFooter.astro – dávka 3', () => {
  it('provozovatel BeDeko a odkaz na ochranu osobních údajů (bez značky REMAX West)', () => {
    const src = readSource('src/components/SiteFooter.astro');
    expect(src).toContain('const home = import.meta.env.BASE_URL;');
    expect(src).toContain('<a href={`${home}ochrana-osobnich-udaju/`}>Ochrana osobních údajů</a>');
    expect(plainText(bezStylu(src))).toContain('Provozovatel webu: BeDeko s.r.o., IČ 28703456');
    expect(src).toContain('.footer-provozovatel {');
    expect(plainText(bezStylu(src))).not.toContain('REMAX West');
  });
});

describe('RemaxFooter.astro – dávka 3', () => {
  it('„Informační povinnost“ vede na naši stránku o ochraně údajů', () => {
    const src = readSource('src/components/RemaxFooter.astro');
    expect(src).toContain('<span><a href={`${import.meta.env.BASE_URL}ochrana-osobnich-udaju/`}>Informační povinnost</a></span>');
    expect(src).not.toContain('informace-o-zpracovani-osobnich-udaju');
  });
});
