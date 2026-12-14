// T01-05: public/lib/format.php (escapování, ceny, tvary slov).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const NBSP = ' ';
const call = (expr) => runPhp(`require '${libFile('format.php')}'; ${out(expr)}`);

describe('format.php – zdroj', () => {
  it('existuje a definuje funkce výpisu', () => {
    const src = readSource('public/lib/format.php');
    for (const fn of ['tn_e', 'tn_cislo', 'tn_cena', 'tn_pocet', 'tn_parametry_text', 'tn_misto_text']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toContain('declare(strict_types=1);');
  });
});

describe.skipIf(!phpAvailable)('format.php – chování', () => {
  it('tn_e escapuje HTML i uvozovky', () => {
    expect(call(`tn_e('<a href="x">Tom\\'s & co</a>')`)).toBe('&lt;a href=&quot;x&quot;&gt;Tom&apos;s &amp; co&lt;/a&gt;');
  });

  it('ceny s nezlomitelnou mezerou a bez ceny „Cena na dotaz“', () => {
    expect(call('tn_cena(265000)')).toBe(`265${NBSP}000${NBSP}€`);
    expect(call('tn_cena(1590000)')).toBe(`1${NBSP}590${NBSP}000${NBSP}€`);
    expect(call('tn_cena(null)')).toBe('Cena na dotaz');
    expect(call('tn_cena(0)')).toBe('Cena na dotaz');
  });

  it('tvary slov podle počtu', () => {
    const tvary = call(`array_map(fn ($n) => tn_pocet($n, 'ložnice', 'ložnice', 'ložnic'), [1, 2, 4, 5, 12])`);
    expect(tvary).toEqual([`1${NBSP}ložnice`, `2${NBSP}ložnice`, `4${NBSP}ložnice`, `5${NBSP}ložnic`, `12${NBSP}ložnic`]);
  });

  it('parametry vynechají nuly, místo spojí typ a lokalitu', () => {
    expect(call(`tn_parametry_text(${php({ plocha: 76, loznice: 2, koupelny: 1 })})`)).toBe(
      `76${NBSP}m² · 2${NBSP}ložnice · 1${NBSP}koupelna`
    );
    expect(call(`tn_parametry_text(${php({ plocha: 2678, loznice: 0, koupelny: 0 })})`)).toBe(`2${NBSP}678${NBSP}m²`);
    expect(call(`tn_parametry_text(${php({ plocha: 0, loznice: 0, koupelny: 5 })})`)).toBe(`5${NBSP}koupelen`);
    expect(call(`tn_misto_text(${php({ typ: 'Apartmán', lokalita: 'Los Cristianos' })})`)).toBe('Apartmán · Los Cristianos');
    expect(call(`tn_misto_text(${php({ typ: '', lokalita: 'Adeje' })})`)).toBe('Adeje');
  });
});
