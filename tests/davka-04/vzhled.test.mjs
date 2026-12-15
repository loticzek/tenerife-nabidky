// T04-05 a T04-09 až T04-18: REMAX West jako výchozí, styly a skript detailu, kostra, stránky a patičky bez CanarexReal.
import { describe, expect, it } from 'vitest';
import { plainText, readSource } from '../helpers/source.mjs';

const telo = (src) => src.replace(/<style>[\s\S]*<\/style>/, '').replace(/^---[\s\S]*?---/, '');

describe('varianta.php výchozí', () => {
  it('REMAX West', () => {
    expect(readSource('public/lib/varianta.php')).toContain("const TN_VARIANTA_VYCHOZI = 'remax';");
  });
});

describe('remax-detail.css', () => {
  it('rozložení jako remax-west.cz, mobil, všechny fotky bez JavaScriptu, prohlížení fotek', () => {
    const css = readSource('src/styles/remax-detail.css');
    for (const sel of ['.rw-detail {', '.rd-titulek h1 {', '.rd-fotky {', '.rd-foto img {', '.rd-fotky-vse {', '.rd-hlavni {', '.rd-popis {', '.rd-parametry {', '.rd-radek {', '.rd-vpravo {', '.rd .detail-zajem {', '.rd-informace {', '.rd-mapa-plocha {', '.rd-nenalezeno {', '.prohlizec {', '.prohlizec img {']) {
      expect(css).toContain(sel);
    }
    expect(css).toMatch(/\.rd-fotky \{[^}]*grid-template-columns: 2fr 1fr;[^}]*grid-template-rows: 280px 280px;/);
    expect(css).toMatch(/\.rd-foto:nth-of-type\(n \+ 4\) \{\s*display: none;/);
    expect(css).toMatch(/\.rd-fotky:target \.rd-foto \{\s*display: block;/);
    expect(css).toMatch(/@media \(max-width: 767px\) \{[\s\S]*grid-template-rows: 80vw;/);
    expect((css.match(/\{/g) ?? []).length).toBe((css.match(/\}/g) ?? []).length);
  });
});

describe('galerie.js', () => {
  it('dialog s ovládáním, adresy jen z odkazů, žádné vkládání HTML', () => {
    const js = readSource('src/scripts/galerie.js');
    for (const t of ["document.querySelectorAll('[data-galerie]')", '[data-galerie-vse]', 'showModal()', "'ArrowLeft'", "'ArrowRight'", "'Zavřít'", "'touchend'", 'preventDefault()']) {
      expect(js).toContain(t);
    }
    expect(js).not.toMatch(/innerHTML|insertAdjacentHTML|https?:/);
  });
});

describe('RemaxLayout – dávka 4', () => {
  it('styl a skript detailu, volitelné noindex a přepínač', () => {
    const src = readSource('src/layouts/RemaxLayout.astro');
    expect(src).toContain("import '../styles/remax-detail.css';");
    expect(src.indexOf("'../styles/remax.css'")).toBeLessThan(src.indexOf("'../styles/remax-detail.css'"));
    expect(src).toContain("import '../scripts/galerie.js';");
    expect(src).toContain('noindex = false, prepinac = true } = Astro.props;');
    expect(src).toContain("const robots = isStaging ? 'noindex,nofollow' : noindex ? 'noindex,follow' : 'index,follow';");
    expect(src).toContain("{prepinac && '%%TN_PREPINAC%%'}");
  });
});

describe('sablony/detail-remax.astro – dávka 4', () => {
  it('titulek nabídky v drobečkové navigaci, obsah přes celou šířku', () => {
    const src = readSource('src/pages/sablony/detail-remax.astro');
    expect(src).toContain('drobecek="%%TN_TITULEK%%"');
    expect(src).toContain('<div class="rw-detail">%%TN_DETAIL%%</div>');
  });
});

describe('ochrana-osobnich-udaju.astro – dávka 4', () => {
  it('partner jen obecně, fotky už ne z cizího serveru, kostra REMAX West', () => {
    const src = readSource('src/pages/ochrana-osobnich-udaju.astro');
    expect(src).not.toMatch(/canarex/i);
    const text = plainText(telo(src));
    expect(text).toContain('pocházejí od našeho partnera; vaše údaje mu bez vašeho souhlasu nepředáváme.');
    expect(text).not.toContain('Fotky nabídek');
    expect(src).toContain('drobecek="Ochrana osobních údajů"');
    expect(src).toContain('</RemaxLayout>');
    expect(src).not.toContain('BaseLayout');
  });
});

describe('404.astro – dávka 4', () => {
  it('kostra REMAX West bez přepínače', () => {
    const src = readSource('src/pages/404.astro');
    expect(src).toMatch(/<RemaxLayout [^>]*noindex prepinac=\{false\}>/);
    expect(src).toContain('</RemaxLayout>');
    expect(src).not.toContain('BaseLayout');
  });
});

describe('SiteFooter – dávka 4', () => {
  it('bez CanarexReal, zbytek patičky zůstává', () => {
    const src = readSource('src/components/SiteFooter.astro');
    expect(src).not.toMatch(/canarex|footer-partner/i);
    expect(src).toContain('<p class="footer-provozovatel">');
    expect(src).toContain('.footer-provozovatel {');
  });
});

describe('RemaxFooter – dávka 4', () => {
  it('bez CanarexReal, věta o síti REMAX zůstává', () => {
    const src = readSource('src/components/RemaxFooter.astro');
    expect(src).not.toMatch(/canarex/i);
    expect(src).toContain('© REMAX je mezinárodní síť');
  });
});

for (const nazev of ['vypis', 'vypis-remax']) {
  describe(`sablony/${nazev}.astro – popis`, () => {
    it('popis stránky bez CanarexReal', () => {
      const src = readSource(`src/pages/sablony/${nazev}.astro`);
      expect(src).not.toMatch(/canarex/i);
      expect(src).toContain('description="Apartmány, domy a vily na prodej na Tenerife. Nabídky aktualizujeme každý týden."');
    });
  });
}
