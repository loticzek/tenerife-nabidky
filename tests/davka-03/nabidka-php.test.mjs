// T03-12: public/nabidka.php – detail předá formuláři čas zobrazení a výsledek odeslání poptávky z adresy.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { lintPhp, phpAvailable, publicFile } from '../helpers/php.mjs';

describe('nabidka.php – dávka 3', () => {
  it('načte render-poptavka.php a předá time() a tn_poptavka_vysledek($_GET[poptavka])', () => {
    const src = readSource('public/nabidka.php');
    expect(src).toContain("require_once __DIR__ . '/lib/render-poptavka.php';");
    expect(src).toContain("tn_detail_html($detail, time(), tn_poptavka_vysledek($_GET['poptavka'] ?? null))");
    expect(src).toContain("['DETAIL' => tn_nenalezeno_html(), 'PREPINAC' => $prepinac]");
    if (phpAvailable) expect(lintPhp(publicFile('nabidka.php'))).toBeNull();
  });
});
