// T01-02: public/lib/nabidky-filtr.php (parametry z adresy, filtry, řazení, stránkování, možnosti filtrů).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('nabidky-filtr.php')}'; ${out(expr)}`);
const n = (id, o = {}) => ({ id, titulek: `N${id}`, cena: 100000 * id, loznice: id % 4, koupelny: 1, plocha: 50 + id, typ: 'Apartmán', stav: 'na-prodej', lokalita: 'Los Cristianos', obec: 'Arona', lat: null, lng: null, foto: '', poradi: id, ...o });
const polozky = [
  n(1),
  n(2, { typ: 'Vila', lokalita: 'Adeje', plocha: 300 }),
  n(3, { stav: 'prodano' }),
  n(4, { stav: 'rezervovano', lokalita: 'Adeje' }),
  n(5, { cena: null }),
  n(6, { stav: 'jiny' }),
  n(7, { typ: 'Vila', lokalita: 'Adeje' })
];
const ids = (rows) => rows.map((r) => r.id);
const P = (get) => `tn_parametry(${php(get)})`;

describe('nabidky-filtr.php – zdroj', () => {
  it('existuje a definuje funkce', () => {
    const src = readSource('public/lib/nabidky-filtr.php');
    for (const fn of ['tn_parametry', 'tn_filtruj', 'tn_strankuj', 'tn_moznosti', 'tn_dotaz']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toMatch(/const TN_NA_STRANU = 12;/);
  });
});

describe.skipIf(!phpAvailable)('nabidky-filtr.php – chování', () => {
  it('výchozí parametry a zahození neplatných hodnot', () => {
    // Dávka 2: klíč lokality (víc lokalit najednou, varianta REMAX West).
    const vychozi = { typ: '', lokalita: '', lokality: [], cena_od: 0, cena_do: 0, loznice: 0, prodane: false, razeni: 'nejnovejsi', strana: 1 };
    expect(call(P({}))).toEqual(vychozi);
    expect(call(P({ typ: ['x'], cena_od: '12abc', loznice: '9', razeni: 'drop table', strana: '-3', prodane: 'ano', lokalita: 'x'.repeat(61) }))).toEqual({ ...vychozi, loznice: 5 });
    expect(call(P({ typ: ' Vila ', cena_od: '200 000', cena_do: '450000', loznice: '2', prodane: '1', razeni: 'cena-sestupne', strana: '3' }))).toEqual({
      typ: 'Vila', lokalita: '', lokality: [], cena_od: 200000, cena_do: 450000, loznice: 2, prodane: true, razeni: 'cena-sestupne', strana: 3
    });
  });

  it('bez prodaných a neznámých stavů, nejnovější první', () => {
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({})})`))).toEqual([7, 5, 4, 2, 1]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ prodane: '1' })})`))).toEqual([7, 5, 4, 3, 2, 1]);
  });

  it('filtry typ, lokalita, cena a ložnice', () => {
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ typ: 'Vila' })})`))).toEqual([7, 2]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ lokalita: 'Adeje' })})`))).toEqual([7, 4, 2]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ cena_od: '200000', cena_do: '400000' })})`))).toEqual([4, 2]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ loznice: '3' })})`))).toEqual([7]);
  });

  it('řazení podle ceny a plochy (bez ceny na konci vzestupného řazení)', () => {
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ razeni: 'cena-vzestupne' })})`))).toEqual([1, 2, 4, 7, 5]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ razeni: 'cena-sestupne' })})`))).toEqual([7, 4, 2, 1, 5]);
    expect(ids(call(`tn_filtruj(${php(polozky)}, ${P({ razeni: 'plocha-sestupne' })})`))).toEqual([2, 7, 5, 4, 1]);
  });

  it('stránkování s posunem čísla stránky do rozsahu', () => {
    const rows = Array.from({ length: 30 }, (_, i) => n(i + 1));
    const s2 = call(`tn_strankuj(${php(rows)}, 2)`);
    expect(s2).toMatchObject({ strana: 2, stran: 3, celkem: 30 });
    expect(ids(s2.polozky)).toEqual([13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]);
    expect(call(`tn_strankuj(${php(rows)}, 99)`)).toMatchObject({ strana: 3, stran: 3 });
    expect(call(`tn_strankuj([], 5)`)).toEqual({ polozky: [], strana: 1, stran: 1, celkem: 0 });
  });

  it('možnosti filtrů z neprodaných nabídek, od nejčastější', () => {
    expect(call(`tn_moznosti(${php(polozky)})`)).toEqual({
      typy: { 'Apartmán': 3, Vila: 2 },
      lokality: { Adeje: 3, 'Los Cristianos': 2 }
    });
  });

  it('dotaz do adresy jen s nevýchozími hodnotami', () => {
    expect(call(`tn_dotaz(${P({})})`)).toBe('');
    expect(call(`tn_dotaz(${P({ typ: 'Vila', lokalita: 'Playa de las Américas', prodane: '1' })}, ['strana' => 2])`)).toBe(
      '?typ=Vila&lokalita=Playa%20de%20las%20Am%C3%A9ricas&prodane=1&strana=2'
    );
    expect(call(`tn_dotaz(${P({ strana: '4' })}, ['strana' => 1])`)).toBe('');
  });
});
