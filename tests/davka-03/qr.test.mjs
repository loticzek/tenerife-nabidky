// T03-05: public/lib/qr.php – QR kód s telefonem pro e-mail Robertovi (převzato z RSH, funkce s předponou tn_).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('qr.php')}'; ${out(expr)}`);

describe('qr.php – zdroj', () => {
  it('funkce tn_qr_, nic z RSH', () => {
    const src = readSource('public/lib/qr.php');
    for (const fn of ['tn_qr_matrix', 'tn_qr_reed_solomon', 'tn_qr_gf_multiply', 'tn_qr_format', 'tn_qr_mask_bit', 'tn_qr_penalty', 'tn_qr_png', 'tn_qr_zlib']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toContain('const TN_QR_VERSIONS = [');
    expect(src).not.toMatch(/rsh_|RSH_/);
    if (phpAvailable) expect(lintPhp(libFile('qr.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('qr.php – chování', () => {
  it('matice pro tel:+420777123456 je čtvercová verze 2 (25 × 25) s vyhledávacími vzory v rozích', () => {
    const m = call(`tn_qr_matrix('tel:+420777123456')`);
    expect(m).toHaveLength(25);
    for (const radek of m) expect(radek).toHaveLength(25);
    const vzor = [[true, true, true, true, true, true, true], [true, false, false, false, false, false, true]];
    expect(m[0].slice(0, 7)).toEqual(vzor[0]);
    expect(m[1].slice(0, 7)).toEqual(vzor[1]);
    expect(m[0].slice(18, 25)).toEqual(vzor[0]);
    expect(m[24].slice(0, 7)).toEqual(vzor[0]);
  });

  it('PNG s hlavičkou a rozměrem (25 + 2 × 4) × 8 = 264 px', () => {
    const info = call(`(function () { $png = tn_qr_png(tn_qr_matrix('tel:+420777123456')); $d = unpack('Nw/Nh', substr($png, 16, 8)); return [bin2hex(substr($png, 0, 8)), $d['w'], $d['h']]; })()`);
    expect(info).toEqual(['89504e470d0a1a0a', 264, 264]);
  });
});
