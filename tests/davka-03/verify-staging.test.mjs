// T03-25: verify-staging-build.mjs hlídá i stránku o ochraně údajů a soubory formuláře a mapy.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('verify-staging-build.mjs – dávka 3', () => {
  it('ochrana osobních údajů s noindex a PHP soubory poptávky a mapy', () => {
    const src = readSource('scripts/verify-staging-build.mjs');
    expect(src).toContain("readFile('dist/ochrana-osobnich-udaju/index.html', 'utf8')");
    for (const t of ["'dist/poptavka.php'", "'dist/lib/poptavka.php'", "'dist/lib/render-poptavka.php'", "'dist/lib/render-mapa.php'", "'dist/lib/qr.php'"]) {
      expect(src).toContain(t);
    }
    expect(src).toContain("'dist/lib/varianta.php'");
  });
});
