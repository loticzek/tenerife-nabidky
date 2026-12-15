// T04-22: public/lib/sprava.php – správa poptávek: přihlášení, CSRF, původ, limity, prostředí, stav, výmaz, export, heslo.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const T = 1_800_000_000;
const scenar = (code) => runPhp(`require '${libFile('sprava.php')}'; $dir = '${tempDir()}/poptavky';
  $config = ['dir' => $dir, 'users' => ['robert' => password_hash('heslo-robert-1', PASSWORD_BCRYPT, ['cost' => 4])]];
  $pdo = tn_uloziste_otevri($dir);
  $a = tn_uloziste_vloz($pdo, ['jmeno' => 'Jana Testová', 'email' => 'jana@example.cz'], 260244, 'Byt', 'staging', ${T - 100});
  $ostra = tn_uloziste_vloz($pdo, ['jmeno' => 'Ostrá', 'email' => 'ostra@example.cz'], 260244, 'Byt', 'production', ${T - 100});
  $volej = function (string $metoda, array $get, array $post = [], string $token = '', int $ted = ${T}, array $navic = []) use (&$config) {
    $server = array_merge(['HTTP_HOST' => 'staging.martinkosar.cz', 'REMOTE_ADDR' => '203.0.113.9', 'SCRIPT_NAME' => '/w/sprava/index.php', 'REQUEST_METHOD' => $metoda], $metoda === 'POST' ? ['HTTP_ORIGIN' => 'https://staging.martinkosar.cz'] : [], $navic);
    return tn_sprava_zpracuj($server, $get, $post, $token === '' ? [] : ['tn_sprava' => $token], $config, $ted);
  };
  $prihlas = function (string $heslo, int $ted = ${T}) use ($volej): string {
    $r = $volej('POST', ['a' => 'prihlasit'], ['jmeno' => 'robert', 'heslo' => $heslo], '', $ted);
    return preg_match('/tn_sprava=([0-9a-f]{64})/', implode(' ', $r[1]), $m) ? $m[1] : '';
  };
  $csrf = fn (string $t, int $ted = ${T}) => tn_sprava_relace($dir, $t, $ted)['csrf'];
  ${code}`);

