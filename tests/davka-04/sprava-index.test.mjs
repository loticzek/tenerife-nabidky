// T04-23: public/sprava/index.php – bezpečnostní hlavičky a nastavení jen ze serveru. Chování: integrace-davka4.test.mjs.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { lintPhp, phpAvailable, publicFile } from '../helpers/php.mjs';

describe('sprava/index.php', () => {
  it('bez výpisu chyb, hlavičky, obě konfigurace, úložiště jako formulář', () => {
    const src = readSource('public/sprava/index.php');
    expect(src.indexOf("ini_set('display_errors', '0');")).toBeLessThan(src.indexOf('require_once'));
    for (const t of ["header('Cache-Control: no-store');", "header('X-Robots-Tag: noindex, nofollow');", "header('X-Frame-Options: DENY');", "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'", "'/lib/poptavka-config.php'", "'/lib/sprava-config.php'", "tn_data_dir() . '/poptavky'", 'tn_sprava_zpracuj($_SERVER, $_GET, $_POST, $_COOKIE, $config, time())']) {
      expect(src).toContain(t);
    }
    expect(src.match(/\becho\b/g)).toHaveLength(1);
    if (phpAvailable) expect(lintPhp(publicFile('sprava/index.php'))).toBeNull();
  });
  it('hashe hesel se nedostanou do gitu', () => {
    expect(readSource('.gitignore')).toContain('public/lib/sprava-config.php');
  });
});
