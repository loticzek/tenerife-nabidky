// T01-11: public/index.php (výpis). Chování ověřuje integrace.test.mjs nad buildem.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { lintPhp, phpAvailable, publicFile } from '../helpers/php.mjs';

describe('index.php', () => {
  it('načte knihovny, šablonu výpisu a při výpadku dat vrátí 503', () => {
    const src = readSource('public/index.php');
    for (const f of ['canarex-data.php', 'nabidky-model.php', 'nabidky-filtr.php', 'render-vypis.php', 'sablona.php']) {
      expect(src).toContain(`require_once __DIR__ . '/lib/${f}';`);
    }
    expect(src).toContain("tn_sablona(__DIR__ . '/sablony/vypis/index.html', [], ['VYPIS' => tn_vypis_html($polozky, tn_parametry($_GET))])");
    expect(src).toContain("array_map('tn_polozka', $surove)");
    expect(src).toContain('http_response_code(503);');
    expect(src).toContain("header('Content-Type: text/html; charset=utf-8');");
    if (phpAvailable) expect(lintPhp(publicFile('index.php'))).toBeNull();
  });
});
