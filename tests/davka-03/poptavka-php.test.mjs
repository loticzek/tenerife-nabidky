// T03-08: public/poptavka.php – příjem formuláře: přes vestavěný server PHP nad public/ s uloženými odpověďmi API.
// Po odeslání přesměruje (303) zpět na detail s výsledkem; nastavení z TN_POPTAVKA_CONFIG (na serveru lib/poptavka-config.php).
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { fixtureDir, lintPhp, phpAvailable, publicFile, runPhp, out, tempDir } from '../helpers/php.mjs';

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
let proc;
let base;
const data = tempDir();
const configSoubor = `${tempDir()}/poptavka-config.php`;

async function spustServer() {
  for (let pokus = 0; pokus < 5; pokus += 1) {
    const port = 5400 + Math.floor(Math.random() * 500);
    proc = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', resolve('public')], {
      env: { ...process.env, TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: data, TN_POPTAVKA_CONFIG: configSoubor },
      stdio: 'ignore'
    });
    const adresa = `http://127.0.0.1:${port}`;
    for (let i = 0; i < 40; i += 1) {
      await sleep(150);
      if (proc.exitCode !== null) break;
      try {
        await fetch(`${adresa}/poptavka.php`);
        return adresa;
      } catch {
        // server ještě neběží
      }
    }
    proc.kill();
  }
  throw new Error('Vestavěný server PHP se nespustil.');
}

const odesli = (pole, hlavicky = {}) =>
  fetch(`${base}/poptavka.php`, {
    method: 'POST',
    redirect: 'manual',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Origin: base, ...hlavicky },
    body: new URLSearchParams(pole).toString()
  });

const formular = () => ({ nabidka: '260244', t: String(Math.floor(Date.now() / 1000) - 30), web: '', jmeno: 'Jana Testovací', email: 'jana@example.cz', telefon: '', zprava: 'Dobrý den' });

describe('poptavka.php – zdroj', () => {
  it('načte data a zpracování, chyby nevypisuje, nastavení jen ze serveru', () => {
    const src = readSource('public/poptavka.php');
    for (const f of ['canarex-data.php', 'nabidky-model.php', 'poptavka.php']) {
      expect(src).toContain(`require_once __DIR__ . '/lib/${f}';`);
    }
    expect(src).toContain("ini_set('display_errors', '0');");
    expect(src).toContain("__DIR__ . '/lib/poptavka-config.php'");
    expect(src).toContain("$config['dir'] = tn_data_dir() . '/poptavky';");
    expect(src).toContain('tn_poptavka_zpracuj($_SERVER, $_POST, $config, time(), $titulek, $zaklad)');
    expect(src).toContain("header('Location: ' . $cil, true, 303);");
    if (phpAvailable) expect(lintPhp(publicFile('poptavka.php'))).toBeNull();
  });

  it('nastavení upozornění není v gitu', () => {
    expect(readSource('.gitignore')).toContain('public/lib/poptavka-config.php');
  });
});

describe.skipIf(!phpAvailable)('poptavka.php – přes server', () => {
  beforeAll(async () => {
    base = await spustServer();
  }, 30_000);

  afterAll(() => {
    proc?.kill();
  });

  it('GET = 405 s hlavičkou Allow', async () => {
    const odpoved = await fetch(`${base}/poptavka.php`);
    expect(odpoved.status).toBe(405);
    expect(odpoved.headers.get('allow')).toBe('POST');
  });

  it('na 127.0.0.1 bez nastavení je formulář vypnutý: zpět na detail se zprávou', async () => {
    writeFileSync(configSoubor, '<?php return [];');
    const odpoved = await odesli(formular());
    expect(odpoved.status).toBe(303);
    expect(odpoved.headers.get('location')).toBe('nabidka.php?id=260244&poptavka=vypnuto#zajem');
    expect(odpoved.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  });

  it('s nastaveným prostředím se poptávka uloží do složky dat a vrátí „odeslano“', async () => {
    writeFileSync(configSoubor, "<?php return ['environment' => 'staging'];");
    const odpoved = await odesli(formular());
    expect(odpoved.status).toBe(303);
    expect(odpoved.headers.get('location')).toBe('nabidka.php?id=260244&poptavka=odeslano#zajem');
    const radky = runPhp(`${out(`(new PDO('sqlite:${data}/poptavky/poptavky.sqlite'))->query('SELECT nabidka, jmeno, environment FROM poptavky')->fetchAll(PDO::FETCH_ASSOC)`)}`);
    expect(radky).toEqual([{ nabidka: 260244, jmeno: 'Jana Testovací', environment: 'staging' }]);
  });

  it('neznámá nabídka zpět na výpis, neplatný e-mail = chyba', async () => {
    writeFileSync(configSoubor, "<?php return ['environment' => 'staging'];");
    const nezname = await odesli({ ...formular(), nabidka: '123' });
    expect(nezname.status).toBe(303);
    expect(nezname.headers.get('location')).toBe('./');
    const chyba = await odesli({ ...formular(), email: 'neni' });
    expect(chyba.headers.get('location')).toBe('nabidka.php?id=260244&poptavka=chyba#zajem');
  });
});
