// T01-22 až T01-24: favicon a skripty stagingového buildu (převzato z RSH a upraveno).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('favicon.svg', () => {
  it('ikona webu jako v RSH', () => {
    const svg = readSource('public/favicon.svg');
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 64 64">/);
    expect(svg).toContain('<rect width="64" height="64" rx="12" fill="#0043ff"/>');
  });
});

describe('build-staging.mjs', () => {
  it('build s TN_ENV=staging', () => {
    const src = readSource('scripts/build-staging.mjs');
    expect(src).toContain("import { build } from 'astro';");
    expect(src).toContain("process.env.TN_ENV = 'staging';");
    expect(src).toMatch(/await build\(\{\s*root: process\.cwd\(\)\s*\}\);/);
  });
});

describe('verify-staging-build.mjs', () => {
  it('hlídá noindex, místa pro PHP, základní cestu, robots.txt, PHP soubory a chybějící index.html', () => {
    const src = readSource('scripts/verify-staging-build.mjs');
    for (const t of ["'dist/sablony/vypis/index.html'", "'dist/sablony/detail/index.html'", "'dist/robots.txt'", 'name="robots" content="noindex,nofollow"', "'%%TN_VYPIS%%'", "'%%TN_DETAIL%%'", 'href="/tenerife-nabidky/"', "'User-agent: *\\nDisallow: /\\n'", "'dist/index.php'", "'dist/nabidka.php'", "'dist/lib/canarex-data.php'", "'dist/index.html'"]) {
      expect(src).toContain(t);
    }
  });
});
