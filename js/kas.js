// Bas! kas haritası: ön ve arka vücut, kas id'leri veri.js ile aynı.
(function () {
  const e = (cx, cy, rx, ry, r = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${r ? ` transform="rotate(${r} ${cx} ${cy})"` : ''}/>`;
  const cift = (x, cx, cy, rx, ry, r = 0) => e(x - cx, cy, rx, ry, -r) + e(x + cx, cy, rx, ry, r);

  function govde(x) {
    // sade silüet
    return `<g class="kg">
      <circle cx="${x}" cy="15" r="10"/>
      <rect x="${x - 5}" y="23" width="10" height="9" rx="3"/>
      <path d="M${x - 19} 34Q${x} 29 ${x + 19} 34L${x + 16} 92Q${x} 98 ${x - 16} 92Z"/>
      <path d="M${x - 19} 36L${x - 26} 68L${x - 25} 100" class="kc"/><path d="M${x + 19} 36L${x + 26} 68L${x + 25} 100" class="kc"/>
      <path d="M${x - 8} 94L${x - 8} 140L${x - 8} 184" class="kb"/><path d="M${x + 8} 94L${x + 8} 140L${x + 8} 184" class="kb"/>
    </g>`;
  }
  const ON = 50, AR = 150;
  const KASLAR = {
    boyun: { on: `<rect x="${ON - 4.5}" y="24" width="9" height="8" rx="3"/>`, arka: `<rect x="${AR - 4.5}" y="24" width="9" height="8" rx="3"/>` },
    trapez: { arka: `<path d="M${AR - 5} 27L${AR - 17} 36L${AR} 62L${AR + 17} 36L${AR + 5} 27Z"/>`, on: `<path d="M${ON - 5} 31L${ON - 14} 35L${ON - 5} 35Z"/><path d="M${ON + 5} 31L${ON + 14} 35L${ON + 5} 35Z"/>` },
    omuz: { on: cift(ON, 18, 40, 6.5, 6), arka: cift(AR, 18, 40, 6.5, 6) },
    gogus: { on: cift(ON, 8, 46, 8.5, 6) },
    biceps: { on: cift(ON, 23, 56, 4, 8.5, -8) },
    triceps: { arka: cift(AR, 23, 56, 4, 8.5, -8) },
    'on-kol': { on: cift(ON, 25.5, 80, 3.5, 11, -2), arka: cift(AR, 25.5, 80, 3.5, 11, -2) },
    karin: { on: `<rect x="${ON - 6.5}" y="55" width="13" height="32" rx="5"/>` },
    'yan-karin': { on: cift(ON, 12.5, 70, 3.5, 12, 4) },
    'kalca-fleksor': { on: cift(ON, 8, 96, 3.5, 5, -20) },
    quadriceps: { on: cift(ON, 8, 118, 5.5, 17) },
    baldir: { arka: cift(AR, 8, 155, 4.8, 12), on: cift(ON, 8, 158, 3, 10) },
    hamstring: { arka: cift(AR, 8, 124, 5.5, 15) },
    kalca: { arka: cift(AR, 7.5, 98, 7.5, 8) },
    bel: { arka: cift(AR, 3.5, 80, 3, 11) },
    'sirt-genis': { arka: cift(AR, 11, 64, 5.5, 12, 10) },
    kurek: { arka: cift(AR, 8, 48, 5, 6) },
  };
  const ADLAR = {
    boyun: 'Boyun', trapez: 'Trapez', omuz: 'Omuz', gogus: 'Göğüs', biceps: 'Ön kol (biceps)', triceps: 'Arka kol (triceps)',
    'on-kol': 'Ön kol', karin: 'Karın', 'yan-karin': 'Yan karın', 'kalca-fleksor': 'Kalça önü', quadriceps: 'Ön bacak',
    baldir: 'Baldır', hamstring: 'Arka bacak', kalca: 'Kalça', bel: 'Bel', 'sirt-genis': 'Sırt (kanat)', kurek: 'Kürek arası',
  };

  function harita(ana = [], yardimci = []) {
    let s = `<svg class="kas" viewBox="0 0 200 196" role="img" aria-label="Kas haritası: ${ana.map(k => ADLAR[k]).join(', ')}">`;
    s += govde(ON) + govde(AR);
    for (const [id, k] of Object.entries(KASLAR)) {
      const sinif = ana.includes(id) ? 'ka' : yardimci.includes(id) ? 'ky' : 'kn';
      s += `<g class="${sinif}" data-kas="${id}">${(k.on || '') + (k.arka || '')}</g>`;
    }
    s += `<text x="${ON}" y="194" class="kt">Ön</text><text x="${AR}" y="194" class="kt">Arka</text></svg>`;
    return s;
  }
  window.Kas = { harita, ADLAR };
})();
