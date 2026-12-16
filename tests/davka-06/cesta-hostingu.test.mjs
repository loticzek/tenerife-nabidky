// T06-01 až T06-04: FORPSI vrací v SCRIPT_NAME složku navíc (/staging/tenerife-nabidky/…), kterou v adrese nikdo nevidí.
// Cookie správy proto nesmí mít Path a adresa náhledové fotky i odkazu v e-mailu se bere z REQUEST_URI.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, publicFile, runPhp, tempDir } from '../helpers/php.mjs';

describe('sprava-prihlaseni.php – cookie', () => {
  it('bez Path, jinak beze změny', () => {
    const src = readSource('public/lib/sprava-prihlaseni.php');
    expect(src).toContain('function tn_sprava_cookie(string $token): string');
    expect(src).not.toContain("'; Path='");
    if (!phpAvailable) return;
    expect(lintPhp(libFile('sprava-prihlaseni.php'))).toBeNull();
    expect(runPhp(`require '${libFile('sprava-prihlaseni.php')}'; ${out("[tn_sprava_cookie('T'), tn_sprava_cookie('')]")}`)).toEqual(['Set-Cookie: tn_sprava=T; HttpOnly; Secure; SameSite=Strict', 'Set-Cookie: tn_sprava=; HttpOnly; Secure; SameSite=Strict; Max-Age=0']);
  });
});

describe('sprava.php – cookie', () => {
  it('cestu ze SCRIPT_NAME už nepoužívá', () => {
    const src = readSource('public/lib/sprava.php');
    expect(src).not.toMatch(/SCRIPT_NAME|\$cesta/);
    if (!phpAvailable) return;
    expect(lintPhp(libFile('sprava.php'))).toBeNull();
    const r = runPhp(`require '${libFile('sprava.php')}'; $c = ['dir' => '${tempDir()}/p', 'users' => ['robert' => password_hash('heslo-robert-1', PASSWORD_BCRYPT, ['cost' => 4])]];
      $s = ['HTTP_HOST' => 'staging.martinkosar.cz', 'HTTP_ORIGIN' => 'https://staging.martinkosar.cz', 'REQUEST_METHOD' => 'POST', 'SCRIPT_NAME' => '/staging/tenerife-nabidky/sprava/index.php'];
      ${out("tn_sprava_zpracuj($s, ['a' => 'prihlasit'], ['jmeno' => 'robert', 'heslo' => 'heslo-robert-1'], [], $c, 1800000000)[1][1]")}`);
    expect(r).toMatch(/^Set-Cookie: tn_sprava=[0-9a-f]{64}; HttpOnly; Secure; SameSite=Strict$/);
  });
});

describe('nabidka.php – adresa náhledové fotky', () => {
  it('cesta z REQUEST_URI, SCRIPT_NAME jen jako záloha', () => {
    const src = readSource('public/nabidka.php');
    expect(src).toContain("parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH)");
    expect(src).toContain("preg_match('#^(?:/[A-Za-z0-9_.-]+)*/nabidka\\.php$#', $cesta) !== 1");
    expect(src).toContain("dirname($cesta)");
    if (phpAvailable) expect(lintPhp(publicFile('nabidka.php'))).toBeNull();
  });
});

describe('poptavka.php – odkaz na nabídku v e-mailu', () => {
  it('cesta z REQUEST_URI, SCRIPT_NAME jen jako záloha', () => {
    const src = readSource('public/poptavka.php');
    expect(src).toContain("parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH)");
    expect(src).toContain("preg_match('#^(?:/[A-Za-z0-9_.-]+)*/poptavka\\.php$#', $cesta) !== 1");
    expect(src).toContain("dirname($cesta)");
    if (phpAvailable) expect(lintPhp(publicFile('poptavka.php'))).toBeNull();
  });
});
