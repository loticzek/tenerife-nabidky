// Mapa nabídek: prvky s atributem data-mapa (výpis i detail, HTML připraví PHP v render-mapa.php). Knihovna Leaflet
// se načte, až když je mapa potřeba: v detailu hned, ve výpisu až po rozbalení „Zobrazit na mapě“, takže se do té doby
// nestahují ani dlaždice z OpenStreetMap.
const spust = (prvek) => import('./mapa-leaflet.js').then(({ vykresliMapu }) => vykresliMapu(prvek));

for (const prvek of document.querySelectorAll('[data-mapa]')) {
  const obal = prvek.closest('details');
  if (!obal || obal.open) {
    spust(prvek);
  } else {
    obal.addEventListener('toggle', () => obal.open && spust(prvek));
  }
}
