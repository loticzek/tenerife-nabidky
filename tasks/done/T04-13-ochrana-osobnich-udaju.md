---
id: T04-13
nazev: Ochrana osobních údajů bez CanarexReal (ochrana-osobnich-udaju.astro)
soubory:
  - src/pages/ochrana-osobnich-udaju.astro
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "ochrana-osobnich-udaju.astro" && npx vitest run tests/davka-03/ochrana-paticky.test.mjs -t "ochrana-osobnich-udaju.astro"
zavisi_na: T04-11
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Stránka o ochraně údajů je ve vzhledu REMAX West a partnera zmiňuje jen obecně.

Přepiš celý soubor `src/pages/ochrana-osobnich-udaju.astro` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Informace o zpracování osobních údajů z poptávkového formuláře. Převzato z realitnisuperhrdina a upraveno pro
// poptávky nemovitostí (vykání, bez testu a kampaní). Text schválil Robert 2026-12-15 (partner jen obecně).
import RemaxLayout from '../layouts/RemaxLayout.astro';

const home = import.meta.env.BASE_URL;
---

<RemaxLayout
  title="Ochrana osobních údajů | Nemovitosti na Tenerife"
  description="Jak zpracováváme osobní údaje z poptávek nemovitostí na Tenerife."
  drobecek="Ochrana osobních údajů"
  prepinac={false}
>
  <article class="wrap ochrana">
    <p class="ochrana-zpet"><a href={home}>← Všechny nabídky</a></p>
    <h1>Informace o zpracování osobních údajů</h1>

    <h2>Kdo údaje zpracovává</h2>
    <p>
      Správcem je BeDeko s.r.o., IČ 28703456, se sídlem Nejdek, náměstí Karla IV. 155, 362 21, zapsaná v obchodním
      rejstříku vedeném Krajským soudem v Plzni, oddíl C, vložka 31224 (provozovatel REMAX West). S dotazy k osobním
      údajům se na nás můžete obrátit na <a href="mailto:west@re-max.cz">west@re-max.cz</a>.
    </p>

    <h2>Jaké údaje sbíráme</h2>
    <p>
      Z poptávkového formuláře u nabídky: jméno, e-mail, telefon (když ho vyplníte), vaši zprávu a číslo nabídky, o kterou
      máte zájem. Nic dalšího ve formuláři nechceme.
    </p>

    <h2>Proč a na jakém základě</h2>
    <p>
      Abychom vám odpověděli na poptávku, řekli víc o nemovitosti a případně domluvili prohlídku. Zpracováváme je kvůli
      kroku, který sami zahajujete odesláním formuláře, před případným uzavřením smlouvy (čl. 6 odst. 1 písm. b) nařízení
      GDPR).
    </p>

    <h2>Jak dlouho údaje uchováváme</h2>
    <p>12 měsíců od odeslání poptávky, potom je smažeme. Na vaši žádost dříve.</p>

    <h2>Kdo k údajům má přístup</h2>
    <p>
      K údajům má přístup Robert z REMAX West a správce webu. O každé nové poptávce dostane Robert upozornění e-mailem
      s vaším jménem, e-mailem, telefonem a zprávou, aby se vám mohl rychle ozvat. Údaje neprodáváme a nepředáváme dalším
      firmám k marketingu. Technicky je ukládá a zabezpečuje poskytovatel webového hostingu jako zpracovatel na základě
      smlouvy. Nabídky nemovitostí na webu pocházejí od našeho partnera; vaše údaje mu bez vašeho souhlasu nepředáváme.
    </p>

    <h2>Cookies a mapy</h2>
    <p>
      Web používá jen jednu nezbytnou cookie, která si pamatuje zvolený vzhled stránky. Mapa s polohou nabídek se načítá
      ze služby OpenStreetMap; váš prohlížeč při tom odešle této službě svou IP adresu.
    </p>

    <h2>Vaše práva</h2>
    <p>
      Můžete požádat o přístup k údajům, jejich opravu, výmaz nebo omezení zpracování, požádat o jejich přenesení a vznést
      námitku. Napište na <a href="mailto:west@re-max.cz">west@re-max.cz</a>, odpovíme nejpozději do jednoho měsíce. Máte
      také právo podat stížnost u Úřadu pro ochranu osobních údajů (uoou.gov.cz).
    </p>
  </article>
</RemaxLayout>

<style>
  .ochrana {
    max-width: 46rem;
    padding-top: clamp(2rem, 6vw, 4rem);
    padding-bottom: clamp(2rem, 6vw, 4rem);
  }

  .ochrana-zpet {
    margin: 0 0 1.5rem;
    font-weight: 600;
  }

  h1 {
    margin: 0 0 1rem;
    font-size: clamp(1.75rem, 5vw, 2.5rem);
    line-height: 1.15;
  }

  h2 {
    margin: 2rem 0 0.5rem;
    font-size: 1.25rem;
    line-height: 1.3;
  }

  p {
    margin: 0 0 1rem;
  }
</style>
```

## Výsledek runneru

- čas: 2026-12-15 22:40:19
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T04-13
- základ: task/T04-11
- commit: 5402357fafff7c1292854dd91597d3865b1b6e6b
- změněné soubory: src/pages/ochrana-osobnich-udaju.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
