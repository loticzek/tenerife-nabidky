// T02-21: verify-staging-build.mjs hlídá i šablony varianty REMAX West a místo pro lištu „Varianta vzhledu“.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('verify-staging-build.mjs varianty', () => {
  it('čte šablony vypis-remax a detail-remax, hlídá %%TN_PREPINAC%% a nové PHP soubory', () => {
    const src = readSource('scripts/verify-staging-build.mjs');
    for (const t of ["'dist/sablony/vypis-remax/index.html'", "'dist/sablony/detail-remax/index.html'", "'%%TN_PREPINAC%%'", "'dist/lib/varianta.php'", "'dist/lib/render-remax-vypis.php'"]) {
      expect(src).toContain(t);
    }
    expect(src).toContain("['vypis-remax', vypisRemax, '%%TN_VYPIS%%'], ['detail-remax', detailRemax, '%%TN_DETAIL%%']");
  });
});
