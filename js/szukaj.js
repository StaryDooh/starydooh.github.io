// Filtrowanie listy programów na stronie głównej (bez wywołań API).
(() => {
  'use strict';
  const pole = document.getElementById('szukaj');
  if (!pole) return;
  const karty = [...document.querySelectorAll('.karta')];
  const grupy = [...document.querySelectorAll('.grupa')];
  const brak = document.getElementById('brak');

  // Usuwa polskie znaki, żeby "zolw" znajdował "żółw", a "zmij" – "Żmij".
  const normalizuj = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  const teksty = karty.map(k => normalizuj(k.textContent + ' ' + (k.dataset.szukaj || '')));

  pole.addEventListener('input', () => {
    const slowa = normalizuj(pole.value).split(/\s+/).filter(Boolean);
    let widoczne = 0;
    karty.forEach((k, i) => {
      const pasuje = slowa.every(s => teksty[i].includes(s));
      k.hidden = !pasuje;
      if (pasuje) widoczne++;
    });
    // Ukryj nagłówek grupy, gdy żaden jej program nie pasuje.
    grupy.forEach(g => { g.hidden = !g.querySelector('.karta:not([hidden])'); });
    brak.hidden = widoczne > 0;
  });
})();
