// T05-05 a T05-06, upraveno v dávce 7: fotka a telefon Roberta v detailu REMAX West.
import { statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, runPhp } from '../helpers/php.mjs';

describe('render-remax-detail.php – makléř', () => {
  it('fotka, jméno, telefon a e-mail v tomto pořadí', () => {
    const src = readSource('public/lib/render-remax-makler.php');
    expect(src).toContain("const TN_MAKLER_TELEFON = '+420 777 990 303';");
    if (!phpAvailable) return;
    expect(lintPhp(libFile('render-remax-detail.php'))).toBeNull();
    const d = `['id' => 1, 'titulek' => 'Byt', 'cena' => 1, 'loznice' => 1, 'koupelny' => 1, 'plocha' => 1, 'typ' => '', 'stav' => 'na-prodej', 'lokalita' => 'Adeje', 'obec' => '', 'lat' => null, 'lng' => null, 'fotky' => [], 'popis' => null, 'vybaveni' => []]`;
    const h = runPhp(`require '${libFile('render-remax-detail.php')}'; ${out(`tn_remax_detail_html(${d}, 1)`)}`);
    const casti = ['<div class="rd-makler-foto" role="img" aria-label="Robert Benoni"></div>', '<p class="rd-makler-jmeno">Robert Benoni</p>', '<a href="tel:+420777990303">+420 777 990 303</a>', '>robert.benoni@re-max.cz</a>'];
    const pozice = casti.map((c) => h.indexOf(c));
    expect(pozice.every((i) => i > 0)).toBe(true);
    expect(pozice).toEqual([...pozice].sort((a, b) => a - b));
  });
});

describe('remax-detail.css – makléř', () => {
  it('kulatá fotka 150 px z data/brand', () => {
    const css = readSource('src/styles/remax-detail.css');
    expect(css).toMatch(/\.rd-makler-foto \{[^}]*width: 150px;[^}]*border-radius: 50%;[^}]*url\('\.\.\/\.\.\/data\/brand\/robert-benoni-makler\.webp'\)/);
    expect(statSync('data/brand/robert-benoni-makler.webp').size).toBeGreaterThan(2048);
  });
});
