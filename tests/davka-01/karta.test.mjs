// T01-03: public/lib/render-karta.php (karta nabídky ve výpisu).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const NBSP = ' ';
const karta = (n) => runPhp(`require '${libFile('render-karta.php')}'; ${out(`tn_karta(${php(n)})`)}`);
const zaklad = { id: 260244, titulek: 'Apartmán s terasou', cena: 265000, loznice: 2, koupelny: 2, plocha: 76, typ: 'Apartmán', stav: 'na-prodej', lokalita: 'Puerto de Santiago', obec: '', lat: 28.2, lng: -16.8, foto: 'https://media.canarexreal.com/properties/260244/a.jpg', poradi: 256 };

describe('render-karta.php – zdroj', () => {
  it('existuje, načítá format.php a definuje tn_karta', () => {
    const src = readSource('public/lib/render-karta.php');
    expect(src).toMatch(/require_once __DIR__ \. '\/format\.php';/);
    expect(src).toMatch(/function tn_karta\(/);
  });
});

describe.skipIf(!phpAvailable)('render-karta.php – chování', () => {
  it('karta nabídky na prodej', () => {
    expect(karta(zaklad)).toBe(
      '<article class="karta karta--na-prodej"><a class="karta-odkaz" href="nabidka.php?id=260244"><div class="karta-foto">' +
        '<img src="https://media.canarexreal.com/properties/260244/a.jpg" alt="" width="640" height="427" loading="lazy" decoding="async"></div>' +
        `<div class="karta-telo"><p class="karta-cena">265${NBSP}000${NBSP}€</p><h2 class="karta-titulek">Apartmán s terasou</h2>` +
        '<p class="karta-misto">Apartmán · Puerto de Santiago</p>' +
        `<p class="karta-parametry">76${NBSP}m² · 2${NBSP}ložnice · 2${NBSP}koupelny</p></div></a></article>`
    );
  });

  it('štítek u rezervované a prodané, bez fotky a titulku náhradní text', () => {
    const rez = karta({ ...zaklad, stav: 'rezervovano' });
    expect(rez).toContain('<article class="karta karta--rezervovano">');
    expect(rez).toContain('<span class="karta-stitek">Rezervováno</span>');
    const prod = karta({ ...zaklad, stav: 'prodano', foto: '', titulek: '', cena: null });
    expect(prod).toContain('<span class="karta-stitek">Prodáno</span>');
    expect(prod).not.toContain('<img');
    expect(prod).toContain('<h2 class="karta-titulek">Nabídka 260244</h2>');
    expect(prod).toContain('<p class="karta-cena">Cena na dotaz</p>');
    expect(karta(zaklad)).not.toContain('karta-stitek');
  });

  it('escapuje texty z API', () => {
    const zla = karta({ ...zaklad, titulek: '<img src=x onerror=alert(1)>', lokalita: '"><script>', typ: 'A&B' });
    expect(zla).not.toMatch(/<img src=x|<script>/);
    expect(zla).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(zla).toContain('A&amp;B · &quot;&gt;&lt;script&gt;');
  });
});
