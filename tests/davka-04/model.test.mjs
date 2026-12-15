// T04-02: public/lib/nabidky-model.php – fotky přes foto.php na našem serveru a texty bez zmínky o partnerovi.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('nabidky-model.php')}'; ${out(expr)}`);
const M = 'https://media.canarexreal.com/properties/260244/';

describe('nabidky-model.php – dávka 4, zdroj', () => {
  it('načte bez-partnera.php a adresu fotky skládá na foto.php', () => {
    const src = readSource('public/lib/nabidky-model.php');
    expect(src).toContain("require_once __DIR__ . '/bez-partnera.php';");
    expect(src).toContain('function tn_foto(mixed $url, int $index): string');
    if (phpAvailable) expect(lintPhp(libFile('nabidky-model.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('nabidky-model.php – dávka 4, chování', () => {
  it('fotka: jen z úložiště API a jen obrázek s bezpečným jménem', () => {
    const vstup = [`${M}aa-1_b.jpg`, `${M}b.JPEG`, `${M}c.png`, `${M}d.webp`, `${M}e.svg`, `${M}..jpg`, `${M}f.jpg?x=1`, `${M}`, 'https://media.canarexreal.com.evil.cz/a.jpg', null, 5];
    expect(call(`array_map(fn ($u) => tn_foto($u, 260244), ${php(vstup)})`)).toEqual(['foto.php?id=260244&f=aa-1_b.jpg', 'foto.php?id=260244&f=b.JPEG', 'foto.php?id=260244&f=c.png', 'foto.php?id=260244&f=d.webp', '', '', '', '', '', '', '']);
  });

  it('titulek, vybavení a popis bez partnera', () => {
    const d = call(`tn_detail(${php({
      index: 7,
      inzeraty_preklady: [{ titulek: 'Vila | CanarexReal', popis: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Vila u moře. Nabízí CanarexReal.' }] }] } }],
      inzeraty_piktogramy: [{ name: 'CanarexReal' }, { name: 'terasa' }],
      obrazky: [{ poradi: 0, url: `${M}a.jpg` }]
    })})`);
    expect(d.titulek).toBe('Vila');
    expect(d.vybaveni).toEqual(['terasa']);
    expect(d.fotky).toEqual(['foto.php?id=7&f=a.jpg']);
    expect(JSON.stringify(d)).not.toMatch(/canarex/i);
  });

  it('žádná nabídka z uložených odpovědí API nezmiňuje partnera', () => {
    const seznam = JSON.parse(readFileSync('tests/fixtures/canarex/listings-1.json', 'utf8')).thumbnails;
    const polozky = call(`array_map('tn_polozka', json_decode(file_get_contents('tests/fixtures/canarex/listings-1.json'), true)['thumbnails'])`);
    expect(polozky).toHaveLength(seznam.length);
    expect(JSON.stringify(polozky)).not.toMatch(/canarex/i);
    expect(polozky.every((n) => n.foto.startsWith(`foto.php?id=${n.id}&f=`))).toBe(true);
  });
});
