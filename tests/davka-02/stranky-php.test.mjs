// T02-06 (index.php) a T02-07 (nabidka.php): varianta vzhledu, šablona podle varianty a lišta s přepínačem.
// Chování ověřuje integrace-varianty.test.mjs nad buildem.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { lintPhp, phpAvailable, publicFile } from '../helpers/php.mjs';

describe('index.php varianty', () => {
  it('varianta z požadavku, šablona a výpis podle varianty, přepínač se zachovanými filtry', () => {
    const src = readSource('public/index.php');
    for (const f of ['render-vypis.php', 'render-remax-vypis.php', 'varianta.php', 'sablona.php']) {
      expect(src).toContain(`require_once __DIR__ . '/lib/${f}';`);
    }
    expect(src).toContain('$varianta = tn_varianta_z_pozadavku();');
    expect(src).toContain('$p = tn_parametry($_GET);');
    expect(src).toContain("$remax = $varianta === 'remax';");
    expect(src).toContain("echo tn_sablona(__DIR__ . ($remax ? '/sablony/vypis-remax/index.html' : '/sablony/vypis/index.html'), [], [");
    expect(src).toContain("'VYPIS' => $remax ? tn_remax_vypis_html($polozky, $p) : tn_vypis_html($polozky, $p),");
    expect(src).toContain("'PREPINAC' => tn_prepinac_html($varianta, './' . tn_dotaz($p)),");
    expect(src.indexOf('tn_varianta_z_pozadavku()')).toBeLessThan(src.indexOf('echo '));
    expect(src).toContain('http_response_code(503);');
    if (phpAvailable) expect(lintPhp(publicFile('index.php'))).toBeNull();
  });
});

describe('nabidka.php varianty', () => {
  it('šablona detailu podle varianty a přepínač s číslem nabídky (i u 404)', () => {
    const src = readSource('public/nabidka.php');
    expect(src).toContain("require_once __DIR__ . '/lib/varianta.php';");
    expect(src).toContain('$varianta = tn_varianta_z_pozadavku();');
    expect(src).toContain("$sablona = __DIR__ . ($varianta === 'remax' ? '/sablony/detail-remax/index.html' : '/sablony/detail/index.html');");
    expect(src).toContain("$prepinac = tn_prepinac_html($varianta, $detail === null ? './' : 'nabidka.php?id=' . $detail['id']);");
    expect(src).toContain("['DETAIL' => tn_nenalezeno_html(), 'PREPINAC' => $prepinac]");
    expect(src).toContain("['DETAIL' => tn_detail_html($detail, time(), tn_poptavka_vysledek($_GET['poptavka'] ?? null)), 'PREPINAC' => $prepinac]");
    expect(src.indexOf('tn_varianta_z_pozadavku()')).toBeLessThan(src.indexOf('echo '));
    if (phpAvailable) expect(lintPhp(publicFile('nabidka.php'))).toBeNull();
  });
});
