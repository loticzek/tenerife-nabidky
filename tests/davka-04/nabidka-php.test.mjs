// T04-08: public/nabidka.php – vlastní detail REMAX West a celá adresa fotky pro náhled při sdílení.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { lintPhp, phpAvailable, publicFile } from '../helpers/php.mjs';

describe('nabidka.php – dávka 4', () => {
  it('obsah podle varianty, nenalezená nabídka v obalu REMAX, OBRAZEK jako celá adresa', () => {
    const src = readSource('public/nabidka.php');
    expect(src).toContain("require_once __DIR__ . '/lib/render-remax-detail.php';");
    expect(src).toContain("$remax = $varianta === 'remax';");
    expect(src).toContain('$remax ? tn_remax_detail_html($detail, time(), $vysledek) : tn_detail_html($detail, time(), $vysledek)');
    expect(src).toContain('<div class="rw-obal rd-nenalezeno">');
    expect(src).toContain("'OBRAZEK' => $obrazek]");
    expect(src).toContain("preg_match('/^[A-Za-z0-9.-]+(?::\\d{1,5})?$/', $host) === 1");
    expect(src).not.toContain("'OBRAZEK' => $detail['foto']");
    if (phpAvailable) expect(lintPhp(publicFile('nabidka.php'))).toBeNull();
  });
});
