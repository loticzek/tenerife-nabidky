// T01-04: public/lib/render-filtry.php (formulář filtrů, GET, bez JavaScriptu).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const formular = (get, moznosti) =>
  runPhp(`require '${libFile('render-filtry.php')}'; ${out(`tn_filtry_html(tn_parametry(${php(get)}), ${php(moznosti)})`)}`);
const moznosti = { typy: { 'Apartmán': 10, Vila: 2 }, lokality: { 'Los Cristianos': 5, 'Playa de las Américas': 3 } };

describe('render-filtry.php – zdroj', () => {
  it('existuje, načítá format.php a nabidky-filtr.php', () => {
    const src = readSource('public/lib/render-filtry.php');
    expect(src).toMatch(/require_once __DIR__ \. '\/format\.php';/);
    expect(src).toMatch(/require_once __DIR__ \. '\/nabidky-filtr\.php';/);
    expect(src).toMatch(/function tn_filtry_html\(/);
  });
});

describe.skipIf(!phpAvailable)('render-filtry.php – chování', () => {
  it('formulář GET se všemi poli a popisky', () => {
    const html = formular({}, moznosti);
    expect(html).toMatch(/^<form class="filtry" id="filtry" method="get" action="" role="search" aria-label="Filtr nabídek">/);
    for (const [id, popis] of [['typ', 'Typ nemovitosti'], ['lokalita', 'Lokalita'], ['cena_od', 'Cena od (€)'], ['cena_do', 'Cena do (€)'], ['loznice', 'Ložnice'], ['razeni', 'Řazení'], ['prodane', 'Zobrazit i prodané']]) {
      expect(html).toContain(`<label for="filtr-${id}">${popis}</label>`);
      expect(html).toContain(`id="filtr-${id}" name="${id}"`);
    }
    expect(html).toContain('<option value="">Všechny typy</option><option value="Apartmán">Apartmán (10)</option><option value="Vila">Vila (2)</option>');
    expect(html).toContain('<option value="Playa de las Américas">Playa de las Américas (3)</option>');
    expect(html).toContain('<option value="nejnovejsi" selected>Nejnovější</option>');
    expect(html).toContain('<button type="submit" class="tlacitko">Zobrazit nabídky</button>');
    expect(html).toContain('<a class="filtry-zrusit" href="./">Zrušit filtry</a>');
    expect(html.endsWith('</form>')).toBe(true);
  });

  it('předvyplní hodnoty z adresy a zachová vybranou hodnotu mimo možnosti', () => {
    const html = formular({ typ: 'Vila', lokalita: 'Chío', cena_od: '100000', loznice: '2', razeni: 'cena-vzestupne', prodane: '1' }, moznosti);
    expect(html).toContain('<option value="Vila" selected>Vila (2)</option>');
    expect(html).toContain('<option value="Chío" selected>Chío</option>');
    expect(html).toMatch(/name="cena_od"[^>]*value="100000"/);
    expect(html).toMatch(/name="cena_do"[^>]*value=""/);
    expect(html).toContain('<option value="2" selected>2 a více</option>');
    expect(html).toContain('<option value="cena-vzestupne" selected>Od nejlevnější</option>');
    expect(html).toMatch(/name="prodane" type="checkbox" value="1" checked>/);
  });

  it('escapuje hodnoty z adresy', () => {
    const html = formular({ lokalita: '"><script>alert(1)</script>' }, { typy: {}, lokality: {} });
    expect(html).not.toContain('<script>');
    expect(html).toContain('value="&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;" selected');
  });
});
