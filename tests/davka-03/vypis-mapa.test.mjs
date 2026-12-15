// T03-13 a T03-14: mapa ve výpisu obou variant (render-vypis.php, render-remax-vypis.php): všechny nabídky podle filtrů.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const n = (id, o = {}) => ({ id, titulek: `Nabídka ${id}`, cena: 1000 * id, loznice: 1, koupelny: 1, plocha: 40, typ: 'Apartmán', stav: 'na-prodej', lokalita: 'Adeje', obec: '', lat: 28 + id / 1000, lng: -16.7, foto: '', poradi: id, ...o });
const polozky = [...Array.from({ length: 30 }, (_, i) => n(i + 1)), n(31, { lokalita: 'Arona' }), n(32, { lat: null, lng: null })];

const vypis = (soubor, fn, get) => runPhp(`require '${libFile(soubor)}'; ${out(`${fn}(${php(polozky)}, tn_parametry(${php(get)}))`)}`);

for (const [soubor, fn, karty] of [['render-vypis.php', 'tn_vypis_html', '<div class="vypis-mrizka">'], ['render-remax-vypis.php', 'tn_remax_vypis_html', '<div class="rw-karty">']]) {
  describe(`${soubor} – mapa`, () => {
    it('načte render-mapa.php', () => {
      const src = readSource(`public/lib/${soubor}`);
      expect(src).toContain("require_once __DIR__ . '/render-mapa.php';");
      expect(src).toContain('$html .= tn_mapa_vypis_html($vysledky);');
      if (phpAvailable) expect(lintPhp(libFile(soubor))).toBeNull();
    });

    it.skipIf(!phpAvailable)('mapa těsně před kartami, se všemi nabídkami podle filtrů (ne jen stránkou)', () => {
      const html = vypis(soubor, fn, {});
      const mapa = html.indexOf('<details class="mapa-obal"><summary>Zobrazit na mapě (31)</summary>');
      expect(mapa).toBeGreaterThan(0);
      expect(html.indexOf(karty)).toBeGreaterThan(mapa);
      expect(html.indexOf('</details>', mapa)).toBeLessThan(html.indexOf(karty));
      expect(vypis(soubor, fn, { lokalita: 'Arona' })).toContain('Zobrazit na mapě (1)');
      expect(vypis(soubor, fn, { lokalita: 'Nikde' })).not.toContain('mapa-obal');
    });
  });
}
