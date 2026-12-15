// T05-02 až T05-04: přihlašovací stránka, logika správy a nastavení pro společné přihlášení se správou RSH.
import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, publicFile, runPhp, tempDir } from '../helpers/php.mjs';

const T = 1_800_000_000;
const KLIC = 'ab'.repeat(32);
const KAM = 'https://staging.martinkosar.cz/tenerife-nabidky/sprava/';
const P = { klic: KLIC, odkud: 'https://realitnisuperhrdina.cz/sprava/', kam: KAM, kdo: ['robert'] };
const data = Buffer.from(JSON.stringify({ kdo: 'robert', cas: T, kam: KAM, id: 'c'.repeat(32) })).toString('base64url');
const LISTEK = `${data}.${createHmac('sha256', KLIC).update(data).digest('hex')}`;
const TLACITKO = '<a class="tlacitko" href="https://realitnisuperhrdina.cz/sprava/?a=tenerife">Přihlásit přes realitnisuperhrdina.cz</a>';
const scenar = (config, code) => runPhp(`require '${libFile('sprava.php')}'; $dir = '${tempDir()}/poptavky';
  $config = array_merge(['dir' => $dir], ${php(config)});
  $volej = function (string $metoda, array $get, array $post = [], string $token = '', int $ted = ${T}) use (&$config) {
    $server = ['HTTP_HOST' => 'staging.martinkosar.cz', 'REMOTE_ADDR' => '203.0.113.9', 'SCRIPT_NAME' => '/w/sprava/index.php', 'REQUEST_METHOD' => $metoda, 'HTTP_ORIGIN' => 'https://staging.martinkosar.cz'];
    return tn_sprava_zpracuj($server, $get, $post, $token === '' ? [] : ['tn_sprava' => $token], $config, $ted);
  };
  $token = fn (array $r): string => preg_match('/tn_sprava=([0-9a-f]{64});/', implode(' ', $r[1]), $m) ? $m[1] : '';
  $vstup = ['a' => 'vstup', 'vstupenka' => '${LISTEK}'];
  ${code}`);

describe('sprava-vzhled.php – společné přihlášení', () => {
  it('podpis funkce', () => {
    expect(readSource('public/lib/sprava-vzhled.php')).toContain("function tn_sprava_html_prihlaseni(string $zprava = '', string $odkaz = '', bool $heslo = true): string");
  });
  it.skipIf(!phpAvailable)('vzhled-prihlaseni: tlačítko a volitelně formulář s heslem', () => {
    const h = (a) => runPhp(`require '${libFile('sprava-vzhled.php')}'; ${out(`tn_sprava_html_prihlaseni(${a})`)}`);
    expect(h(`'', 'https://realitnisuperhrdina.cz/sprava/?a=tenerife', false`)).toContain(TLACITKO);
    expect(h(`'', 'https://x.cz/', false`)).not.toContain('name="heslo"');
    expect(h(`'', 'https://x.cz/'`)).toContain('name="heslo"');
    expect(h(`'zpráva'`)).not.toContain('realitnisuperhrdina');
  });
});

describe('sprava.php – společné přihlášení', () => {
  it('načte sprava-propojeni.php', () => {
    expect(readSource('public/lib/sprava.php')).toContain("require_once __DIR__ . '/sprava-propojeni.php';");
    if (phpAvailable) expect(lintPhp(libFile('sprava.php'))).toBeNull();
  });

  it.skipIf(!phpAvailable)('vstup se vstupenkou: cookie a mezistránka, podruhé už ne; bez hesel jen tlačítko', () => {
    const r = scenar({ propojeni: P }, `$prvni = $volej('GET', []); $ok = $volej('GET', $vstup); $t = $token($ok); $znovu = $volej('GET', $vstup);
      ${out(`[$prvni[0], $prvni[2], $ok[0], count($ok[1]), $ok[2], str_contains($volej('GET', [], [], $t)[2], 'Zatím žádné poptávky.'), count($znovu[1]), $znovu[2]]`)}`);
    expect(r[0]).toBe(200);
    expect(r[1]).toContain(TLACITKO);
    expect(r[1]).not.toContain('name="heslo"');
    expect(r.slice(2, 4)).toEqual([200, 2]);
    expect(r[4]).toContain('content="0;url=?a=seznam"');
    expect(r[5]).toBe(true);
    expect(r[6]).toBe(1);
    expect(r[7]).toContain('už neplatí');
  });

  it.skipIf(!phpAvailable)('bez nastaveného propojení vstupenka nic neotevře', () => {
    const hash = { users: { robert: 'x' } };
    const r = scenar(hash, `$v = $volej('GET', $vstup); ${out(`[count($v[1]), str_contains($v[2], 'name="heslo"'), str_contains($v[2], 'Přihlásit přes')]`)}`);
    expect(r).toEqual([1, true, false]);
    expect(scenar({}, out(`$volej('GET', $vstup)[0]`))).toBe(503);
  });

  it.skipIf(!phpAvailable)('změna hesla vede do RSH; odebrané jméno ztratí přístup hned', () => {
    const r = scenar({ propojeni: P }, `$t = $token($volej('GET', $vstup)); $h = $volej('GET', ['a' => 'heslo'], [], $t)[2];
      $config['propojeni']['kdo'] = ['martin']; ${out(`[$h, str_contains($volej('GET', [], [], $t)[2], 'Přihlásit přes')]`)}`);
    expect(r[0]).toContain('href="https://realitnisuperhrdina.cz/sprava/?a=heslo"');
    expect(r[0]).not.toContain('name="nove"');
    expect(r[1]).toBe(true);
  });
});

describe('sprava/index.php – společné přihlášení', () => {
  it('nastavení propojení jen ze serveru, mimo git', () => {
    expect(readSource('public/sprava/index.php')).toContain("dirname(__DIR__) . '/lib/propojeni-config.php'");
    expect(readSource('.gitignore')).toContain('public/lib/propojeni-config.php');
    if (phpAvailable) expect(lintPhp(publicFile('sprava/index.php'))).toBeNull();
  });
});
