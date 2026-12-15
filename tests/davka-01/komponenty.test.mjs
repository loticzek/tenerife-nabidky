// T01-16 až T01-18: SiteHeader a SiteFooter (převzato z RSH a upraveno), BaseLayout.
// Dávka 2 (2026-12-14): hlavička a patička vystupují za Roberta osobně; logo a údaje REMAX West hlídá tests/davka-02.
import { describe, expect, it } from 'vitest';
import { plainText, readSource } from '../helpers/source.mjs';

describe('SiteHeader.astro', () => {
  it('pracovní název a navigace Nabídky a Kontakt', () => {
    const src = readSource('src/components/SiteHeader.astro');
    expect(src).toMatch(/<a class="brand" href=\{home\}>/);
    expect(src).toContain('Nemovitosti na Tenerife');
    expect(src).toMatch(/<nav class="site-nav" aria-label="Hlavní navigace">/);
    expect(src).toMatch(/<li><a href=\{home\}>Nabídky<\/a><\/li>/);
    expect(src).toContain('<li><a href="#kontakt">Kontakt</a></li>');
    expect(src.replace(/^---[\s\S]*?---/, '')).not.toMatch(/superhrdin|#test|Projekt/i);
  });
});

describe('SiteFooter.astro', () => {
  it('kotva #kontakt, e-mail a věta o CanarexReal', () => {
    const src = readSource('src/components/SiteFooter.astro');
    expect(src).toContain('<footer class="site-footer" id="kontakt">');
    const text = plainText(src.replace(/<style>[\s\S]*<\/style>/, '').replace(/^---[\s\S]*?---/, ''));
    for (const t of ['west@re-max.cz', 'Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.']) {
      expect(text).toContain(t);
    }
    expect(src).toContain('<a href="mailto:west@re-max.cz">west@re-max.cz</a>');
    // Dávka 3: odkaz na ochranu osobních údajů (poptávkový formulář); lišta cookies dál ne.
    expect(src).not.toMatch(/data-consent-open/);
  });
});

describe('BaseLayout.astro', () => {
  it('kostra stránky: robots podle stagingu, titulek, popis, og, styly, hlavička, obsah, patička', () => {
    const src = readSource('src/layouts/BaseLayout.astro');
    for (const imp of ["import SiteHeader from '../components/SiteHeader.astro';", "import SiteFooter from '../components/SiteFooter.astro';", "import '../styles/brand.css';", "import '../styles/zaklad.css';", "import '../styles/nabidky.css';"]) {
      expect(src).toContain(imp);
    }
    expect(src).toContain("const isStaging = import.meta.env.TN_ENV === 'staging';");
    expect(src).toContain("const robots = isStaging ? 'noindex,nofollow' : noindex ? 'noindex,follow' : 'index,follow';");
    expect(src).toContain('<html lang="cs">');
    expect(src).toContain('<title>{title}</title>');
    expect(src).toContain('{description && <meta name="description" content={description} />}');
    expect(src).toContain('{image && <meta property="og:image" content={image} />}');
    expect(src).toContain('<a class="skip-link" href="#obsah">Přeskočit na obsah</a>');
    expect(src).toMatch(/<SiteHeader \/>\s*<main id="obsah">\s*<slot \/>\s*<\/main>\s*<SiteFooter \/>/);
  });
});
