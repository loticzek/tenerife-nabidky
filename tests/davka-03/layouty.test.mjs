// T03-19 a T03-20: BaseLayout.astro a RemaxLayout.astro načtou styly mapy a formuláře a skript mapy.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

for (const soubor of ['src/layouts/BaseLayout.astro', 'src/layouts/RemaxLayout.astro']) {
  describe(soubor, () => {
    it('styly mapa.css a poptavka.css, skript mapa.js před </body>', () => {
      const src = readSource(soubor);
      expect(src).toContain("import '../styles/mapa.css';");
      expect(src).toContain("import '../styles/poptavka.css';");
      expect(src).toMatch(/<script>\s*import '\.\.\/scripts\/mapa\.js';\s*<\/script>\s*<\/body>/);
      expect(src.indexOf("import '../styles/prepinac.css';")).toBeLessThan(src.indexOf("import '../styles/mapa.css';"));
    });
  });
}
