// Kontrola stagingového buildu (po npm run build:staging). Převzato z realitnisuperhrdina a upraveno pro šablony a PHP.
import { access, readFile } from 'node:fs/promises';

const [vypis, detail, robots] = await Promise.all([
  readFile('dist/sablony/vypis/index.html', 'utf8'),
  readFile('dist/sablony/detail/index.html', 'utf8'),
  readFile('dist/robots.txt', 'utf8')
]);

for (const [nazev, html] of [['vypis', vypis], ['detail', detail]]) {
  if (!html.includes('name="robots" content="noindex,nofollow"')) {
    throw new Error(`Šablona ${nazev} na stagingu musí mít noindex,nofollow.`);
  }
}

if (!vypis.includes('%%TN_VYPIS%%') || !detail.includes('%%TN_DETAIL%%')) {
  throw new Error('Šablonám chybí místo pro obsah z PHP (%%TN_VYPIS%% / %%TN_DETAIL%%).');
}

if (!vypis.includes('href="/tenerife-nabidky/"')) {
  throw new Error('Staging musí mít základní cestu /tenerife-nabidky/.');
}

if (robots !== 'User-agent: *\nDisallow: /\n') {
  throw new Error('Staging robots.txt musí zakázat procházení.');
}

// Dávka 2: šablony varianty REMAX West a místo pro lištu „Varianta vzhledu“ ve všech čtyřech šablonách.
const [vypisRemax, detailRemax] = await Promise.all([
  readFile('dist/sablony/vypis-remax/index.html', 'utf8'),
  readFile('dist/sablony/detail-remax/index.html', 'utf8')
]);
for (const [nazev, html, misto] of [['vypis', vypis, '%%TN_VYPIS%%'], ['detail', detail, '%%TN_DETAIL%%'], ['vypis-remax', vypisRemax, '%%TN_VYPIS%%'], ['detail-remax', detailRemax, '%%TN_DETAIL%%']]) {
  if (!html.includes('name="robots" content="noindex,nofollow"') || !html.includes(misto) || !html.includes('%%TN_PREPINAC%%')) {
    throw new Error(`Šablona ${nazev}: chybí noindex,nofollow, ${misto} nebo %%TN_PREPINAC%%.`);
  }
}

// Dávka 3: poptávkový formulář, mapa a stránka o ochraně osobních údajů (noindex jako ostatní stránky stagingu).
const ochrana = await readFile('dist/ochrana-osobnich-udaju/index.html', 'utf8');
if (!ochrana.includes('name="robots" content="noindex,nofollow"') || !ochrana.includes('Informace o zpracování osobních údajů')) {
  throw new Error('Stránka ochrany osobních údajů: chybí noindex,nofollow nebo nadpis.');
}
for (const soubor of ['dist/poptavka.php', 'dist/lib/poptavka.php', 'dist/lib/render-poptavka.php', 'dist/lib/render-mapa.php', 'dist/lib/qr.php']) {
  await access(soubor);
}

for (const soubor of ['dist/index.php', 'dist/nabidka.php', 'dist/lib/canarex-data.php', 'dist/lib/varianta.php', 'dist/lib/render-remax-vypis.php']) {
  await access(soubor);
}

// Dávka 4: fotky přes náš server, detail REMAX West a správa poptávek; partner, od kterého jsou nabídky, se na webu neuvádí.
for (const soubor of ['dist/foto.php', 'dist/lib/foto.php', 'dist/lib/bez-partnera.php', 'dist/lib/render-remax-detail.php', 'dist/lib/sprava.php', 'dist/sprava/index.php']) {
  await access(soubor);
}
// Dávka 7: zmenšené fotky a formulář makléře podle remax-west.cz.
for (const soubor of ['dist/lib/foto-velikost.php', 'dist/lib/render-remax-makler.php']) {
  await access(soubor);
}
const chyba404 = await readFile('dist/404.html', 'utf8');
for (const [nazev, html] of [['vypis', vypis], ['detail', detail], ['vypis-remax', vypisRemax], ['detail-remax', detailRemax], ['ochrana-osobnich-udaju', ochrana], ['404', chyba404]]) {
  if (/canarex/i.test(html)) {
    throw new Error(`Stránka ${nazev} zmiňuje CanarexReal.`);
  }
}
for (const [nazev, html] of [['ochrana-osobnich-udaju', ochrana], ['404', chyba404]]) {
  if (html.includes('%%TN_')) {
    throw new Error(`Stránka ${nazev} má nevyplněné místo %%TN_…%% (PHP ji nevyplňuje).`);
  }
}

let indexHtml = true;
try {
  await access('dist/index.html');
} catch {
  indexHtml = false;
}
if (indexHtml) {
  throw new Error('dist/index.html nesmí existovat: na hostingu by přebil index.php.');
}

console.log('Staging: noindex, základní cesta, šablony a PHP soubory v pořádku.');
