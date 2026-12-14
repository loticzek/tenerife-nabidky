// T01-10: public/lib/sablona.php (doplnění míst %%TN_…%% do šablony z buildu Astro).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('sablona.php')}'; ${out(expr)}`);
function sablona(obsah) {
  const soubor = join(tempDir(), 'index.html').replaceAll('\\', '/');
  writeFileSync(soubor, obsah);
  return soubor;
}

describe('sablona.php – zdroj', () => {
  it('existuje a definuje tn_sablona', () => {
    expect(readSource('public/lib/sablona.php')).toMatch(/function tn_sablona\(string \$soubor, array \$text, array \$html\): string/);
  });
});

describe.skipIf(!phpAvailable)('sablona.php – chování', () => {
  it('text escapuje, HTML vloží, nevyplněná místa odstraní', () => {
    const soubor = sablona('<title>%%TN_TITULEK%% | Web</title><meta content="%%TN_POPIS%%"><main>%%TN_DETAIL%%</main><p>%%TN_NIC%%</p>');
    const vysledek = call(`tn_sablona('${soubor}', ${php({ TITULEK: 'Byt <b> & "výhled"', POPIS: '' })}, ${php({ DETAIL: '<h1>Byt</h1>' })})`);
    expect(vysledek).toBe('<title>Byt &lt;b&gt; &amp; &quot;výhled&quot; | Web</title><meta content=""><main><h1>Byt</h1></main><p></p>');
  });

  it('vložený obsah se znovu neprochází a stejné místo se doplní všude', () => {
    const soubor = sablona('<title>%%TN_TITULEK%%</title><h1>%%TN_TITULEK%%</h1><div>%%TN_VYPIS%%</div>');
    const vysledek = call(`tn_sablona('${soubor}', ['TITULEK' => '%%TN_VYPIS%%'], ['VYPIS' => '<p>%%TN_TITULEK%%</p>'])`);
    expect(vysledek).toBe('<title>%%TN_VYPIS%%</title><h1>%%TN_VYPIS%%</h1><div><p>%%TN_TITULEK%%</p></div>');
  });

  it('chybějící šablona = výjimka', () => {
    const vysledek = call(`(function () { try { tn_sablona('${tempDir()}/neni/index.html', [], []); return 'bez chyby'; } catch (RuntimeException $e) { return $e->getMessage(); } })()`);
    expect(vysledek).toBe('Chybí šablona neni');
  });
});
