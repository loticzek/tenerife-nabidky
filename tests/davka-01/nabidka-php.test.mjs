// T01-12: public/nabidka.php (detail). Chování ověřuje integrace.test.mjs nad buildem.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { lintPhp, phpAvailable, publicFile } from '../helpers/php.mjs';

describe('nabidka.php', () => {
  it('ověří číslo, neznámou nabídku vrátí jako 404 a vyplní titulek, popis a obrázek', () => {
    const src = readSource('public/nabidka.php');
    for (const f of ['canarex-data.php', 'nabidky-model.php', 'render-detail.php', 'sablona.php']) {
      expect(src).toContain(`require_once __DIR__ . '/lib/${f}';`);
    }
    expect(src).toContain("preg_match('/^[1-9]\\d{0,8}$/', $id)");
    expect(src).toContain('tn_nabidka_surova((int) $id)');
    expect(src).toContain('http_response_code(404);');
    expect(src).toContain("'/sablony/detail/index.html'");
    expect(src).toMatch(/'TITULEK' => \$titulek, 'POPIS' => \$popis, 'OBRAZEK' => \$detail\['foto'\]/);
    // Dávka 3: detail dostává čas zobrazení formuláře a výsledek odeslání poptávky z adresy.
    expect(src).toContain("['DETAIL' => tn_detail_html($detail, time(), tn_poptavka_vysledek($_GET['poptavka'] ?? null))");
    if (phpAvailable) expect(lintPhp(publicFile('nabidka.php'))).toBeNull();
  });
});
