// T04-03: public/lib/foto.php – fotky přes náš server: jen známé fotky, mezipaměť, jen skutečné obrázky, úklid.
import { existsSync, mkdirSync, readdirSync, readFileSync, utimesSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { fixtureDir, libFile, lintPhp, out, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const TED = Math.floor(Date.parse('2026-12-14T18:00:00Z') / 1000);
const PRVNI = 'aa11906c-ae81-4984-9910-66c5a8a68f46.jpg';
const detail = JSON.parse(readFileSync('tests/fixtures/canarex/listing-260244.json', 'utf8')).listing;
const DRUHA = detail.obrazky.map((o) => o.url.split('/').pop()).find((f) => f !== PRVNI);
const call = (expr, data, fixture = fixtureDir()) => runPhp(`require '${libFile('foto.php')}'; ${out(expr)}`, { TN_DATA_DIR: data, TN_CANAREX_FIXTURE: fixture });

/** Složka odpovědí API s jednou nabídkou (číslo 1, fotka a.jpg) a s daným obsahem fotky. */
function fixture(obsah) {
  const dir = tempDir();
  const obrazky = [{ poradi: 0, url: 'https://media.canarexreal.com/properties/1/a.jpg' }];
  writeFileSync(`${dir}/listings-1.json`, JSON.stringify({ thumbnails: [{ index: 1, obrazky }], total: 1 }));
  if (obsah !== null) writeFileSync(`${dir}/foto.jpg`, obsah);
  return dir;
}

describe('foto.php (lib) – zdroj', () => {
  it('funkce, limity a žádné přesměrování při stahování', () => {
    const src = readSource('public/lib/foto.php');
    for (const fn of ['tn_foto_zdroj', 'tn_foto_stahni', 'tn_foto_nacti', 'tn_foto_uklid_denne', 'tn_foto_uklid']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toContain('CURLOPT_FOLLOWLOCATION => false');
    expect(src).toContain('const TN_FOTO_MAX = ');
    expect(src).not.toMatch(/SSL_VERIFY/);
    if (phpAvailable) expect(lintPhp(libFile('foto.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('foto.php (lib) – chování', () => {
  it('zdroj: první fotka ze seznamu, další z detailu; neznámá nabídka nebo fotka nic', () => {
    expect(call(`[tn_foto_zdroj(260244, '${PRVNI}', ${TED}), tn_foto_zdroj(260244, '${DRUHA}', ${TED}), tn_foto_zdroj(260244, 'x.jpg', ${TED}), tn_foto_zdroj(999999, '${PRVNI}', ${TED}), tn_foto_zdroj(260255, '${PRVNI}', ${TED})]`, tempDir())).toEqual([
      `https://media.canarexreal.com/properties/260244/${PRVNI}`, `https://media.canarexreal.com/properties/260244/${DRUHA}`, '', '', ''
    ]);
  });

  it('stáhne a uloží; podruhé jde z mezipaměti i bez API', () => {
    const data = tempDir();
    const cesta = `${data}/fotky/260244/${PRVNI}`;
    expect(call(`tn_foto_nacti(260244, '${PRVNI}', ${TED})`, data)).toEqual({ cesta, typ: 'image/jpeg' });
    expect(readFileSync(cesta).equals(readFileSync('tests/fixtures/canarex/foto.jpg'))).toBe(true);
    expect(readdirSync(`${data}/fotky/260244`)).toEqual([PRVNI]);
    expect(call(`tn_foto_nacti(260244, '${PRVNI}', ${TED})`, data, tempDir())).toEqual({ cesta, typ: 'image/jpeg' });
  });

  it('nebezpečné nebo neznámé jméno: null a nic se neuloží', () => {
    const data = tempDir();
    expect(call(`array_map(fn ($f) => tn_foto_nacti(260244, $f, ${TED}), ['../seznam.json', '..\\\\x.jpg', 'x.php', 'x.jpg', '', 'a/b.jpg', "${PRVNI}\\n"])`, data)).toEqual([null, null, null, null, null, null, null]);
    expect(existsSync(`${data}/fotky/260244`)).toBe(false);
  });

  it('když nepřijde obrázek, nic neuloží a 10 minut to znovu nezkouší', () => {
    const data = tempDir();
    expect(call(`tn_foto_nacti(1, 'a.jpg', ${TED})`, data, fixture('<html>chyba</html>'))).toBeNull();
    expect(existsSync(`${data}/fotky/1/a.jpg`)).toBe(false);
    const dobra = fixture(readFileSync('tests/fixtures/canarex/foto.jpg'));
    expect(call(`tn_foto_nacti(1, 'a.jpg', ${TED + 300})`, data, dobra)).toBeNull();
    expect(call(`tn_foto_nacti(1, 'a.jpg', ${TED + 700})['typ']`, data, dobra)).toBe('image/jpeg');
    expect(readdirSync(`${data}/fotky/1`)).toEqual(['a.jpg']);
  });

  it('úklid: nabídky mimo seznam celé, při překročení limitu nejstarší fotky', () => {
    const dir = tempDir();
    for (const [id, f, stari] of [[1, 'stara.jpg', 300], [1, 'nova.jpg', 100], [2, 'stredni.jpg', 200], [3, 'pryc.jpg', 1]]) {
      mkdirSync(`${dir}/${id}`, { recursive: true });
      writeFileSync(`${dir}/${id}/${f}`, 'x'.repeat(100));
      utimesSync(`${dir}/${id}/${f}`, TED - stari, TED - stari);
    }
    expect(call(`tn_foto_uklid('${dir}', [1, 2], 1000)`, tempDir())).toBe(1);
    expect(existsSync(`${dir}/3`)).toBe(false);
    expect(call(`tn_foto_uklid('${dir}', [1, 2], 250)`, tempDir())).toBe(1);
    expect(readdirSync(`${dir}/1`)).toEqual(['nova.jpg']);
    expect(existsSync(`${dir}/2/stredni.jpg`)).toBe(true);
  });
});
