// T02-03: public/lib/render-remax-karta.php – karta nabídky ve variantě REMAX West (kopie karty remax-west.cz).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const n = (o = {}) => ({ id: 260244, titulek: 'Apartmán s terasou', cena: 265000, loznice: 2, koupelny: 2, plocha: 76, typ: 'Apartmán', stav: 'na-prodej', lokalita: 'Puerto de Santiago', obec: 'Santiago del Teide', lat: null, lng: null, foto: 'https://media.canarexreal.com/properties/260244/a.jpg', poradi: 5, ...o });
const karta = (o, kotva = '') => runPhp(`require '${libFile('render-remax-karta.php')}'; ${out(`tn_remax_karta(${php(n(o))}, ${JSON.stringify(kotva)})`)}`);

describe('render-remax-karta.php – zdroj', () => {
  it('funkce tn_remax_karta, štítky stavů, format.php', () => {
    const src = readSource('public/lib/render-remax-karta.php');
    expect(src).toMatch(/function tn_remax_karta\(array \$n, string \$kotva = ''\): string/);
    expect(src).toContain("const TN_REMAX_STAVY = ['na-prodej' => 'Prodej', 'rezervovano' => 'Rezervováno', 'prodano' => 'Prodáno'];");
    expect(src).toContain("require_once __DIR__ . '/format.php';");
    if (phpAvailable) expect(lintPhp(libFile('render-remax-karta.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('render-remax-karta.php – HTML', () => {
  it('štítek, fotka, nadpis s odkazem, lokalita s ikonou a cena', () => {
    const html = karta();
    expect(html).toMatch(/^<article class="rw-karta rw-karta--na-prodej">/);
    expect(html).toContain('<div class="rw-stitky">Prodej, Apartmán</div>');
    expect(html).toContain('<figure class="rw-karta-foto"><a href="nabidka.php?id=260244" tabindex="-1" aria-hidden="true">');
    expect(html).toContain('<img src="https://media.canarexreal.com/properties/260244/a.jpg" alt="" width="415" height="405" loading="lazy" decoding="async">');
    expect(html).toContain('<h2 class="rw-karta-titulek"><a href="nabidka.php?id=260244">Apartmán s terasou</a></h2>');
    expect(html).toMatch(/<div class="rw-karta-misto"><svg class="rw-pin"[^>]*aria-hidden="true"[\s\S]*?<\/svg><span>Puerto de Santiago<\/span><\/div>/);
    expect(html).toContain('<span class="rw-karta-cena">265 000 <span class="rw-mena">€</span></span>');
    expect(html).toMatch(/<\/div><\/article>$/);
  });

  it('rezervovaná a prodaná, bez typu, bez ceny, bez fotky, bez lokality (obec), kotva', () => {
    expect(karta({ stav: 'rezervovano', typ: 'Vila' })).toContain('<div class="rw-stitky">Rezervováno, Vila</div>');
    expect(karta({ stav: 'prodano', typ: '' })).toContain('<div class="rw-stitky">Prodáno</div>');
    expect(karta({ stav: 'prodano' })).toMatch(/^<article class="rw-karta rw-karta--prodano">/);
    expect(karta({ cena: null })).toContain('<span class="rw-karta-cena rw-karta-cena--dotaz">Cena na dotaz</span>');
    expect(karta({ foto: '' })).not.toContain('<img');
    expect(karta({ lokalita: '' })).toContain('<span>Santiago del Teide</span>');
    expect(karta({ titulek: '' })).toContain('>Nabídka 260244</a></h2>');
    expect(karta({}, 'nabidka-13')).toMatch(/^<article class="rw-karta rw-karta--na-prodej" id="nabidka-13">/);
  });

  it('texty z API se escapují', () => {
    const html = karta({ titulek: '<script>x</script>', typ: '"><b>', lokalita: '<i>L</i>' });
    expect(html).not.toMatch(/<script>|<b>|<i>/);
    expect(html).toContain('&lt;script&gt;x&lt;/script&gt;');
  });
});
