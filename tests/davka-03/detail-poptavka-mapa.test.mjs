// T03-11: public/lib/render-detail.php – detail nabídky s mapou (Poloha) a poptávkovým formulářem místo tlačítka e-mailu.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('render-detail.php')}'; ${out(expr)}`);
const detail = {
  id: 260244, titulek: 'Apartmán s terasou', cena: 265000, loznice: 2, koupelny: 2, plocha: 76, typ: 'Apartmán', stav: 'na-prodej',
  lokalita: 'Puerto de Santiago', obec: 'Santiago del Teide', lat: 28.2347057, lng: -16.8414303, foto: '', poradi: 1,
  fotky: [], popis: null, vybaveni: ['terasa']
};

describe('render-detail.php – dávka 3, zdroj', () => {
  it('načte formulář a mapu; e-mail kanceláře je v render-poptavka.php', () => {
    const src = readSource('public/lib/render-detail.php');
    expect(src).toContain("require_once __DIR__ . '/render-poptavka.php';");
    expect(src).toContain("require_once __DIR__ . '/render-mapa.php';");
    expect(src).toContain("function tn_detail_html(array $d, ?int $ted = null, string $poptavka = ''): string");
    expect(src).not.toContain('const TN_KONTAKT_EMAIL');
    expect(src).not.toContain('Napsat Robertovi');
    if (phpAvailable) expect(lintPhp(libFile('render-detail.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('render-detail.php – dávka 3, chování', () => {
  it('po vybavení mapa (Poloha), pak formulář s číslem nabídky a časem zobrazení, nakonec číslo nabídky', () => {
    const html = call(`tn_detail_html(${php(detail)}, 1800000000)`);
    const vybaveni = html.indexOf('<section class="detail-vybaveni"');
    const mapa = html.indexOf('<section class="detail-mapa"');
    const zajem = html.indexOf('<aside class="detail-zajem" id="zajem"');
    const cislo = html.indexOf('<p class="detail-cislo">Číslo nabídky: 260244</p>');
    expect(vybaveni).toBeGreaterThan(0);
    expect(mapa).toBeGreaterThan(vybaveni);
    expect(zajem).toBeGreaterThan(mapa);
    expect(cislo).toBeGreaterThan(zajem);
    expect(html).toContain('<input type="hidden" name="nabidka" value="260244"><input type="hidden" name="t" value="1800000000">');
    expect(html).toContain('data-priblizeni="14"');
    expect(html).not.toContain('class="tlacitko" href="mailto:');
  });

  it('výsledek odeslání se ukáže u formuláře; bez souřadnic mapa chybí; bez času se použije aktuální', () => {
    expect(call(`tn_detail_html(${php(detail)}, 1, 'odeslano')`)).toContain('poptavka-zprava--ok');
    expect(call(`tn_detail_html(${php({ ...detail, lat: null, lng: null })}, 1)`)).not.toContain('detail-mapa');
    const ted = Math.floor(Date.now() / 1000);
    const t = Number(call(`tn_detail_html(${php(detail)})`).match(/name="t" value="(\d+)"/)[1]);
    expect(Math.abs(t - ted)).toBeLessThan(60);
  });
});
