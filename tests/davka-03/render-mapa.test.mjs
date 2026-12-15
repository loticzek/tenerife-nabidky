// T03-10: public/lib/render-mapa.php – body mapy (stejné místo = jeden bod), mapa ve výpisu a v detailu.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('render-mapa.php')}'; ${out(expr)}`);
const n = (id, lat, lng, extra = {}) => ({ id, titulek: `Byt ${id}`, cena: 250000, lat, lng, ...extra });
const polozky = [n(1, 28.2385667, -16.8420973), n(2, 28.2385667, -16.8420973, { titulek: '' }), n(3, 28.0520456, -16.7095514, { cena: null }), n(4, null, null), n(5, 0.0, 0.0)];

/** Body z atributu data-mapa (HTML entity zpět na text). */
const dataMapa = (html) => JSON.parse(html.match(/data-mapa="([^"]*)"/)[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#039;/g, "'").replace(/&amp;/g, '&'));

describe('render-mapa.php – zdroj', () => {
  it('funkce tn_mapa_*, format.php', () => {
    const src = readSource('public/lib/render-mapa.php');
    for (const fn of ['tn_mapa_body', 'tn_mapa_data', 'tn_mapa_vypis_html', 'tn_mapa_detail_html']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toContain("require_once __DIR__ . '/format.php';");
    if (phpAvailable) expect(lintPhp(libFile('render-mapa.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('render-mapa.php – chování', () => {
  it('body: stejné souřadnice v jednom bodě, bez souřadnic (a 0,0) vynechané, cena a titulek pro bublinu', () => {
    expect(call(`tn_mapa_body(${php(polozky)})`)).toEqual([
      { lat: 28.23857, lng: -16.8421, nabidky: [{ id: 1, titulek: 'Byt 1', cena: '250\u00a0000\u00a0€' }, { id: 2, titulek: 'Nabídka 2', cena: '250\u00a0000\u00a0€' }] },
      { lat: 28.05205, lng: -16.70955, nabidky: [{ id: 3, titulek: 'Byt 3', cena: 'Cena na dotaz' }] }
    ]);
    expect(call(`tn_mapa_body([])`)).toEqual([]);
  });

  it('výpis: rozbalovací mapa s počtem nabídek a escapovanými daty', () => {
    const html = call(`tn_mapa_vypis_html(${php([...polozky, n(6, 28.1, -16.7, { titulek: 'Vila "U moře" <b>' })])})`);
    expect(html).toMatch(/^<details class="mapa-obal"><summary>Zobrazit na mapě \(4\)<\/summary>/);
    expect(html).toContain('<div class="mapa" data-mapa="');
    expect(html).toContain('role="region" aria-label="Mapa nabídek"');
    expect(html).not.toContain('<b>');
    expect(html).toContain('<p class="mapa-poznamka">Poloha nabídek je přibližná.</p></details>');
    expect(dataMapa(html)[2].nabidky[0].titulek).toBe('Vila "U moře" <b>');
    expect(call(`tn_mapa_vypis_html(${php([n(4, null, null)])})`)).toBe('');
  });

  it('detail: sekce Poloha s přiblížením a odkazem na OpenStreetMap', () => {
    const html = call(`tn_mapa_detail_html(${php(n(260244, 28.2347057, -16.8414303))})`);
    expect(html).toMatch(/^<section class="detail-mapa" aria-labelledby="mapa-nadpis"><h2 id="mapa-nadpis">Poloha<\/h2>/);
    expect(html).toContain('<div class="mapa mapa--detail" data-mapa="');
    expect(html).toContain('data-priblizeni="14"');
    expect(html).toContain('href="https://www.openstreetmap.org/?mlat=28.23471&amp;mlon=-16.84143#map=15/28.23471/-16.84143"');
    expect(dataMapa(html)).toEqual([{ lat: 28.23471, lng: -16.84143, nabidky: [{ id: 260244, titulek: 'Byt 260244', cena: '250\u00a0000\u00a0€' }] }]);
    expect(call(`tn_mapa_detail_html(${php(n(1, null, null))})`)).toBe('');
  });
});
