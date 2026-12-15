// T05-01: public/lib/sprava-propojeni.php – společné přihlášení se správou RSH: podepsaná vstupenka, minuta, jednou.
// Formát vstupenky hlídá i tests/sprint-20/admin-propojeni.test.mjs v projektu realitnisuperhrdina (musí být stejný).
import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const T = 1_800_000_000;
const KLIC = 'ab'.repeat(32);
const KAM = 'https://staging.martinkosar.cz/tenerife-nabidky/sprava/';
const P = { klic: KLIC, odkud: 'https://realitnisuperhrdina.cz/sprava/', kam: KAM, kdo: ['robert', 'martin'] };
const listek = (zmena = {}, klic = KLIC) => {
  const data = Buffer.from(JSON.stringify({ kdo: 'robert', cas: T, kam: KAM, id: 'c'.repeat(32), ...zmena })).toString('base64url');
  return `${data}.${createHmac('sha256', klic).update(data).digest('hex')}`;
};
const over = (listky, ted = T, dir = tempDir()) => runPhp(`require '${libFile('sprava-propojeni.php')}'; ${out(`array_map(fn ($v) => tn_propojeni_over(${php(P)}, $v, '${dir}', ${ted}), ${php(listky)})`)}`);

describe('sprava-propojeni.php – zdroj', () => {
  it('podpis přes hash_equals, jednorázově přes fopen x, nic nevypisuje', () => {
    const src = readSource('public/lib/sprava-propojeni.php');
    expect(src).toContain("hash_equals(hash_hmac('sha256', ");
    expect(src).toContain("fopen($soubor, 'x')");
    expect(src.indexOf('hash_equals(')).toBeLessThan(src.indexOf('json_decode('));
    for (const t of ['echo ', 'error_log', 'unserialize', '$_GET']) expect(src).not.toContain(t);
    if (phpAvailable) expect(lintPhp(libFile('sprava-propojeni.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('sprava-propojeni.php – chování', () => {
  it('platná vstupenka pustí uživatele jen jednou', () => {
    const v = listek();
    expect(over([v, v, listek({ kdo: 'martin', id: 'd'.repeat(32) })])).toEqual(['robert', null, 'martin']);
  });

  it('podvržená, pro jiný web, neznámé jméno, poškozená', () => {
    const [data, podpis] = listek().split('.');
    const cizi = Buffer.from(JSON.stringify({ kdo: 'martin', cas: T, kam: KAM, id: 'c'.repeat(32) })).toString('base64url');
    expect(over([listek({}, 'cd'.repeat(32)), `${cizi}.${podpis}`, `${data}.`, data, '', listek({ kam: 'https://jinde.cz/' }), listek({ kdo: 'pavel' }), listek({ kdo: ['robert'] }), listek({ id: '../x' }), listek({ cas: String(T) }), `${listek()}\n`])).toEqual(Array(11).fill(null));
  });

  it('platí minutu a snese rozdíl hodin serverů nejvýš minutu', () => {
    expect(over([listek({ cas: T - 120 })])).toEqual(['robert']);
    expect(over([listek({ cas: T - 121 })])).toEqual([null]);
    expect(over([listek({ cas: T + 60 })])).toEqual(['robert']);
    expect(over([listek({ cas: T + 61 })])).toEqual([null]);
  });

  it('neúplné nastavení = propojení vypnuté; neplatná jména se vynechají', () => {
    const cfg = (p) => runPhp(`require '${libFile('sprava-propojeni.php')}'; ${out(`tn_propojeni(${php({ propojeni: p })})`)}`);
    expect(cfg({ ...P, kdo: ['robert', 'X', 5] })).toEqual({ ...P, kdo: ['robert'] });
    for (const spatne of [null, {}, { ...P, klic: 'kratky' }, { ...P, klic: '' }, { ...P, odkud: 'http://x/' }, { ...P, odkud: 'javascript:x' }, { ...P, kam: '' }, { ...P, kdo: 'robert' }]) expect(cfg(spatne)).toBeNull();
  });

  it('mezistránka: meta refresh, escapovaná adresa, noindex', () => {
    const h = runPhp(`require '${libFile('sprava-propojeni.php')}'; ${out(`tn_propojeni_mezistranka('?a=x&b="')`)}`);
    expect(h).toContain('<meta http-equiv="refresh" content="0;url=?a=x&amp;b=&quot;">');
    expect(h).toContain('noindex');
    expect(h).not.toContain('<script');
  });
});
