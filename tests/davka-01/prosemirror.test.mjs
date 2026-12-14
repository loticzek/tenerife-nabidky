// T01-06: public/lib/prosemirror.php (popis z editoru Canarex na bezpečné HTML).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const html = (doc) => runPhp(`require '${libFile('prosemirror.php')}'; ${out(`tn_popis_html(${php(doc)})`)}`);
const t = (text, marks) => (marks ? { type: 'text', text, marks: marks.map((m) => (typeof m === 'string' ? { type: m } : m)) } : { type: 'text', text });
const p = (...content) => ({ type: 'paragraph', content, attrs: { textAlign: null } });
const doc = (...content) => ({ type: 'doc', content });

describe('prosemirror.php – zdroj', () => {
  it('existuje a definuje převod', () => {
    const src = readSource('public/lib/prosemirror.php');
    expect(src).toMatch(/function tn_popis_html\(/);
    expect(src).toMatch(/TN_PM_MAX_HLOUBKA/);
  });
});

describe.skipIf(!phpAvailable)('prosemirror.php – chování', () => {
  it('odstavce, tučné a kurzíva', () => {
    expect(html(doc(p(t('Byt v komplexu '), t('Club La Mar', ['bold']), t('.')), p(t('Klid', ['italic', 'bold']))))).toBe(
      '<p>Byt v komplexu <strong>Club La Mar</strong>.</p><p><strong><em>Klid</em></strong></p>'
    );
  });

  it('seznamy, nadpisy, zalomení a čára', () => {
    const vstup = doc(
      { type: 'heading', attrs: { level: 2 }, content: [t('Výhody')] },
      { type: 'bulletList', content: [{ type: 'listItem', content: [p(t('Bazén'))] }, { type: 'listItem', content: [p(t('Terasa'))] }] },
      { type: 'orderedList', content: [{ type: 'listItem', content: [p(t('Jedna'))] }] },
      { type: 'heading', attrs: { level: 4 }, content: [t('Okolí')] },
      p(t('Řádek'), { type: 'hardBreak' }, t('další')),
      { type: 'horizontalRule' }
    );
    expect(html(vstup)).toBe(
      '<h3>Výhody</h3><ul><li><p>Bazén</p></li><li><p>Terasa</p></li></ul><ol><li><p>Jedna</p></li></ol><h4>Okolí</h4><p>Řádek<br>další</p><hr>'
    );
  });

  it('escapuje text, odkazy jen jako text, neznámé uzly jen obsah, prázdné odstavce vynechá', () => {
    const vstup = doc(
      p(t('<script>alert("x")</script> & "uvozovky"')),
      p(t('web', [{ type: 'link', attrs: { href: 'javascript:alert(1)' } }])),
      { type: 'tajny', attrs: { onclick: 'x' }, content: [p(t('obsah'))] },
      { type: 'image', attrs: { src: 'https://evil.example/x.png' } },
      p(),
      p({ type: 'hardBreak' })
    );
    const vysledek = html(vstup);
    expect(vysledek).toBe('<p>&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &quot;uvozovky&quot;</p><p>web</p><p>obsah</p>');
    expect(vysledek).not.toMatch(/javascript|evil|onclick/);
  });

  it('nečitelný vstup a příliš hluboké vnoření', () => {
    expect(html(null)).toBe('');
    expect(html({ type: 'paragraph', content: [t('x')] })).toBe('');
    let hluboky = p(t('dno'));
    for (let i = 0; i < 40; i += 1) hluboky = { type: 'blockquote', content: [hluboky] };
    expect(html(doc(hluboky))).not.toContain('dno');
  });

  it('skutečný popis z API Canarex', () => {
    const popis = JSON.parse(readFileSync('tests/fixtures/canarex/listing-260244.json', 'utf8')).listing.inzeraty_preklady[0].popis;
    const vysledek = html(popis);
    expect(vysledek.startsWith('<p>Hledáte ideální místo')).toBe(true);
    expect(vysledek).toContain('<strong>Club La Mar</strong>');
    expect(vysledek.match(/<p>/g).length).toBeGreaterThanOrEqual(4);
  });
});
