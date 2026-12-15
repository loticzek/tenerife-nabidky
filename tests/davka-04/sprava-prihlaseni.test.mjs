// T04-20: public/lib/sprava-prihlaseni.php – přihlášení do správy (převzato z testů RSH S13-04 a S16-03).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const T = 1_800_000_000;
const auth = (code) => runPhp(`require '${libFile('sprava-prihlaseni.php')}'; $dir = '${tempDir()}';
  $h = fn (string $p) => password_hash($p, PASSWORD_BCRYPT, ['cost' => 4]);
  $hesla = ['robert' => $h('heslo-robert-1'), 'martin' => $h('heslo-martin-1')];
  $soubory = fn () => array_map('basename', glob($dir . '/relace/*') ?: []);
  ${code}`);

describe('sprava-prihlaseni.php – zdroj', () => {
  it('vypršení, bezpečné funkce, nic nevypisuje', () => {
    const src = readSource('public/lib/sprava-prihlaseni.php');
    expect(src).toContain('const TN_SPRAVA_NECINNOST = 1800;');
    expect(src).toContain('const TN_SPRAVA_NEJDELE = 28800;');
    for (const t of ['password_verify(', 'hash_equals(', 'random_bytes(32)', "hash('sha256', $token)", 'flock(', 'rename(']) expect(src).toContain(t);
    for (const t of ['echo ', 'var_dump', 'error_log', 'session_start', 'setcookie', '$_COOKIE', '$_POST', 'md5(', 'ctype_']) expect(src).not.toContain(t);
    if (phpAvailable) expect(lintPhp(libFile('sprava-prihlaseni.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('sprava-prihlaseni.php – chování', () => {
  it('ověření hesla', () => {
    expect(auth(out(`[tn_sprava_over($hesla, 'robert', 'heslo-robert-1'), tn_sprava_over($hesla, 'robert', 'heslo-martin-1'), tn_sprava_over($hesla, 'pavel', 'heslo-robert-1'), tn_sprava_over($hesla, 'Robert', 'heslo-robert-1'), tn_sprava_over(['robert' => ''], 'robert', '')]`)))
      .toEqual(['robert', null, null, null, null]);
  });

  it('relace: na serveru jen hash tokenu, prodlužuje se, propadne po 30 minutách a nejpozději po 8 hodinách', () => {
    const r = auth(`$t = tn_sprava_relace_zaloz($dir, 'robert', ${T}); $f = $soubory();
      $obsah = file_get_contents($dir . '/relace/' . $f[0]); $ok = true;
      $rel = tn_sprava_relace($dir, $t, ${T + 1800});
      for ($s = 3000; $s <= 28800; $s += 1200) { $ok = $ok && tn_sprava_relace($dir, $t, ${T} + $s) !== null; }
      $konec = tn_sprava_relace($dir, $t, ${T + 28801}); $po = $soubory();
      $u = tn_sprava_relace_zaloz($dir, 'robert', ${T}); $necinna = tn_sprava_relace($dir, $u, ${T + 1801});
      ${out(`[$t, $f === [hash('sha256', $t) . '.relace'], str_contains($obsah, $t), $rel, $ok, $konec, $po, $necinna, tn_sprava_relace($dir, '../x', ${T}), tn_sprava_relace($dir, str_repeat('a', 64), ${T})]`)}`);
    expect(r[0]).toMatch(/^[0-9a-f]{64}$/);
    expect(r.slice(1, 3)).toEqual([true, false]);
    expect(r[3].kdo).toBe('robert');
    expect(r[3].csrf).toMatch(/^[0-9a-f]{64}$/);
    expect(r.slice(4)).toEqual([true, null, [], null, null, null]);
  });

  it('odhlášení, odhlášení ostatních, CSRF a cookie', () => {
    const r = auth(`$a = tn_sprava_relace_zaloz($dir, 'robert', ${T}); $b = tn_sprava_relace_zaloz($dir, 'robert', ${T}); $m = tn_sprava_relace_zaloz($dir, 'martin', ${T});
      tn_sprava_relace_zrus_ostatni($dir, 'robert', $a);
      $zije = array_map(fn ($t) => tn_sprava_relace($dir, $t, ${T + 1}) !== null, [$a, $b, $m]);
      tn_sprava_relace_zrus($dir, $a); $rel = ['kdo' => 'x', 'csrf' => 'abc'];
      ${out(`[$zije, tn_sprava_relace($dir, $a, ${T + 1}), [tn_sprava_csrf_ok($rel, 'abc'), tn_sprava_csrf_ok($rel, 'abd'), tn_sprava_csrf_ok($rel, ''), tn_sprava_csrf_ok($rel, null)], tn_sprava_cookie('T', '/w/sprava/'), tn_sprava_cookie('', '/w/sprava/')]`)}`);
    expect(r).toEqual([[true, false, true], null, [true, false, false, false], 'Set-Cookie: tn_sprava=T; Path=/w/sprava/; HttpOnly; Secure; SameSite=Strict', 'Set-Cookie: tn_sprava=; Path=/w/sprava/; HttpOnly; Secure; SameSite=Strict; Max-Age=0']);
  });

  it('změna hesla: pravidla, uložení jen jako hash, přednost jen u známých jmen, poškozený soubor se nepoužije', () => {
    const r = auth(`$p = fn ($s, $n, $z) => tn_sprava_heslo_problem($s, $n, $z);
      $pravidla = [$p('a', 'nove-heslo-12', 'nove-heslo-12'), $p('a', 'nove-heslo-12', 'jine'), $p('a', 'kratke', 'kratke'), $p('a', str_repeat('x', 73), str_repeat('x', 73)), $p('stejne-heslo-1', 'stejne-heslo-1', 'stejne-heslo-1')];
      file_put_contents($dir . '/hesla.json', '{nic'); $poskozeny = tn_sprava_hesla($hesla, $dir) === $hesla;
      file_put_contents($dir . '/hesla.json', json_encode(['eva' => $h('heslo-evy-12345'), 'martin' => 'text']));
      tn_sprava_heslo_uloz($dir, 'robert', 'nove-heslo-roberta'); $text = file_get_contents($dir . '/hesla.json'); $n = tn_sprava_hesla($hesla, $dir);
      ${out(`[$pravidla, $poskozeny, str_contains($text, 'nove-heslo-roberta'), array_keys($n), tn_sprava_over($n, 'robert', 'nove-heslo-roberta'), tn_sprava_over($n, 'robert', 'heslo-robert-1'), tn_sprava_over($n, 'martin', 'heslo-martin-1'), glob($dir . '/*.tmp')]`)}`);
    expect(r[0]).toEqual(['', 'Nová hesla se neshodují.', 'Nové heslo musí mít 12 až 72 znaků.', 'Nové heslo musí mít 12 až 72 znaků.', 'Nové heslo musí být jiné než současné.']);
    expect(r.slice(1)).toEqual([true, false, ['robert', 'martin'], 'robert', null, 'martin', []]);
  });
});
