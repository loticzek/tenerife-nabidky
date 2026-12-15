// T04-24: verify-staging-build.mjs hlídá soubory dávky 4 a že se na žádné stránce nezmiňuje CanarexReal.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('verify-staging-build.mjs – dávka 4', () => {
  it('foto.php, detail REMAX, správa; stránky bez partnera a bez nevyplněných míst', () => {
    const src = readSource('scripts/verify-staging-build.mjs');
    for (const t of ["'dist/foto.php'", "'dist/lib/foto.php'", "'dist/lib/bez-partnera.php'", "'dist/lib/render-remax-detail.php'", "'dist/lib/sprava.php'", "'dist/sprava/index.php'", "readFile('dist/404.html', 'utf8')", '/canarex/i.test(html)', "html.includes('%%TN_')"]) {
      expect(src).toContain(t);
    }
    expect(src).toContain("'dist/index.html'");
  });
});
