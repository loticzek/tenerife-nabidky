// Poptávkový formulář bez opuštění stránky: odešle data na poptavka.php na pozadí. Když se odeslání nepovede, zpráva se
// ukáže nad formulářem a vyplněné údaje zůstanou. Nic se neukládá v prohlížeči. Bez JavaScriptu se formulář odešle běžně.
const CHYBA_SITE = 'Poptávku se nepodařilo odeslat. Zkontrolujte prosím připojení k internetu a zkuste to znovu.';

function ukazChybu(formular, text) {
  let zprava = formular.parentElement.querySelector('.poptavka-zprava');
  if (!zprava) {
    zprava = document.createElement('p');
    formular.before(zprava);
  }
  zprava.className = 'poptavka-zprava poptavka-zprava--chyba';
  zprava.setAttribute('role', 'alert');
  zprava.textContent = text;
  zprava.scrollIntoView({ block: 'center' });
}

async function odesli(formular) {
  const odpoved = await fetch(formular.action, { method: 'POST', body: new URLSearchParams(new FormData(formular)) });
  const vysledek = new URL(odpoved.url).searchParams.get('poptavka');
  if (!odpoved.ok || !vysledek) throw new Error('necekana odpoved');
  if (vysledek === 'odeslano') {
    // Děkovná zpráva je na stránce, kam server přesměroval; otevře se místo formuláře.
    window.location.replace(`${odpoved.url.split('#')[0]}#zajem`);
    return true;
  }
  const stranka = new DOMParser().parseFromString(await odpoved.text(), 'text/html');
  ukazChybu(formular, stranka.querySelector('.poptavka-zprava')?.textContent || CHYBA_SITE);
  return false;
}

function pripravFormular(formular) {
  const tlacitko = formular.querySelector('button[type="submit"]');
  const popisek = tlacitko.textContent;
  formular.addEventListener('submit', async (udalost) => {
    udalost.preventDefault();
    if (tlacitko.disabled) return;
    tlacitko.disabled = true;
    tlacitko.textContent = 'Odesílám…';
    let hotovo = false;
    try {
      hotovo = await odesli(formular);
    } catch {
      ukazChybu(formular, CHYBA_SITE);
    }
    if (!hotovo) {
      tlacitko.disabled = false;
      tlacitko.textContent = popisek;
    }
  });
}

document.querySelectorAll('form.poptavka').forEach(pripravFormular);
