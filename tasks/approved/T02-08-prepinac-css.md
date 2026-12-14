---
id: T02-08
nazev: Vzhled lišty „Varianta vzhledu“ (prepinac.css, nový)
soubory:
  - src/styles/prepinac.css
akceptace: npx vitest run tests/davka-02/claude-robert.test.mjs -t "prepinac.css"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Tmavá lišta nad hlavičkou s dvěma volbami, vybraná je bílá.

Vytvoř nový soubor `src/styles/prepinac.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Lišta „Varianta vzhledu“ nad hlavičkou (obě varianty). HTML vkládá PHP (tn_prepinac_html ve varianta.php).
   Jen pro výběr vzhledu s Robertem: po rozhodnutí se lišta odstraní. Barvy záměrně mimo brand obou variant. */
.prepinac {
  background: #1f2328;
  color: #ffffff;
  font-family: Arial, sans-serif;
  font-size: 0.875rem;
  line-height: 1.3;
}

.prepinac-obal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem 0.75rem;
  max-width: 87.5rem;
  margin: 0 auto;
  padding: 0.5rem 1rem;
}

.prepinac-popis {
  color: #c9d1d9;
}

.prepinac-volba {
  padding: 0.25rem 0.75rem;
  border: 1px solid #8b949e;
  border-radius: 999px;
  color: #ffffff;
  text-decoration: none;
}

.prepinac-volba:hover {
  border-color: #ffffff;
}

.prepinac-volba--aktivni {
  border-color: #ffffff;
  background: #ffffff;
  color: #1f2328;
  font-weight: 700;
}

.prepinac-volba:focus-visible {
  outline: 3px solid #ffbf47;
  outline-offset: 2px;
}
```
