// T02-02: public/lib/render-remax-filtry.php – modrý panel filtrů a řazení záložkami (kopie remax-west.cz).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const moznosti = { typy: { Apartmán: 9, Vila: 2 }, lokality: { 'Los Gigantes': 3, Adeje: 2, 'El Madroñal': 1 } };
const P = (get) => `tn_parametry(${php(get)})`;
const filtry = (get, pocet = 11) => runPhp(`require '${libFile('render-remax-filtry.php')}'; ${out(`tn_remax_filtry_html(${P(get)}, ${php(moznosti)}, ${pocet}, 12, 16)`)}`);
const razeni = (get) => runPhp(`require '${libFile('render-remax-filtry.php')}'; ${out(`tn_remax_razeni_html(${P(get)})`)}`);

describe('render-remax-filtry.php – zdroj', () => {
  it('funkce, řazení REMAX a knihovny', () => {
    const src = readSource('public/lib/render-remax-filtry.php');
    expect(src).toMatch(/function tn_remax_filtry_html\(array \$p, array \$moznosti, int \$pocet, int \$nabizene, int \$vsechny\): string/);
    expect(src).toMatch(/function tn_remax_razeni_html\(array \$p\): string/);
    for (const f of ['format.php', 'nabidky-model.php', 'nabidky-filtr.php']) {
      expect(src).toContain(`require_once __DIR__ . '/${f}';`);
    }
    if (phpAvailable) expect(lintPhp(libFile('render-remax-filtry.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('render-remax-filtry.php – panel filtrů', () => {
  it('výchozí stav: otevřený panel, typ nabídky s počty, typy, lokality abecedně, tlačítko s počtem', () => {
    const html = filtry({});
    expect(html).toMatch(/^<details class="rw-filtr" open><summary class="rw-filtr-prepnout">/);
    expect(html).toContain('<span class="rw-filtr-skryt">Skrýt</span><span class="rw-filtr-zobrazit">Zobrazit</span> podrobný filtr</summary>');
    expect(html).toContain('<form class="rw-filtr-panel" id="rw-filtr" method="get" action="" role="search" aria-label="Filtr nabídek">');
    expect(html).toContain('<label class="rw-popisek" for="rw-typ-nabidky">Typ nabídky</label><select id="rw-typ-nabidky" name="prodane"><option value="">Prodej (12)</option><option value="1">Prodej i prodané (16)</option></select>');
    expect(html).toContain('<select id="rw-typ" name="typ"><option value="">Typ nemovitosti</option><option value="Apartmán">Apartmán (9)</option><option value="Vila">Vila (2)</option></select>');
    expect(html).toContain('<div class="rw-popisek" id="rw-lokalita-popisek">Lokalita</div>');
    const poradi = ['Adeje', 'El Madroñal', 'Los Gigantes'].map((l) => html.indexOf(`value="${l}"`));
    expect(poradi.every((i) => i > 0)).toBe(true);
    expect(poradi).toEqual([...poradi].sort((a, b) => a - b));
    expect(html).toContain('<div class="rw-check"><label><input type="checkbox" name="lokalita[]" value="Adeje"><span class="rw-check-ctverec" aria-hidden="true"></span><span class="rw-check-text">Adeje <span class="rw-check-pocet">(2)</span></span></label></div>');
    expect(html).toContain('<details class="rw-dalsi rw-pole--cely"><summary class="rw-dalsi-prepnout">');
    expect(html).toContain(' Další parametry</summary>');
    expect(html).toContain('placeholder="Cena od (€)"');
    expect(html).toContain('placeholder="Cena do (€)"');
    expect(html).toContain('<select id="rw-loznice" name="loznice">');
    expect(html).toContain('<button type="submit" class="rw-tlacitko rw-tlacitko--cervene">Hledat nabídky (11)</button>');
    expect(html).not.toContain('rw-zrusit');
    expect(html).not.toContain('name="razeni"');
    expect(html).toMatch(/<\/form><\/details>$/);
  });

  it('vybrané hodnoty zůstanou, další parametry otevřené, zrušení filtru a zachované řazení', () => {
    const html = filtry({ prodane: '1', typ: 'Vila', lokalita: ['Adeje', 'Chío'], cena_od: '100000', loznice: '2', razeni: 'cena-vzestupne' }, 3);
    expect(html).toContain('<option value="1" selected>Prodej i prodané (16)</option>');
    expect(html).toContain('<option value="Vila" selected>Vila (2)</option>');
    expect(html).toContain('name="lokalita[]" value="Adeje" checked>');
    expect(html).toContain('name="lokalita[]" value="Chío" checked><span class="rw-check-ctverec" aria-hidden="true"></span><span class="rw-check-text">Chío</span>');
    expect(html).toContain('<details class="rw-dalsi rw-pole--cely" open>');
    expect(html).toContain('value="100000"');
    expect(html).toContain('<option value="2" selected>2 a více</option>');
    expect(html).toContain('<input type="hidden" name="razeni" value="cena-vzestupne">');
    expect(html).toContain('<div class="rw-tlacitka rw-pole--cely rw-tlacitka--vyber">');
    expect(html).toContain('<a class="rw-zrusit" href="./" title="Kliknutím zrušíte filtr" aria-label="Zrušit filtr">');
    expect(filtry({ lokalita: 'Adeje' })).toContain('value="Adeje" checked>');
  });

  it('texty z adresy se escapují', () => {
    const html = filtry({ typ: '"><script>x</script>', lokalita: ['<b>'] });
    expect(html).not.toMatch(/<script>|<b>/);
  });
});

describe.skipIf(!phpAvailable)('render-remax-filtry.php – řazení', () => {
  it('záložky od nejnovější/nejstarší/nejlevnější/nejdražší s filtry, mobilní výběr se skrytými poli', () => {
    const html = razeni({ typ: 'Vila', lokalita: ['Adeje'], prodane: '1', strana: '3' });
    expect(html).toMatch(/^<nav class="rw-razeni" aria-label="Řazení nabídek">/);
    expect(html).toContain('<li class="rw-aktivni"><a href="./?typ=Vila&amp;lokalita%5B0%5D=Adeje&amp;prodane=1" aria-current="true">od nejnovější</a></li>');
    expect(html).toContain('<li><a href="./?typ=Vila&amp;lokalita%5B0%5D=Adeje&amp;prodane=1&amp;razeni=nejstarsi">od nejstarší</a></li>');
    expect(html).toContain('razeni=cena-vzestupne">od nejlevnější</a>');
    expect(html).toContain('razeni=cena-sestupne">od nejdražší</a>');
    expect(html).toContain('<form class="rw-razeni-vyber" method="get" action="">');
    expect(html).toContain('<input type="hidden" name="typ" value="Vila">');
    expect(html).toContain('<input type="hidden" name="lokalita[]" value="Adeje">');
    expect(html).toContain('<input type="hidden" name="prodane" value="1">');
    expect(html).not.toContain('name="strana"');
    expect(html).toContain('<select id="rw-razeni" name="razeni"><option value="nejnovejsi" selected>od nejnovější</option>');
    expect(html).toContain('<button type="submit" class="rw-tlacitko">Seřadit</button>');
    expect(razeni({ razeni: 'cena-sestupne' })).toContain('<li class="rw-aktivni"><a href="./?razeni=cena-sestupne" aria-current="true">od nejdražší</a></li>');
  });
});
