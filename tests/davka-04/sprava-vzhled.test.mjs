// T04-21: public/lib/sprava-vzhled.php – HTML a CSV správy poptávek; všechno z formuláře escapované.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('sprava-vzhled.php')}'; ${out(expr)}`);
const p = { id: 3, created_at: 1_800_000_000, nabidka: 260244, nabidka_titulek: 'Byt & terasa', jmeno: '<script>x</script>', email: 'a"b@example.cz', telefon: '+420 777 123 456', zprava: 'Ahoj\n<b>', status: 'NEW' };

describe('sprava-vzhled.php – zdroj', () => {
  it('názvy všech stavů úložiště, žádný skript', () => {
    const src = readSource('public/lib/sprava-vzhled.php');
    for (const s of ['NEW', 'CONTACTED', 'VIEWING', 'SOLD', 'NO_INTEREST', 'NO_RESPONSE']) expect(src).toContain(`'${s}' => '`);
    expect(src).not.toContain('<script');
    if (phpAvailable) expect(lintPhp(libFile('sprava-vzhled.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('sprava-vzhled.php – chování', () => {
  it('seznam: odkaz na detail, nabídka, stav; export s CSRF; prázdný seznam', () => {
    const h = call(`tn_sprava_html_seznam(${php([p])}, 'robert', 'TOKEN')`);
    expect(h).toContain('<a href="?a=detail&amp;id=3">&lt;script&gt;x&lt;/script&gt;</a>');
    expect(h).toContain('260244 – Byt &amp; terasa');
    expect(h).toContain('<td>Nová</td>');
    expect(h).toContain('<form method="post" action="?a=export"><input type="hidden" name="csrf" value="TOKEN">');
    expect(h).toContain('name="robots" content="noindex,nofollow"');
    expect(h).not.toContain('<script>');
    const prazdny = call(`tn_sprava_html_seznam([], 'robert', 'T')`);
    expect(prazdny).toContain('Zatím žádné poptávky.');
    expect(prazdny).not.toContain('?a=export');
  });

  it('detail: kontakty, odkaz na nabídku, zpráva, vybraný stav, historie, výmaz', () => {
    const h = call(`tn_sprava_html_detail(${php({ ...p, status: 'VIEWING' })}, ${php([{ status: 'VIEWING', changed_at: 1_800_000_100, kdo: 'martin' }])}, 'robert', 'TOKEN', 'Stav uložen.')`);
    expect(h).toContain('<a href="tel:+420777123456">+420 777 123 456</a>');
    expect(h).toContain('href="mailto:a&quot;b@example.cz"');
    expect(h).toContain('<a href="../nabidka.php?id=260244">');
    expect(h).toContain('Ahoj\n&lt;b&gt;');
    expect(h).toContain('<option value="VIEWING" selected>Prohlídka domluvena</option>');
    expect(h).toContain('<td>martin</td>');
    expect(h).toContain('href="?a=smazat&amp;id=3"');
    expect(h).toContain('<p class="zprava" role="status">Stav uložen.</p>');
    expect(call(`tn_sprava_html_detail(${php({ ...p, telefon: '', zprava: '' })}, [], 'r', 'T')`)).toContain('neuvedl');
  });

  it('přihlášení, heslo a potvrzení výmazu', () => {
    const l = call(`tn_sprava_html_prihlaseni('<i>')`);
    expect(l).toContain('<title>Přihlášení | Správa poptávek</title>');
    expect(l).toContain('&lt;i&gt;');
    expect(l).not.toContain('Odhlásit');
    expect(call(`tn_sprava_html_heslo('robert', 'T')`)).toContain('name="nove2" type="password"');
    expect(call(`tn_sprava_html_smazat(3, 'robert', 'T')`)).toContain('Nejde to vrátit.');
  });

  it('CSV: BOM, středníky, uvozovky, vzorce s apostrofem, telefon beze změny', () => {
    const csv = call(`tn_sprava_csv(${php([{ ...p, jmeno: '=1+1', zprava: 'a"b' }])})`);
    expect(csv.startsWith('\ufeff"id";"prisla";"jmeno"')).toBe(true);
    expect(csv).toContain(`"'=1+1"`);
    expect(csv).toContain('"+420 777 123 456"');
    expect(csv).toContain('"a""b"');
    expect(csv).toContain('"Nová"\r\n');
  });
});
