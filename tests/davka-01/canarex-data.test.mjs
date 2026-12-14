// T01-08: public/lib/canarex-data.php (stažení z API Canarex, mezipaměť, týdenní obnova). Bez sítě: složka s odpověďmi API.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { fixtureDir, libFile, out, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const call = (expr, env) => runPhp(`require '${libFile('canarex-data.php')}'; ${out(expr)}`, env);
const ts = (iso) => Math.floor(Date.parse(iso) / 1000);
const zaznam = (dir, nazev) => JSON.parse(readFileSync(join(dir, `${nazev}.json`), 'utf8'));
const polozka = (index, poradi) => ({ id: index, index, poradi, cena_v_eur: 100000, statusy_id: 1 });
function fixture(stranky) {
  const dir = tempDir();
  stranky.forEach((obsah, i) => writeFileSync(join(dir, `listings-${i + 1}.json`), JSON.stringify(obsah)));
  return dir;
}

describe('canarex-data.php – zdroj', () => {
  it('existuje, používá API Canarex a definuje funkce', () => {
    const src = readSource('public/lib/canarex-data.php');
    expect(src).toContain("const TN_API = 'https://api.canarexreal.com/api';");
    expect(src).toContain('const TN_API_LIMIT = 200;');
    for (const fn of ['tn_data_dir', 'tn_hranice_obnovy', 'tn_api_get', 'tn_stahni_seznam', 'tn_stahni_detail', 'tn_mezipamet', 'tn_nabidky_surove', 'tn_nabidka_surova']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toMatch(/flock\(/);
  });
});

describe.skipIf(!phpAvailable)('canarex-data.php – chování', () => {
  it('hranice obnovy = poslední sobota 3:00 v Praze', () => {
    const sobota = ts('2026-12-19T02:00:00Z'); // 3:00 SEČ
    expect(call(`tn_hranice_obnovy(${ts('2026-12-18T11:00:00Z')})`)).toBe(ts('2026-12-12T02:00:00Z'));
    expect(call(`tn_hranice_obnovy(${ts('2026-12-19T01:59:00Z')})`)).toBe(ts('2026-12-12T02:00:00Z'));
    expect(call(`tn_hranice_obnovy(${sobota})`)).toBe(sobota);
    expect(call(`tn_hranice_obnovy(${ts('2026-12-20T20:00:00Z')})`)).toBe(sobota);
    expect(call(`tn_hranice_obnovy(${ts('2026-12-25T23:00:00Z')})`)).toBe(sobota);
    expect(call(`tn_hranice_obnovy(${ts('2026-07-04T01:00:00Z')})`)).toBe(ts('2026-07-04T01:00:00Z')); // 3:00 SELČ
  });

  it('stáhne seznam, uloží ho a do hranice obnovy ho bere z mezipaměti', () => {
    const data = tempDir();
    const ted = ts('2026-12-14T18:00:00Z');
    const prvni = call(`tn_nabidky_surove(${ted})`, { TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: data });
    expect(prvni).toHaveLength(16);
    expect(prvni[0].index).toBe(260244);
    expect(zaznam(data, 'seznam')).toMatchObject({ stazeno: ted, pokus: ted });
    const prazdna = tempDir();
    const znovu = call(`count(tn_nabidky_surove(${ted + 4 * 86400}))`, { TN_CANAREX_FIXTURE: prazdna, TN_DATA_DIR: data });
    expect(znovu).toBe(16);
  });

  it('po hranici stáhne znovu; když API neodpoví, vrátí starou kopii a hodinu to nezkouší', () => {
    const data = tempDir();
    const ted = ts('2026-12-14T18:00:00Z');
    call(`tn_nabidky_surove(${ted})`, { TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: data });
    const vypadek = { TN_CANAREX_FIXTURE: tempDir(), TN_DATA_DIR: data };
    const nedele = ts('2026-12-20T10:00:00Z');
    expect(call(`count(tn_nabidky_surove(${nedele}))`, vypadek)).toBe(16);
    expect(zaznam(data, 'seznam')).toMatchObject({ stazeno: ted, pokus: nedele });
    const nova = { TN_CANAREX_FIXTURE: fixture([{ thumbnails: [polozka(1, 2), polozka(2, 1)], total: 2 }]), TN_DATA_DIR: data };
    expect(call(`count(tn_nabidky_surove(${nedele + 1800}))`, nova)).toBe(16);
    expect(call(`count(tn_nabidky_surove(${nedele + 3700}))`, nova)).toBe(2);
    expect(zaznam(data, 'seznam')).toMatchObject({ stazeno: nedele + 3700 });
  });

  it('bez mezipaměti a bez API null; stránky API se spojí; neúplná data se neuloží', () => {
    const ted = ts('2026-12-14T18:00:00Z');
    expect(call(`tn_nabidky_surove(${ted})`, { TN_CANAREX_FIXTURE: tempDir(), TN_DATA_DIR: tempDir() })).toBeNull();
    const dveStranky = fixture([{ thumbnails: [polozka(1, 3), polozka(2, 2)], total: 3 }, { thumbnails: [polozka(3, 1)], total: 3 }]);
    expect(call(`array_column(tn_nabidky_surove(${ted}), 'index')`, { TN_CANAREX_FIXTURE: dveStranky, TN_DATA_DIR: tempDir() })).toEqual([1, 2, 3]);
    const neuplne = fixture([{ thumbnails: [polozka(1, 3)], total: 5 }, { thumbnails: [], total: 5 }]);
    const data = tempDir();
    expect(call(`tn_nabidky_surove(${ted})`, { TN_CANAREX_FIXTURE: neuplne, TN_DATA_DIR: data })).toBeNull();
    expect(existsSync(join(data, 'seznam.json'))).toBe(false);
  });

  it('detail jen pro nabídku ze seznamu, uloží se do mezipaměti', () => {
    const data = tempDir();
    const env = { TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: data };
    const ted = ts('2026-12-14T18:00:00Z');
    const d = call(`tn_nabidka_surova(260244, ${ted})`, env);
    expect(d.index).toBe(260244);
    expect(d.inzeraty_preklady[0].popis.type).toBe('doc');
    expect(zaznam(data, 'detail-260244')).toMatchObject({ stazeno: ted });
    expect(call(`tn_nabidka_surova(999999, ${ted})`, env)).toBeNull();
    expect(existsSync(join(data, 'detail-999999.json'))).toBe(false);
    expect(call(`tn_nabidka_surova(260230, ${ted})`, env)).toBeNull(); // ve seznamu je, API detail nezná (404)
  });

  it('TN_DATA_DIR a výchozí složka mimo web', () => {
    const dir = tempDir();
    mkdirSync(join(dir, 'x'));
    expect(call('tn_data_dir()', { TN_DATA_DIR: `${dir}/x/` })).toBe(`${dir}/x`);
    const vychozi = call('tn_data_dir()', { TN_DATA_DIR: '' });
    expect(vychozi.replaceAll('\\', '/').endsWith('/tenerife-data')).toBe(true);
    expect(vychozi).not.toContain('public');
  });
});
