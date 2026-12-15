// T04-04: public/foto.php – odeslání fotky s hlavičkami; chování přes server ověřuje integrace-davka4.test.mjs.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { lintPhp, phpAvailable, publicFile } from '../helpers/php.mjs';

describe('foto.php', () => {
  it('ověří číslo, chybějící fotka = 404 bez mezipaměti, ostatní 30 dní s ETag; chyby PHP se nevypisují', () => {
    const src = readSource('public/foto.php');
    expect(src).toContain("require_once __DIR__ . '/lib/foto.php';");
    expect(src).toContain("ini_set('display_errors', '0');");
    expect(src).toContain("preg_match('/^[1-9]\\d{0,8}$/', $id) === 1");
    expect(src).toContain('http_response_code(404);');
    expect(src).toContain("header('Cache-Control: no-store');");
    expect(src).toContain("header('Cache-Control: public, max-age=2592000, immutable');");
    expect(src).toContain('http_response_code(304);');
    expect(src).toContain("header('X-Content-Type-Options: nosniff');");
    expect(src).toContain("readfile($foto['cesta']);");
    if (phpAvailable) expect(lintPhp(publicFile('foto.php'))).toBeNull();
  });
});
