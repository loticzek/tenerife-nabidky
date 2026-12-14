// T02-04: public/lib/render-remax-vypis.php – výpis ve variantě REMAX West: filtry, řazení, karty, „Zobrazit další“.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const n = (id, o = {}) => ({ id, titulek: `Nabídka č. ${id}`, cena: 100000 + id, loznice: 2, koupelny: 1, plocha: 60, typ: 'Apartmán', stav: 'na-prodej', lokalita: 'Adeje', obec: 'Adeje', lat: null, lng: null, foto: '', poradi: id, ...o });
const polozky = [...Array.from({ length: 26 }, (_, i) => n(i + 1)), n(27, { stav: 'prodano' }), n(28, { stav: 'rezervovano' })];
const vypis = (data, get) => runPhp(`require '${libFile('render-remax-vypis.php')}'; ${out(`tn_remax_vypis_html(${data === null ? 'null' : php(data)}, tn_parametry(${php(get)}))`)}`);
const karty = (html) => (html.match(/<article class="rw-karta /g) || []).length;

describe('render-remax-vypis.php – zdroj', () => {
  it('funkce a knihovny', () => {
    const src = readSource('public/lib/render-remax-vypis.php');
    expect(src).toMatch(/function tn_remax_vypis_html\(\?array \$polozky, array \$p\): string/);
    for (const f of ['format.php', 'nabidky-filtr.php', 'render-remax-karta.php', 'render-remax-filtry.php']) {
      expect(src).toContain(`require_once __DIR__ . '/${f}';`);
    }
    if (phpAvailable) expect(lintPhp(libFile('render-remax-vypis.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('render-remax-vypis.php – HTML', () => {
  it('první strana: filtry s počty, řazení, 12 karet a Zobrazit další', () => {
    const html = vypis(polozky, {});
    expect(html.indexOf('<details class="rw-filtr" open>')).toBe(0);
    expect(html).toContain('<option value="">Prodej (27)</option><option value="1">Prodej i prodané (28)</option>');
    expect(html).toContain('Hledat nabídky (27)</button>');
    expect(html.indexOf('<nav class="rw-razeni"')).toBeGreaterThan(html.indexOf('</form></details>'));
    expect(html).toContain('<div class="rw-karty">');
    expect(karty(html)).toBe(12);
    expect(html.indexOf('nabidka.php?id=28')).toBeLessThan(html.indexOf('nabidka.php?id=26'));
    expect(html).toContain('<div class="rw-dalsi-strana"><a class="rw-tlacitko" href="./?strana=2#nabidka-13">Zobrazit další</a></div>');
  });

  it('další strany přidávají nabídky pod předchozí (strana N = N × 12), kotva na první nové kartě', () => {
    const druha = vypis(polozky, { strana: '2' });
    expect(karty(druha)).toBe(24);
    expect(druha).toContain('id="nabidka-13"');
    expect(druha).toContain('href="./?strana=3#nabidka-25"');
    const treti = vypis(polozky, { strana: '3' });
    expect(karty(treti)).toBe(27);
    expect(treti).toContain('id="nabidka-25"');
    expect(treti).not.toContain('Zobrazit další');
    expect(karty(vypis(polozky, { strana: '99' }))).toBe(27);
    expect(vypis(polozky, { prodane: '1', strana: '2' })).toContain('href="./?prodane=1&amp;strana=3#nabidka-25"');
  });

  it('prázdný výsledek a výpadek dat', () => {
    const prazdny = vypis(polozky, { typ: 'Hrad' });
    expect(prazdny).toContain('Hledat nabídky (0)');
    expect(prazdny).toContain('<p class="rw-zprava" role="status">Filtrům neodpovídá žádná nabídka. <a href="./">Zobrazit všechny nabídky</a></p>');
    expect(prazdny).not.toContain('rw-karty');
    expect(vypis(null, {})).toBe('<p class="rw-zprava" role="status">Nabídky se teď nepodařilo načíst. Zkuste to prosím za chvíli znovu.</p>');
  });
});
