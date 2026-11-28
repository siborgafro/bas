// Bas! çubuk figür animasyon motoru.
// Açılar derece: 0 = sağ, 90 = aşağı, 180 = sol, -90 = yukarı (SVG ekseni). Figür sağa bakar.
// Her poz kemik açılarıdır; kalça konumundan ileri kinematikle eklemler hesaplanır,
// sonra figür zemine oturtulur ve "sabit" eklem yatayda yerinde tutulur.
(function () {
  const L = { govde: 40, bas: 12, r: 8, ua: 21, fa: 19, el: 7, th: 26, sh: 25, ft: 9 };
  const ZEMIN = 124;
  const AYAKTA = { govde: -90, ua1: 90, fa1: 90, ua2: 90, fa2: 90, th1: 90, sh1: 90, ft1: 0, th2: 90, sh2: 90, ft2: 0 };
  const rad = d => d * Math.PI / 180;
  const ileri = (p, a, l) => [p[0] + Math.cos(rad(a)) * l, p[1] + Math.sin(rad(a)) * l];

  function hesapla(poz, on) {
    const q = Object.assign({}, AYAKTA, poz);
    const s = q.olcek || {};
    const len = k => L[k] * (s[k] ?? 1);
    const P = [0, 0];
    const ust = ileri(P, q.govde, len('govde'));
    const w = q.omuzGen ?? (on ? 9 : 0), kw = q.kalcaGen ?? (on ? 6 : 0);
    const omz = q.omz || [0, 0];
    const S1 = [ust[0] + w + omz[0], ust[1] + omz[1]], S2 = [ust[0] - w + omz[0], ust[1] + omz[1]];
    const P1 = [P[0] + kw, P[1]], P2 = [P[0] - kw, P[1]];
    const ba = q.bas ?? q.govde, bk = q.basKay || [0, 0];
    const H = ileri([ust[0] + bk[0], ust[1] + bk[1]], ba, len('bas'));
    const j = { P, ust, S1, S2, P1, P2, H };
    for (const i of [1, 2]) {
      const S = i === 1 ? S1 : S2, Pi = i === 1 ? P1 : P2;
      j['E' + i] = ileri(S, q['ua' + i], len('ua'));
      j['W' + i] = ileri(j['E' + i], q['fa' + i], len('fa'));
      j['F' + i] = ileri(j['W' + i], q['el' + i] ?? q['fa' + i], len('el'));
      j['K' + i] = ileri(Pi, q['th' + i], len('th'));
      j['A' + i] = ileri(j['K' + i], q['sh' + i], len('sh'));
      j['T' + i] = ileri(j['A' + i], q['ft' + i], len('ft'));
    }
    j.kambur = q.kambur || 0;
    return j;
  }

  function aciKaristir(a, b, t) {
    let d = ((b - a + 540) % 360) - 180;
    return a + d * t;
  }
  function karistir(p, r, t) {
    const o = {};
    const anahtar = new Set([...Object.keys(AYAKTA), ...Object.keys(p), ...Object.keys(r)]);
    for (const k of anahtar) {
      const a = p[k] ?? AYAKTA[k], b = r[k] ?? AYAKTA[k];
      if (a === undefined && b === undefined) continue;
      if (Array.isArray(a) || Array.isArray(b)) {
        const x = a || [0, 0], y = b || [0, 0];
        o[k] = [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t];
      } else if (typeof a === 'object' || typeof b === 'object') {
        const x = a || {}, y = b || {}, m = {};
        for (const z of new Set([...Object.keys(x), ...Object.keys(y)])) m[z] = (x[z] ?? 1) + ((y[z] ?? 1) - (x[z] ?? 1)) * t;
        o[k] = m;
      } else if (['kambur', 'omuzGen', 'kalcaGen'].includes(k)) {
        const x = a ?? 0, y = b ?? 0; o[k] = x + (y - x) * t;
      } else if (k === 'bas' && (a === undefined || b === undefined)) {
        o[k] = aciKaristir(a ?? p.govde ?? -90, b ?? r.govde ?? -90, t);
      } else if (a === undefined || b === undefined) {
        // tek karede tanımlı açı (ör. el1): diğer karede doğal değerini (önkol / gövde) kullan
        const dogal = q => k.startsWith('el') ? (q['fa' + k.slice(2)] ?? AYAKTA['fa' + k.slice(2)]) : (q.govde ?? -90);
        o[k] = aciKaristir(a ?? dogal(p), b ?? dogal(r), t);
      } else o[k] = aciKaristir(a, b, t);
    }
    return o;
  }

  const NOKTALAR = ['H', 'ust', 'S1', 'S2', 'E1', 'E2', 'W1', 'W2', 'F1', 'F2', 'P', 'P1', 'P2', 'K1', 'K2', 'A1', 'A2', 'T1', 'T2'];
  function yerlestir(j, hareket, ref) {
    let minY = -Infinity;
    for (const n of NOKTALAR) minY = Math.max(minY, j[n][1] + (n === 'H' ? L.r : 0));
    const dy = hareket.havada ? (ref ? ref.dy : ZEMIN - minY) : ZEMIN - minY;
    const sab = hareket.sabit || 'P';
    const dx = ref ? ref.x - j[sab][0] : 0;
    for (const n of NOKTALAR) j[n] = [j[n][0] + dx, j[n][1] + dy];
    return { dy };
  }

  function ortala(hareket) {
    // ilk karede figürü yatayda ortalamak için gereken sabit noktanın x'i
    const j = hesapla(hareket.refKf || hareket.kf[0], hareket.gorunum === 'on');
    yerlestir(j, hareket);
    let mn = Infinity, mx = -Infinity;
    for (const n of NOKTALAR) { mn = Math.min(mn, j[n][0]); mx = Math.max(mx, j[n][0]); }
    for (const p of hareket.sahne || []) {
      const x = j[p.at][0] + (p.dx || 0); mn = Math.min(mn, x - (p.gen || 4)); mx = Math.max(mx, x + (p.gen || 4));
    }
    const kay = 100 - (mn + mx) / 2;
    const sab = hareket.sabit || 'P';
    return { x: j[sab][0] + kay, sahneJ: j, kay };
  }

  const ns = 'http://www.w3.org/2000/svg';
  const el = (t, a) => { const e = document.createElementNS(ns, t); for (const k in a) e.setAttribute(k, a[k]); return e; };

  function ciz(svg, hareket) {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 200 140');
    const on = hareket.gorunum === 'on';
    const ref = ortala(hareket);
    const g0 = el('g', {});
    svg.appendChild(g0);
    g0.appendChild(el('line', { x1: 8, y1: ZEMIN + 1.5, x2: 192, y2: ZEMIN + 1.5, class: 'fz' }));
    // sahne öğeleri ilk kareye göre sabit
    for (const p of hareket.sahne || []) {
      const a = ref.sahneJ[p.at], x = a[0] + ref.kay + (p.dx || 0);
      if (p.tip === 'duvar') g0.appendChild(el('rect', { x: x - 3, y: 14, width: 6, height: ZEMIN - 12, class: 'fs' }));
      if (p.tip === 'kapi') { g0.appendChild(el('rect', { x: x - 2.5, y: 18, width: 5, height: ZEMIN - 16, class: 'fs' })); }
      if (p.tip === 'sandalye') {
        const y = a[1] + (p.dy || 6);
        g0.appendChild(el('path', { d: `M${x - 14} ${y}H${x + 12}M${x - 12} ${y}V${ZEMIN + 1}M${x + 10} ${y}V${ZEMIN + 1}M${x - 14} ${y}V${y - 30}`, class: 'fsl' }));
      }
      if (p.tip === 'havlu') g0.appendChild(el('rect', { x: x - 10, y: ZEMIN - 2, width: 22, height: 3.5, rx: 1.5, class: 'fs' }));
    }
    const uzak = el('g', { class: 'fu' }), govdeG = el('g', { class: 'fg' }), yakin = el('g', { class: 'fy' });
    g0.append(uzak, govdeG, yakin);
    const vurgu = new Set(hareket.vurgu || []);
    const yol = (g, ad) => { const p = el('path', { class: vurgu.has(ad) ? 'fv' : '' }); g.appendChild(p); return p; };
    const seg = {};
    for (const i of [2, 1]) {
      const g = i === 1 ? yakin : uzak;
      seg['bacak' + i] = [yol(g, 'th' + i), yol(g, 'sh' + i), yol(g, 'ft' + i)];
      seg['kol' + i] = [yol(g, 'ua' + i), yol(g, 'fa' + i), yol(g, 'el' + i)];
    }
    const govde = yol(govdeG, 'govde'), omuz = yol(govdeG, 'omuz'), kalca = yol(govdeG, 'kalca'), boyun = yol(govdeG, 'boyun');
    const bas = el('circle', { r: L.r, class: 'fb' }); govdeG.appendChild(bas);
    if (on) { govdeG.insertBefore(uzak, govde); }

    const kf = hareket.kf, n = kf.length, adim = (hareket.hiz || 1.3) * 1000, bekle = hareket.bekle ?? 0.35;
    const M = (a, b) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    function kare(t) {
      let poz;
      if (n === 1) poz = kf[0];
      else {
        const toplam = t / adim, i = Math.floor(toplam) % n, f = toplam - Math.floor(toplam);
        let u = Math.min(1, Math.max(0, (f - bekle / 2) / (1 - bekle)));
        u = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        poz = karistir(kf[i], kf[(i + 1) % n], u);
      }
      const j = hesapla(poz, on);
      yerlestir(j, hareket, ref);
      const P = j.P, U = j.ust, k = j.kambur;
      if (k) {
        const mx = (P[0] + U[0]) / 2, my = (P[1] + U[1]) / 2, dx = U[0] - P[0], dy = U[1] - P[1], l = Math.hypot(dx, dy);
        govde.setAttribute('d', `M${P[0]} ${P[1]}Q${mx + (-dy / l) * k * 2} ${my + (dx / l) * k * 2} ${U[0]} ${U[1]}`);
      } else govde.setAttribute('d', M(P, U));
      omuz.setAttribute('d', on || hareket.omz ? M(j.S1, j.S2) : '');
      kalca.setAttribute('d', on ? M(j.P1, j.P2) : '');
      const hy = [j.H[0] - U[0], j.H[1] - U[1]], hl = Math.hypot(...hy) || 1;
      boyun.setAttribute('d', M(U, [j.H[0] - hy[0] / hl * L.r, j.H[1] - hy[1] / hl * L.r]));
      bas.setAttribute('cx', j.H[0].toFixed(1)); bas.setAttribute('cy', j.H[1].toFixed(1));
      for (const i of [1, 2]) {
        const [a, b, c] = seg['kol' + i]; a.setAttribute('d', M(j['S' + i], j['E' + i])); b.setAttribute('d', M(j['E' + i], j['W' + i])); c.setAttribute('d', M(j['W' + i], j['F' + i]));
        const [d, e, f] = seg['bacak' + i]; d.setAttribute('d', M(j['P' + i], j['K' + i])); e.setAttribute('d', M(j['K' + i], j['A' + i])); f.setAttribute('d', M(j['A' + i], j['T' + i]));
      }
    }
    let raf, bas0 = performance.now(), dur = false;
    const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function dongu(now) { kare(now - bas0); if (!dur) raf = requestAnimationFrame(dongu); }
    kare(n === 1 ? 0 : azHareket ? adim * 0.5 : 0);
    if (!azHareket && n > 1) raf = requestAnimationFrame(dongu);
    return { durdur() { dur = true; cancelAnimationFrame(raf); } };
  }

  // 3D çizici için: aynı zamanlama ve pozla, zemine oturtulmuş eklemleri verir
  function eklemler(hareket) {
    const on = hareket.gorunum === 'on', ref = ortala(hareket);
    const kf = hareket.kf, n = kf.length, adim = (hareket.hiz || 1.3) * 1000, bekle = hareket.bekle ?? 0.35;
    function poz(t) {
      if (n === 1) return kf[0];
      const toplam = t / adim, i = Math.floor(toplam) % n, f = toplam - Math.floor(toplam);
      let u = Math.min(1, Math.max(0, (f - bekle / 2) / (1 - bekle)));
      u = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      return karistir(kf[i], kf[(i + 1) % n], u);
    }
    return {
      on, ref, n, adim, ZEMIN, L,
      at(t) { const p = poz(t), j = hesapla(p, on); yerlestir(j, hareket, ref); j.poz = p; return j; },
    };
  }

  window.Figur = { ciz, eklemler };
})();
