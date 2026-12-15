// T01-19 až T01-21: šablony výpisu a detailu (místa %%TN_…%% pro PHP) a stránka 404.
import { describe, expect, it } from 'vitest';
import { count, readSource } from '../helpers/source.mjs';

describe('sablony/vypis.astro', () => {
  it('úvod s nadpisem a místo %%TN_VYPIS%% pro výpis z PHP', () => {
    const src = readSource('src/pages/sablony/vypis.astro');
    expect(src).toContain("import BaseLayout from '../../layouts/BaseLayout.astro';");
    expect(src).toMatch(/title="Nemovitosti na Tenerife \| /);
    expect(src).toContain('<h1 id="uvod-nadpis">Nemovitosti na Tenerife</h1>');
    expect(src).toContain('<section class="uvod" aria-labelledby="uvod-nadpis">');
    expect(src).toContain('<div class="wrap vypis">%%TN_VYPIS%%</div>');
    expect(count(src, /<h1\b/)).toBe(1);
  });
});

describe('sablony/detail.astro', () => {
  it('místa pro titulek, popis, obrázek a detail; bez vlastního h1', () => {
    const src = readSource('src/pages/sablony/detail.astro');
    expect(src).toContain("import BaseLayout from '../../layouts/BaseLayout.astro';");
    expect(src).toContain('<BaseLayout title="%%TN_TITULEK%% | Nemovitosti na Tenerife" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%"');
    expect(src).toContain('<div class="wrap detail-obal">%%TN_DETAIL%%</div>');
    expect(count(src, /<h1\b/)).toBe(0);
  });
});

describe('404.astro', () => {
  it('na společné kostře, noindex, odkaz na nabídky', () => {
    const src = readSource('src/pages/404.astro');
    expect(src).toContain("import RemaxLayout from '../layouts/RemaxLayout.astro';");
    expect(src).toContain('<RemaxLayout title="Stránka nenalezena | Nemovitosti na Tenerife" drobecek="Stránka nenalezena" noindex prepinac={false}>');
    expect(src).toContain('<h1>Tuhle stránku jsme nenašli.</h1>');
    expect(src).toMatch(/<a class="tlacitko" href=\{home\}>Zobrazit nabídky<\/a>/);
  });
});
