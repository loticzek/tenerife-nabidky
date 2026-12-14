// T01-05: public/lib/render-vypis.php (filtry, počet, karty, stránkování, prázdný stav, výpadek dat).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const NBSP = ' ';
const vypis = (polozky, get) =>
  runPhp(`require '${libFile('render-vypis.php')}'; ${out(`tn_vypis_html(${polozky === null ? 'null' : php(polozky)}, tn_parametry(${php(get)}))`)}`);
const n = (id, o = {}) => ({ id, titulek: `Nabídka ${id}`, cena: 1000 * id, loznice: 1, koupelny: 1, plocha: 40, typ: 'Apartmán', stav: 'na-prodej', lokalita: 'Adeje', obec: '', lat: null, lng: null, foto: '', poradi: id, ...o });
const mnoho = Array.from({ length: 30 }, (_, i) => n(i + 1));

describe('render-vypis.php – zdroj', () => {
  it('existuje a načítá kartu, filtry a logiku filtrů', () => {
    const src = readSource('public/lib/render-vypis.php');
    for (const f of ['format.php', 'nabidky-filtr.php', 'render-karta.php', 'render-filtry.php']) {
      expect(src).toContain(`require_once __DIR__ . '/${f}';`);
    }
    expect(src).toMatch(/function tn_vypis_html\(/);
    expect(src).toMatch(/function tn_strankovani_html\(/);
  });
});

describe.skipIf(!phpAvailable)('render-vypis.php – chování', () => {
  it('výpadek dat: jen zpráva, bez formuláře', () => {
    expect(vypis(null, {})).toBe('<p class="vypis-zprava" role="status">Nabídky se teď nepodařilo načíst. Zkuste to prosím za chvíli znovu.</p>');
  });

  it('první stránka: formulář, počet, 12 karet a stránkování', () => {
    const html = vypis(mnoho, {});
    expect(html.indexOf('<form class="filtry"')).toBe(0);
    expect(html).toContain(`<p class="vypis-pocet" role="status">30${NBSP}nabídek</p>`);
    expect(html.match(/<article class="karta /g)).toHaveLength(12);
    expect(html).toContain('href="nabidka.php?id=30"');
    expect(html).toContain('<nav class="strankovani" aria-label="Stránkování"><ul><li><span aria-current="page">1</span></li>');
    expect(html).toContain('<li><a href="./?strana=2">2</a></li><li><a href="./?strana=3">3</a></li><li><a href="./?strana=2" rel="next">Další</a></li></ul></nav>');
    expect(html).not.toContain('rel="prev"');
  });

  it('další stránky zachovají filtry v odkazech', () => {
    const html = vypis(mnoho, { strana: '3', lokalita: 'Adeje' });
    expect(html.match(/<article class="karta /g)).toHaveLength(6);
    expect(html).toContain('<li><a href="./?lokalita=Adeje&amp;strana=2" rel="prev">Předchozí</a></li>');
    expect(html).toContain('<li><span aria-current="page">3</span></li>');
    expect(html).not.toContain('rel="next"');
  });

  it('jedna stránka bez stránkování, správný tvar slova', () => {
    expect(vypis([n(1)], {})).toContain(`<p class="vypis-pocet" role="status">1${NBSP}nabídka</p>`);
    const tri = vypis([n(1), n(2), n(3)], {});
    expect(tri).toContain(`3${NBSP}nabídky`);
    expect(tri).not.toContain('strankovani');
  });

  it('žádná shoda s filtry: zpráva s odkazem na všechny nabídky', () => {
    const html = vypis(mnoho, { typ: 'Vila' });
    expect(html).toContain(`<p class="vypis-pocet" role="status">0${NBSP}nabídek</p>`);
    expect(html).toContain('<p class="vypis-zprava">Filtrům neodpovídá žádná nabídka. <a href="./">Zobrazit všechny nabídky</a></p>');
    expect(html).not.toContain('<article');
  });
});
