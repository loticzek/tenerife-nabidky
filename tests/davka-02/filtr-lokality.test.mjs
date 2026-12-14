// T02-01: nabidky-filtr.php – víc lokalit najednou (lokalita[] z varianty REMAX West) a řazení od nejstarší.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('nabidky-filtr.php')}'; ${out(expr)}`);
const n = (id, o = {}) => ({ id, titulek: `N${id}`, cena: 100000 * id, loznice: 2, koupelny: 1, plocha: 50 + id, typ: 'Apartmán', stav: 'na-prodej', lokalita: 'Los Cristianos', obec: 'Arona', lat: null, lng: null, foto: '', poradi: id, ...o });
const polozky = [n(1), n(2, { lokalita: 'Adeje' }), n(3, { lokalita: 'Chío' }), n(4, { lokalita: 'Adeje' }), n(5, { lokalita: 'Los Gigantes' })];
const ids = (rows) => rows.map((r) => r.id);
const P = (get) => `tn_parametry(${php(get)})`;

describe('nabidky-filtr.php – zdroj (dávka 2)', () => {
  it('řazení od nejstarší hned po nejnovější', () => {
    const src = readSource('public/lib/nabidky-filtr.php');
    expect(src).toMatch(/'nejnovejsi' => 'Nejnovější',\s*'nejstarsi' => 'Nejstarší',/);
    expect(src).toContain("'lokality' => $lokality,");
  });
});

describe.skipIf(!phpAvailable)('nabidky-filtr.php – lokality a řazení (dávka 2)', () => {
  it('lokalita[] z adresy: jen platné texty, bez opakování, nejvýš 60 znaků', () => {
    expect(call(`${P({})}['lokality']`)).toEqual([]);
    expect(call(`${P({ lokalita: 'Adeje' })}['lokality']`)).toEqual([]);
    expect(call(`${P({ lokalita: [' Adeje ', 'Chío', 'Adeje', ['x'], '', 'x'.repeat(61)] })}`)).toMatchObject({ lokalita: '', lokality: ['Adeje', 'Chío'] });
  });

  it('filtr podle víc lokalit; prázdný seznam nefiltruje', () => {
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ lokalita: ['Adeje', 'Chío'] })})`))).toEqual([4, 3, 2]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ lokalita: 'Chío' })})`))).toEqual([3]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({})})`))).toEqual([5, 4, 3, 2, 1]);
  });

  it('řazení od nejstarší', () => {
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ razeni: 'nejstarsi' })})`))).toEqual([1, 2, 3, 4, 5]);
    expect(call(`array_keys(TN_RAZENI)`)).toEqual(['nejnovejsi', 'nejstarsi', 'cena-vzestupne', 'cena-sestupne', 'plocha-sestupne']);
  });

  it('dotaz do adresy zachová víc lokalit jako lokalita[]', () => {
    expect(call(`tn_dotaz(${P({ lokalita: ['Adeje', 'Chío'], razeni: 'nejstarsi' })}, ['strana' => 2])`)).toBe(
      '?lokalita%5B0%5D=Adeje&lokalita%5B1%5D=Ch%C3%ADo&razeni=nejstarsi&strana=2'
    );
    expect(call(`tn_dotaz(${P({ lokalita: 'Adeje' })})`)).toBe('?lokalita=Adeje');
  });
});
