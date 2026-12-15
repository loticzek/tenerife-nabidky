// T02-08 až T02-13: varianta Claude za Roberta osobně (bez loga a údajů REMAX West) a místo pro lištu „Varianta vzhledu“.
import { describe, expect, it } from 'vitest';
import { plainText, readSource } from '../helpers/source.mjs';

const bezStylu = (src) => src.replace(/<style>[\s\S]*<\/style>/, '').replace(/^---[\s\S]*?---/, '');

describe('prepinac.css', () => {
  it('lišta nad hlavičkou, volby jako tlačítka, aktivní zvýrazněná, viditelné zaměření', () => {
    const css = readSource('src/styles/prepinac.css');
    for (const sel of ['.prepinac {', '.prepinac-obal {', '.prepinac-popis {', '.prepinac-volba {', '.prepinac-volba:hover {', '.prepinac-volba--aktivni {', '.prepinac-volba:focus-visible {']) {
      expect(css).toContain(sel);
    }
    expect(css).toMatch(/\.prepinac \{[^}]*background: #1f2328;/);
    expect(css).toMatch(/\.prepinac-volba--aktivni \{[^}]*background: #ffffff;/);
  });
});

describe('BaseLayout prepinac', () => {
  it('volitelné místo %%TN_PREPINAC%% za odkazem na obsah a styl lišty', () => {
    const src = readSource('src/layouts/BaseLayout.astro');
    expect(src).toContain("import '../styles/prepinac.css';");
    expect(src).toContain('prepinac?: boolean;');
    expect(src).toContain("const { title, description = '', image = '', noindex = false, prepinac = false } = Astro.props;");
    expect(src).toMatch(/<a class="skip-link" href="#obsah">Přeskočit na obsah<\/a>\s*\{prepinac && '%%TN_PREPINAC%%'\}\s*<SiteHeader \/>/);
  });
});

describe('SiteHeader Robert', () => {
  it('jméno Roberta a pracovní název, bez loga REMAX', () => {
    const src = readSource('src/components/SiteHeader.astro');
    expect(src).toMatch(/<a class="brand" href=\{home\}>\s*<span class="brand-jmeno">Robert Benoni<\/span>\s*<span class="brand-podtitul">Nemovitosti na Tenerife<\/span>\s*<\/a>/);
    expect(src).not.toMatch(/remax-west-logo|header-logo|header-id|alt="REMAX/);
    expect(src).toContain('.brand-jmeno {');
    expect(src).toContain('.brand-podtitul {');
    expect(src).toContain('<li><a href="#kontakt">Kontakt</a></li>');
  });
});

describe('SiteFooter Robert', () => {
  it('Robert Benoni, e-mail a CanarexReal; bez loga, adresy a provozovatele REMAX West', () => {
    const src = readSource('src/components/SiteFooter.astro');
    expect(src).toContain('<footer class="site-footer" id="kontakt">');
    expect(src).toContain('<span class="footer-name">Robert Benoni</span>');
    expect(src).toContain('<a href="mailto:west@re-max.cz">west@re-max.cz</a>');
    const text = plainText(bezStylu(src));
    expect(text).toContain('Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.');
    // Dávka 3 (PO 2026-12-14 22:14): provozovatel webu BeDeko s.r.o. bez značky REMAX West.
    expect(text).not.toMatch(/REMAX West|Karla IV|samostatně vlastněna/);
    expect(src).not.toMatch(/remax-west-logo|footer-logo|footer-operator|footer-ownership/);
  });
});

describe('sablony/vypis.astro Robert', () => {
  it('titulek za Roberta a místo pro lištu', () => {
    const src = readSource('src/pages/sablony/vypis.astro');
    expect(src).toContain('title="Nemovitosti na Tenerife | Robert Benoni"');
    expect(src).toMatch(/description="[^"]+"\s*prepinac\s*>/);
    expect(src).not.toContain('REMAX');
  });
});

describe('sablony/detail.astro prepinac', () => {
  it('detail s místem pro lištu', () => {
    const src = readSource('src/pages/sablony/detail.astro');
    expect(src).toContain('<BaseLayout title="%%TN_TITULEK%% | Nemovitosti na Tenerife" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%" prepinac>');
  });
});