describe('sprava.php – zdroj', () => {
  it('nic nevypisuje, do logu jen pevný text', () => {
    const src = readSource('public/lib/sprava.php');
    expect(src).toContain('function tn_sprava_zpracuj(array $server, array $get, array $post, array $cookies, array $config, int $ted): array');
    expect(src.match(/error_log\([^;]*;/g)).toEqual(["error_log('tn_sprava_selhala');"]);
    for (const t of ['echo ', 'var_dump', ' header(', '$_GET', '$_POST', '$_SERVER', '$_COOKIE', 'ctype_']) expect(src).not.toContain(t);
    if (phpAvailable) expect(lintPhp(libFile('sprava.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('sprava.php – chování', () => {
  it('bez hesel nebo mimo známé prostředí vypnuto (503); bez přihlášení jen formulář bez údajů', () => {
    const r = scenar(`$jinde = $volej('GET', [], [], '', ${T}, ['HTTP_HOST' => 'www.example.cz'])[0]; $l = $volej('GET', ['a' => 'detail', 'id' => '1']);
      $config['users'] = []; ${out(`[$jinde, $volej('GET', [])[0], $l[0], str_contains($l[2], 'name="heslo"'), str_contains($l[2], 'Jana')]`)}`);
    expect(r).toEqual([503, 503, 200, true, false]);
  });

  it('přihlášení: špatné heslo, cizí původ, limit 5 pokusů za 15 minut; cookie jen pro správu', () => {
    const r = scenar(`$spatne = $volej('POST', ['a' => 'prihlasit'], ['jmeno' => 'robert', 'heslo' => 'x']);
      $cizi = $volej('POST', ['a' => 'prihlasit'], ['jmeno' => 'robert', 'heslo' => 'heslo-robert-1'], '', ${T}, ['HTTP_ORIGIN' => 'https://evil.example']);
      $ok = $volej('POST', ['a' => 'prihlasit'], ['jmeno' => 'robert', 'heslo' => 'heslo-robert-1']);
      for ($i = 0; $i < 3; $i++) { $prihlas('x'); }
      ${out(`[str_contains($spatne[2], 'Přihlášení se nepovedlo.'), count($spatne[1]), str_contains($cizi[2], 'nepřišel ze správy'), count($cizi[1]), $ok[0], $ok[1], $prihlas('heslo-robert-1', ${T + 5}), $prihlas('heslo-robert-1', ${T + 901}) !== '']`)}`);
    expect(r.slice(0, 5)).toEqual([true, 1, true, 1, 303]);
    expect(r[5][0]).toBe('Location: ?a=seznam');
    expect(r[5][1]).toMatch(/^Set-Cookie: tn_sprava=[0-9a-f]{64}; Path=\/w\/sprava\/; HttpOnly; Secure; SameSite=Strict$/);
    expect(r.slice(6)).toEqual(['', true]);
  });

  it('seznam, detail a export jen z prostředí správy', () => {
    const r = scenar(`$t = $prihlas('heslo-robert-1'); $s = $volej('GET', [], [], $t)[2]; $e = $volej('POST', ['a' => 'export'], ['csrf' => $csrf($t)], $t);
      ${out(`[str_contains($s, 'Jana Testová'), str_contains($s, 'Ostrá'), str_contains($volej('GET', ['a' => 'detail', 'id' => (string) $a], [], $t)[2], 'jana@example.cz'), $volej('GET', ['a' => 'detail', 'id' => (string) $ostra], [], $t)[0], $volej('GET', ['a' => 'detail', 'id' => '1 OR 1'], [], $t)[0], $volej('GET', ['a' => 'export'], [], $t)[0], $e[1], str_contains($e[2], 'jana@'), str_contains($e[2], 'ostra@')]`)}`);
    expect(r).toEqual([true, false, true, 404, 404, 404, ['Content-Type: text/csv; charset=utf-8', 'Content-Disposition: attachment; filename="poptavky-2027-01-15.csv"'], true, false]);
  });

  it('změna stavu a výmaz: jen s CSRF; historie zná, kdo změnil', () => {
    const r = scenar(`$t = $prihlas('heslo-robert-1'); $g = ['a' => 'stav', 'id' => (string) $a]; $d = ['a' => 'smazat', 'id' => (string) $a];
      $bez = str_contains($volej('POST', $g, ['stav' => 'SOLD'], $t)[2], 'Formulář vypršel'); $pred = tn_uloziste_najdi($pdo, $a, 'staging')['status'];
      $ok = $volej('POST', $g, ['stav' => 'VIEWING', 'csrf' => $csrf($t)], $t); $divny = str_contains($volej('POST', $g, ['stav' => 'X', 'csrf' => $csrf($t)], $t)[2], 'Neznámý stav');
      $hist = tn_uloziste_historie($pdo, $a); $ptat = $volej('GET', $d, [], $t)[2]; $volej('POST', $d, [], $t); $zije = tn_uloziste_najdi($pdo, $a, 'staging') !== null;
      $smaz = $volej('POST', $d, ['csrf' => $csrf($t)], $t);
      ${out(`[$bez, $pred, $ok[0], $ok[1], $divny, $hist, str_contains($ptat, 'Nejde to vrátit.'), $zije, $smaz[1], tn_uloziste_najdi($pdo, $a, 'staging')]`)}`);
    expect(r).toEqual([true, 'NEW', 303, ['Location: ?a=detail&id=1&ulozeno=1'], true, [{ status: 'VIEWING', changed_at: T, kdo: 'robert' }], true, true, ['Location: ?a=seznam&smazano=1'], null]);
  });

  it('změna hesla, odhlášení a odebraný účet', () => {
    const r = scenar(`$t = $prihlas('heslo-robert-1'); $z = fn ($s, $n) => $volej('POST', ['a' => 'heslo'], ['csrf' => $csrf($t), 'heslo' => $s, 'nove' => $n, 'nove2' => $n], $t);
      $spatne = str_contains($z('x', 'nove-heslo-roberta')[2], 'Současné heslo nesouhlasí. Nic se nezměnilo.'); $ok = $z('heslo-robert-1', 'nove-heslo-roberta')[1];
      $stare = $prihlas('heslo-robert-1', ${T + 1}); $nove = $prihlas('nove-heslo-roberta', ${T + 2}) !== '';
      $volej('POST', ['a' => 'odhlasit'], ['csrf' => $csrf($t)], $t); $po = str_contains($volej('GET', [], [], $t)[2], 'name="heslo"');
      $u = $prihlas('nove-heslo-roberta', ${T + 3}); $config['users'] = ['martin' => 'x']; $odebrany = str_contains($volej('GET', [], [], $u)[2], 'Jana');
      ${out('[$spatne, $ok, $stare, $nove, $po, $odebrany]')}`);
    expect(r).toEqual([true, ['Location: ?a=heslo&zmeneno=1'], '', true, true, false]);
  });

  it('poptávky starší než 12 měsíců zmizí i bez nové poptávky', () => {
    const r = scenar(`$ted = ${T + 370 * 86400}; $t = $prihlas('heslo-robert-1', $ted); ${out(`str_contains($volej('GET', [], [], $t, $ted)[2], 'Zatím žádné poptávky.')`)}`);
    expect(r).toBe(true);
  });
});
