// T03-03: public/lib/poptavka-ochrana.php – past na roboty, časová pojistka, původ a limit pokusů.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('poptavka-ochrana.php')}'; ${out(expr)}`);

describe('poptavka-ochrana.php – zdroj', () => {
  it('funkce tn_, bez ctype, IP se neukládá (hash se solí)', () => {
    const src = readSource('public/lib/poptavka-ochrana.php');
    for (const fn of ['tn_ochrana_past', 'tn_ochrana_cas', 'tn_ochrana_puvod', 'tn_ochrana_limit', 'tn_ochrana_limit_uklid', 'tn_ochrana_casy']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).not.toMatch(/ctype_|\bmb_/);
    expect(src).toContain("hash('sha256', $sul . '|' . $ip)");
    if (phpAvailable) expect(lintPhp(libFile('poptavka-ochrana.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('poptavka-ochrana.php – chování', () => {
  it('past: pole web musí být prázdné nebo chybět', () => {
    expect(call(`tn_ochrana_past(${php({})})`)).toBe(true);
    expect(call(`tn_ochrana_past(${php({ web: '' })})`)).toBe(true);
    expect(call(`tn_ochrana_past(${php({ web: 'http://spam' })})`)).toBe(false);
    expect(call(`tn_ochrana_past(${php({ web: ['x'] })})`)).toBe(false);
  });

  it('časová pojistka: 3 s až 24 h od zobrazení', () => {
    const ted = 1_800_000_000;
    expect(call(`tn_ochrana_cas(${php({ t: String(ted - 3) })}, ${ted})`)).toBe(true);
    expect(call(`tn_ochrana_cas(${php({ t: String(ted - 86400) })}, ${ted})`)).toBe(true);
    expect(call(`tn_ochrana_cas(${php({ t: String(ted - 2) })}, ${ted})`)).toBe(false);
    expect(call(`tn_ochrana_cas(${php({ t: String(ted - 86401) })}, ${ted})`)).toBe(false);
    expect(call(`tn_ochrana_cas(${php({ t: String(ted + 10) })}, ${ted})`)).toBe(false);
    expect(call(`tn_ochrana_cas(${php({ t: '12a' })}, ${ted})`)).toBe(false);
    expect(call(`tn_ochrana_cas(${php({})}, ${ted})`)).toBe(false);
  });

  it('původ: Origin, jinak Referer, se stejným hostitelem jako web', () => {
    expect(call(`tn_ochrana_puvod('https://staging.martinkosar.cz', null, 'staging.martinkosar.cz')`)).toBe(true);
    expect(call(`tn_ochrana_puvod(null, 'https://STAGING.martinkosar.cz/tenerife-nabidky/nabidka.php?id=1', 'staging.martinkosar.cz')`)).toBe(true);
    expect(call(`tn_ochrana_puvod('null', 'https://staging.martinkosar.cz/x', 'staging.martinkosar.cz')`)).toBe(true);
    expect(call(`tn_ochrana_puvod('https://zly.example', 'https://staging.martinkosar.cz/', 'staging.martinkosar.cz')`)).toBe(false);
    expect(call(`tn_ochrana_puvod(null, null, 'staging.martinkosar.cz')`)).toBe(false);
    expect(call(`tn_ochrana_puvod('https://a.cz', null, '')`)).toBe(false);
  });

  it('limit: 5 pokusů za hodinu na IP, soubory bez IP, staré se smažou', () => {
    const dir = `${tempDir()}/limit`;
    const ted = 1_800_000_000;
    const vysledky = call(`array_map(fn ($i) => tn_ochrana_limit('${dir}', '203.0.113.7', ${ted} + $i), range(0, 5))`);
    expect(vysledky).toEqual([true, true, true, true, true, false]);
    expect(call(`tn_ochrana_limit('${dir}', '198.51.100.1', ${ted})`)).toBe(true);
    const soubory = readdirSync(dir);
    expect(soubory).toContain('sul.key');
    expect(soubory.filter((f) => f.endsWith('.rate'))).toHaveLength(2);
    for (const f of soubory) {
      expect(f).not.toContain('203.0.113.7');
      expect(readFileSync(`${dir}/${f}`, 'utf8')).not.toContain('203.0.113.7');
    }
    expect(call(`tn_ochrana_limit('${dir}', '203.0.113.7', ${ted} + 3700)`)).toBe(true);
    expect(readdirSync(dir).filter((f) => f.endsWith('.rate'))).toHaveLength(1);
    expect(existsSync(`${dir}/sul.key`)).toBe(true);
  });
});
