// Bas! uygulama mantığı. Veri cihazda (localStorage) kalır.
(function () {
  const H = window.HAREKETLER, PR = window.PROGRAMLAR, AGRI = window.AGRI_BOLGELERI, MASA = window.MASA_BASI, POZ = window.POZLAR;
  const ANAHTAR = 'bas-v1';
  const $ = (s, k = document) => k.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- kayıt ----------
  function yukle() {
    try { return Object.assign({ oturumlar: [], ayar: { sabah: '07:30', aksam: '18:30' }, secim: {}, onay: false }, JSON.parse(localStorage.getItem(ANAHTAR) || '{}')); }
    catch { return { oturumlar: [], ayar: { sabah: '07:30', aksam: '18:30' }, secim: {}, onay: false }; }
  }
  let D = yukle();
  const kaydet = () => localStorage.setItem(ANAHTAR, JSON.stringify(D));

  // ---------- tarih ----------
  const gunStr = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const bugun = () => gunStr(new Date());
  const gunEkle = (s, n) => { const [y, m, g] = s.split('-').map(Number); return gunStr(new Date(y, m - 1, g + n)); };
  const gunNo = s => { const [y, m, g] = s.split('-').map(Number); return Math.round(new Date(y, m - 1, g) / 864e5); };
  const GUNLER = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  function gunlukSayi() { const m = {}; for (const o of D.oturumlar) m[o.tarih] = (m[o.tarih] || 0) + 1; return m; }
  function seri() {
    const m = gunlukSayi(); let g = bugun(); if (!m[g]) g = gunEkle(g, -1);
    let n = 0; while (m[g]) { n++; g = gunEkle(g, -1); } return n;
  }
  function enIyiSeri() {
    const gunler = Object.keys(gunlukSayi()).sort(); let en = 0, s = 0, onceki = null;
    for (const g of gunler) { s = onceki && gunNo(g) - gunNo(onceki) === 1 ? s + 1 : 1; en = Math.max(en, s); onceki = g; }
    return en;
  }
  const yapildi = (tarih, tur) => D.oturumlar.some(o => o.tarih === tarih && o.tur === tur);

  // ---------- süre ----------
  function hareketSn(id) {
    const d = H[id].doz, k = d.tarafBasina ? 2 : 1, set = d.tekrar ? d.tekrar * 3 : d.sure;
    return d.set * set * k + Math.max(0, d.set - 1) * (d.dinlenme || 0);
  }
  const listeSn = ids => ids.reduce((t, id) => t + hareketSn(id), 0) + Math.max(0, ids.length - 1) * 15;
  const programIds = p => p.bloklar.flatMap(b => b.hareketler);
  const dk = sn => Math.round(sn / 60);
  function bugunProgram(tur) {
    const secili = D.secim[bugun() + tur];
    const i = secili ?? (gunNo(bugun()) % PR[tur].length);
    return { p: PR[tur][i], i };
  }

  // ---------- figür yardımcıları ----------
  const aktifFigurler = new Set();
  function figurSvg(id, statik) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.classList.add('figur'); s.setAttribute('aria-hidden', 'true');
    const p = POZ[id]; if (!p) return s;
    if (p.gorunum === 'on') s.classList.add('on');
    const h = statik ? Object.assign({}, p, { kf: [p.kf[p.kf.length > 1 ? 1 : 0]], refKf: p.kf[0] }) : p;
    const a = Figur.ciz(s, h); s._anim = a; if (!statik) aktifFigurler.add(a);
    return s;
  }
  // 3D video (Blender render) varsa onu, yoksa çubuk figürü göster
  function hareketGorsel(id) {
    const v = document.createElement('video');
    Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true, preload: 'auto' });
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.className = 'hvideo'; v.poster = 'video/' + id + '.jpg'; v.src = 'video/' + id + '.mp4';
    v.addEventListener('error', () => { const s = figurSvg(id); v.replaceWith(s); }, { once: true });
    v.play?.().catch(() => { });
    return v;
  }
  function kucukResim(id) {
    const i = new Image(); i.loading = 'lazy'; i.alt = ''; i.className = 'hmini'; i.src = 'video/' + id + '.jpg';
    i.addEventListener('error', () => i.replaceWith(figurSvg(id, true)), { once: true });
    return i;
  }
  function figurleriDurdur() { for (const a of aktifFigurler) a.durdur(); aktifFigurler.clear(); }

  // ---------- sayfalar ----------
  let sayfa = 'bugun';
  const ekran = $('#ekran');
  function git(s) {
    sayfa = s; figurleriDurdur();
    document.querySelectorAll('nav button').forEach(b => b.dataset.sayfa === s ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    ({ bugun: sBugun, hareketler: sHareketler, agri: sAgri, ilerleme: sIlerleme })[s]();
    seriGuncelle(); window.scrollTo(0, 0);
  }
  document.querySelectorAll('nav button').forEach(b => b.addEventListener('click', () => git(b.dataset.sayfa)));

  function seriGuncelle() {
    const n = seri(), r = $('#seriRozet');
    r.innerHTML = `<span aria-hidden="true">🔥</span> ${n}`; r.classList.toggle('aktif', n > 0);
    r.setAttribute('aria-label', `${n} günlük seri`);
  }

  function satir(id, ek = '') {
    const h = H[id], d = h.doz;
    const doz = d.tekrar ? `${d.set} × ${d.tekrar} tekrar` : `${d.set} × ${d.sure} sn`;
    const b = document.createElement('button'); b.className = 'satir'; b.type = 'button';
    b.innerHTML = `<span class="mini"></span><span class="metin"><b>${esc(h.ad)}</b><span class="soluk kucuk">${doz}${d.tarafBasina ? ' · her taraf' : ''}${ek}</span></span><span class="ok" aria-hidden="true">›</span>`;
    b.querySelector('.mini').appendChild(kucukResim(id));
    b.addEventListener('click', () => detayAc(id));
    return b;
  }

  function sBugun() {
    const saat = new Date().getHours();
    const selam = saat < 12 ? 'Günaydın' : saat < 18 ? 'İyi günler' : 'İyi akşamlar';
    const n = seri(), g = bugun();
    ekran.innerHTML = `<div class="selam"><h1>${selam} 👋</h1><p>${n ? `${n} gündür basıyorsun. Zinciri kırma.` : 'Bugün ilk seti sen bas.'}</p></div>`;
    // hafta şeridi
    const m = gunlukSayi(); let ht = '<div class="kart"><div class="hafta">';
    for (let i = -6; i <= 0; i++) {
      const t = gunEkle(g, i), [y, a, gg] = t.split('-').map(Number), c = m[t] || 0;
      ht += `<div class="g ${i === 0 ? 'bu' : ''}">${GUNLER[new Date(y, a - 1, gg).getDay()]}<span class="n ${c >= 2 ? 't' : c ? 'y' : ''}">${gg}</span></div>`;
    }
    ekran.insertAdjacentHTML('beforeend', ht + '</div></div>');
    const ikili = document.createElement('div'); ikili.className = 'ikili'; ikili.style.cssText = 'display:flex;flex-direction:column;gap:16px';
    for (const tur of ['sabah', 'aksam']) {
      const { p, i } = bugunProgram(tur), ids = programIds(p), bitti = yapildi(g, tur);
      const k = document.createElement('section'); k.className = 'kart seans' + (bitti ? ' bitti' : '');
      k.innerHTML = `<div class="bas-satir"><div><div class="zaman">${tur === 'sabah' ? '☀️ Sabah · kalkınca' : '🌙 Akşam · mesai sonrası'}</div><h2>${esc(p.ad)}</h2></div>${bitti ? '<span class="tik" aria-label="Tamamlandı">✓</span>' : ''}</div>
        <p class="soluk">${esc(p.aciklama)}</p>
        <div class="bloklar"><span class="etiket lime">~${dk(listeSn(ids))} dk</span><span class="etiket">${ids.length} hareket</span>${p.bloklar.map(b => `<span class="etiket">${esc(b.baslik)}</span>`).join('')}</div>
        <div style="display:flex;gap:10px;align-items:center"><button class="btn" data-basla style="flex:1">${bitti ? 'Tekrar bas' : 'Başla'}</button>
        <div class="ab" role="group" aria-label="Program seçimi">${PR[tur].map((x, j) => `<button class="cip" data-ab="${j}" aria-pressed="${j === i}">${x.ad.split(' ').pop()}</button>`).join('')}</div></div>
        <button class="btn ikincil" data-liste>Hareketleri gör</button>`;
      k.querySelector('[data-basla]').addEventListener('click', () => oynat(ids, { tur, ad: p.ad }));
      k.querySelectorAll('[data-ab]').forEach(b => b.addEventListener('click', () => { D.secim[g + tur] = +b.dataset.ab; kaydet(); sBugun(); }));
      k.querySelector('[data-liste]').addEventListener('click', e => {
        const var_ = k.querySelector('.liste'); if (var_) { var_.remove(); e.target.textContent = 'Hareketleri gör'; return; }
        const l = document.createElement('div'); l.className = 'liste';
        for (const b of p.bloklar) { l.insertAdjacentHTML('beforeend', `<div class="satir soluk kucuk" style="padding:8px 14px">${esc(b.baslik)}</div>`); b.hareketler.forEach(id => l.appendChild(satir(id))); }
        k.appendChild(l); e.target.textContent = 'Listeyi gizle';
      });
      ikili.appendChild(k);
    }
    ekran.appendChild(ikili);
    // akşam hatırlatma
    if (saat >= 18 && !yapildi(g, 'aksam')) ekran.insertAdjacentHTML('afterbegin', `<div class="kart uyari-seri"><span class="alev" aria-hidden="true">🔥</span><div><h3>Akşam seti seni bekliyor</h3><p class="soluk kucuk">20 dakika, ekipman yok. ${n ? 'Serini koru.' : 'Seriyi bugün başlat.'}</p></div></div>`);
    ekran.insertAdjacentHTML('beforeend', `<p class="soluk kucuk" style="text-align:center">Ağrın varsa önce <a href="#" data-rahat style="color:var(--mavi)">Rahatla</a> bölümüne bak.</p>`);
    $('[data-rahat]', ekran).addEventListener('click', e => { e.preventDefault(); git('agri'); });
  }

  const TURLER = [['hepsi', 'Tümü'], ['guc', 'Güç'], ['esneme', 'Esneme'], ['isinma', 'Isınma'], ['mobilite', 'Mobilite']];
  let turFiltre = 'hepsi', kasFiltre = '';
  function sHareketler() {
    const turVar = new Set(Object.values(H).map(h => h.tur));
    ekran.innerHTML = `<h1>Hareketler</h1><p class="soluk" style="margin-top:-10px">${Object.keys(H).length} hareket. Birine dokun, nasıl yapıldığını gör.</p>
      <div class="cipler" role="group" aria-label="Tür">${TURLER.filter(([k]) => k === 'hepsi' || turVar.has(k)).map(([k, a]) => `<button class="cip" data-tur="${k}" aria-pressed="${k === turFiltre}">${a}</button>`).join('')}</div>
      <div class="cipler" role="group" aria-label="Kas">${['', ...Object.keys(Kas.ADLAR)].map(k => `<button class="cip" data-kas="${k}" aria-pressed="${k === kasFiltre}">${k ? esc(Kas.ADLAR[k]) : 'Tüm kaslar'}</button>`).join('')}</div>`;
    const l = document.createElement('div'); l.className = 'liste';
    const ids = Object.keys(H).filter(id => (turFiltre === 'hepsi' || H[id].tur === turFiltre) && (!kasFiltre || H[id].kaslar.ana.includes(kasFiltre) || H[id].kaslar.yardimci.includes(kasFiltre)));
    ids.forEach(id => l.appendChild(satir(id)));
    if (!ids.length) l.innerHTML = '<p class="soluk" style="padding:16px">Bu filtrede hareket yok.</p>';
    ekran.appendChild(l);
    ekran.querySelectorAll('[data-tur]').forEach(b => b.addEventListener('click', () => { turFiltre = b.dataset.tur; sHareketler(); }));
    ekran.querySelectorAll('[data-kas]').forEach(b => b.addEventListener('click', () => { kasFiltre = b.dataset.kas; sHareketler(); }));
  }

  let bolge = null;
  const TIBBI = `<div class="kart tibbi" role="note"><span class="i" aria-hidden="true">⚠️</span><div><h3>Bu bir tedavi değil</h3><p class="soluk kucuk">Buradaki hareketler genel rahatlama içindir. Ağrı ciddiyse, geçmiyorsa ya da hareketle artıyorsa dur ve doktora git. Keskin, batan ağrı hissedersen hareketi bırak.</p></div></div>`;
  function sAgri() {
    ekran.innerHTML = `<h1>Rahatla</h1>${TIBBI}`;
    const ap = document.createElement('section'); ap.className = 'kart'; ap.style.cssText = 'display:flex;flex-direction:column;gap:12px';
    ap.innerHTML = `<div><span class="etiket mavi">Masa başı</span><h2 style="margin-top:6px">Masa başı çalışanlar için</h2></div><p class="soluk">${esc(MASA.aciklama)}</p>
      <div><h3>Masanı düzenle</h3><ul class="madde">${MASA.ergonomi.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <h3>Mola paketleri</h3>`;
    MASA.molalar.forEach(m => {
      const r = document.createElement('div'); r.className = 'mola';
      r.innerHTML = `<div><b>${esc(m.ad)}</b><div class="soluk kucuk">${m.hareketler.map(id => esc(H[id].ad)).join(' · ')} · ~${Math.max(1, dk(listeSn(m.hareketler)))} dk</div></div><button class="btn mavi">Başlat</button>`;
      r.querySelector('button').addEventListener('click', () => oynat(m.hareketler, { tur: 'mola', ad: m.ad }));
      ap.appendChild(r);
    });
    ekran.appendChild(ap);
    ekran.insertAdjacentHTML('beforeend', `<h2>Nerede ağrıyor?</h2><div class="cipler" role="group" aria-label="Bölge">${AGRI.map(b => `<button class="cip" data-b="${b.id}" aria-pressed="${b.id === bolge}">${esc(b.ad)}</button>`).join('')}</div>`);
    ekran.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => { bolge = bolge === b.dataset.b ? null : b.dataset.b; sAgri(); $('#bolgeKart')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    if (bolge) {
      const b = AGRI.find(x => x.id === bolge);
      const k = document.createElement('section'); k.className = 'kart'; k.id = 'bolgeKart'; k.style.cssText = 'display:flex;flex-direction:column;gap:12px;scroll-margin-top:70px';
      k.innerHTML = `<h2>${esc(b.ad)}</h2><p class="soluk">${esc(b.aciklama)}</p><button class="btn mavi tam">Bu rutini başlat · ~${Math.max(1, dk(listeSn(b.hareketler)))} dk</button>`;
      k.querySelector('button').addEventListener('click', () => oynat(b.hareketler, { tur: 'rahatla', ad: b.ad + ' rutini' }));
      const l = document.createElement('div'); l.className = 'liste'; b.hareketler.forEach(id => l.appendChild(satir(id))); k.appendChild(l);
      k.insertAdjacentHTML('beforeend', `<div class="ipucu"><b>Gün içinde:</b> ${esc(b.gunluk)}</div><div class="kart kirmizi-liste" style="box-shadow:none"><h3>Şunlar varsa doktora git</h3><ul class="madde">${b.doktor.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`);
      ekran.appendChild(k);
    }
  }

  function sIlerleme() {
    const top = D.oturumlar.length, sn = D.oturumlar.reduce((t, o) => t + (o.sn || 0), 0);
    ekran.innerHTML = `<h1>İlerleme</h1><div class="istat">
      <div class="kart"><span class="soluk kucuk">Şu anki seri</span><b style="color:var(--lime)">🔥 ${seri()}</b></div>
      <div class="kart"><span class="soluk kucuk">En uzun seri</span><b>${enIyiSeri()} gün</b></div>
      <div class="kart"><span class="soluk kucuk">Antrenman</span><b>${top}</b></div>
      <div class="kart"><span class="soluk kucuk">Toplam süre</span><b>${dk(sn)} dk</b></div></div>`;
    // 12 haftalık ısı haritası (Pzt başlangıçlı)
    const m = gunlukSayi(), g = bugun(), [y, a, gg] = g.split('-').map(Number);
    const haftaGunu = (new Date(y, a - 1, gg).getDay() + 6) % 7;
    const bas = gunEkle(g, -(7 * 11 + haftaGunu));
    let isi = '';
    for (let i = 0; i < 84; i++) { const t = gunEkle(bas, i), c = m[t] || 0; isi += `<i class="${gunNo(t) > gunNo(g) ? 'gel' : c >= 2 ? 'd2' : c ? 'd1' : ''}" title="${t}: ${c} antrenman"></i>`; }
    ekran.insertAdjacentHTML('beforeend', `<section class="kart" style="display:flex;flex-direction:column;gap:10px"><h2>Son 12 hafta</h2><div class="isi">${isi}</div>
      <div class="lejant"><span><i style="background:rgba(255,255,255,.05)"></i>Yok</span><span><i style="background:rgba(198,244,50,.4)"></i>1 antrenman</span><span><i style="background:var(--lime)"></i>Sabah + akşam</span></div></section>`);
    const son = D.oturumlar.slice(-8).reverse();
    ekran.insertAdjacentHTML('beforeend', `<section class="kart"><h2>Son antrenmanlar</h2>${son.length ? `<div style="margin-top:8px">${son.map(o => `<div class="alan"><span>${esc(o.ad)}</span><span class="soluk kucuk">${o.tarih.split('-').reverse().join('.')} · ${dk(o.sn)} dk</span></div>`).join('')}</div>` : '<p class="soluk" style="margin-top:6px">Henüz yok. İlk setini bas, burada görünsün.</p>'}</section>`);
    // hatırlatıcı
    const h = document.createElement('section'); h.className = 'kart';
    h.innerHTML = `<h2>Hatırlatıcı</h2><p class="soluk kucuk" style="margin:4px 0 6px">Telefonunun takvimine her gün tekrarlayan iki hatırlatma ekler. Bildirimi takvim gönderir, internet gerekmez.</p>
      <div class="alan"><label for="saSabah">☀️ Sabah</label><input type="time" id="saSabah" value="${D.ayar.sabah}"></div>
      <div class="alan"><label for="saAksam">🌙 Akşam</label><input type="time" id="saAksam" value="${D.ayar.aksam}"></div>
      <button class="btn tam" id="icsBtn" style="margin-top:8px">Takvime ekle</button>`;
    ekran.appendChild(h);
    $('#saSabah').addEventListener('change', e => { D.ayar.sabah = e.target.value; kaydet(); });
    $('#saAksam').addEventListener('change', e => { D.ayar.aksam = e.target.value; kaydet(); });
    $('#icsBtn').addEventListener('click', takvim);
    // veri
    const v = document.createElement('section'); v.className = 'kart'; v.style.cssText = 'display:flex;flex-direction:column;gap:10px';
    v.innerHTML = `<h2>Verin</h2><p class="soluk kucuk">Her şey yalnız bu cihazda saklanır. Telefon değiştirirken yedeği indirip yeni cihazda geri yükle.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ikincil" id="yedekAl">Yedeği indir</button><label class="btn ikincil">Yedeği yükle<input type="file" accept="application/json" id="yedekYukle" hidden></label><button class="btn ikincil" id="sifirla" style="color:var(--kirmizi)">Sıfırla</button></div>`;
    ekran.appendChild(v);
    $('#yedekAl').addEventListener('click', () => indir(new Blob([JSON.stringify(D, null, 1)], { type: 'application/json' }), `bas-yedek-${bugun()}.json`));
    $('#yedekYukle').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      try { const x = JSON.parse(await f.text()); if (!Array.isArray(x.oturumlar)) throw 0; if (confirm(`${x.oturumlar.length} antrenmanlık yedek yüklensin mi? Bu cihazdaki kayıtların yerine geçer.`)) { D = Object.assign(yukle(), x); kaydet(); git('ilerleme'); } }
      catch { alert('Bu dosya Bas! yedeği gibi görünmüyor.'); }
    });
    $('#sifirla').addEventListener('click', () => { if (confirm('Tüm antrenman geçmişi ve serin silinsin mi? Geri alınamaz.')) { D = { oturumlar: [], ayar: D.ayar, secim: {}, onay: true }; kaydet(); git('ilerleme'); } });
    ekran.insertAdjacentHTML('beforeend', `<p class="soluk kucuk" style="text-align:center">Bas! · Duldalab · içerik genel bilgilendirme amaçlıdır</p>`);
  }

  function indir(blob, ad) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  function takvim() {
    const yarin = gunEkle(bugun(), 0).replace(/-/g, '');
    const ev = (ad, saat, metin) => { const s = saat.replace(':', '') + '00'; return ['BEGIN:VEVENT', `UID:bas-${ad}-${Date.now()}@bas`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART:${yarin}T${s}`, 'DURATION:PT20M', 'RRULE:FREQ=DAILY', `SUMMARY:Bas! ${metin}`, 'DESCRIPTION:20 dakika\\, ekipman yok. Hadi bas\\, bi set daha.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Bas!', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n'); };
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Duldalab//Bas//TR', 'CALSCALE:GREGORIAN', ev('sabah', D.ayar.sabah, 'sabah seti ☀️'), ev('aksam', D.ayar.aksam, 'akşam seti 🌙'), 'END:VCALENDAR'].join('\r\n');
    indir(new Blob([ics], { type: 'text/calendar' }), 'bas-hatirlatici.ics');
  }

  // ---------- detay ----------
  const dlgDetay = $('#detay');
  function detayAc(id) {
    const h = H[id], d = h.doz, ic = $('#detayIc');
    const turAd = { guc: 'Güç', esneme: 'Esneme', isinma: 'Isınma', mobilite: 'Mobilite' }[h.tur] || h.tur;
    ic.innerHTML = `<div class="tutamak"></div><div class="sheet-ust"><div><span class="etiket ${h.tur === 'guc' ? 'lime' : 'mavi'}">${turAd}</span><h1 style="margin-top:6px">${esc(h.ad)}</h1></div><button class="kapat" aria-label="Kapat">✕</button></div>
      <div class="sahne"></div>
      <div class="doz"><div><b>${d.set}</b><span>set</span></div><div><b>${d.tekrar ? d.tekrar : d.sure + ' sn'}</b><span>${d.tekrar ? 'tekrar' : 'tutma'}${d.tarafBasina ? ' · her taraf' : ''}</span></div><div><b>${d.dinlenme || 0} sn</b><span>dinlenme</span></div></div>
      <div class="bolum"><h3>Hangi kaslar çalışıyor?</h3><div class="kas-kutu"><div>${Kas.harita(h.kaslar.ana, h.kaslar.yardimci)}</div>
        <div class="kas-adlar">${h.kaslar.ana.map(k => `<span><i style="background:var(--lime)"></i>${esc(Kas.ADLAR[k])}</span>`).join('')}${h.kaslar.yardimci.map(k => `<span class="soluk"><i style="background:rgba(198,244,50,.42)"></i>${esc(Kas.ADLAR[k])}</span>`).join('')}</div></div>
        <p class="soluk" style="margin-top:8px">${esc(h.kasAciklama)}</p></div>
      <div class="bolum"><h3>Başlangıç duruşu</h3><p>${esc(h.baslangic)}</p></div>
      <div class="bolum"><h3>Nasıl yapılır?</h3><ol class="adim">${h.adimlar.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
      <div class="bolum"><h3>🫁 Nefes</h3><p>${esc(h.nefes)}</p></div>
      <div class="bolum"><h3>Sık yapılan hatalar</h3><ul class="madde hata">${h.hatalar.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="ipucu"><b>Daha iyi yap:</b> ${esc(h.ipucu)}</div>
      <div class="bolum"><h3>Zor gelirse</h3><p>${esc(h.kolaylastir)}</p></div>
      <div class="dikkat"><b>Dikkat:</b> ${esc(h.dikkat)}</div>
      <button class="btn tam" data-tek>Sadece bunu yap</button>
      ${h.kaynaklar?.length ? `<p class="soluk kucuk">Kaynak: ${h.kaynaklar.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener" style="color:var(--soluk)">${esc(new URL(u).hostname.replace('www.', ''))}</a>`).join(', ')}</p>` : ''}`;
    $('.sahne', ic).appendChild(hareketGorsel(id)); detayAnim = null;
    $('.kapat', ic).addEventListener('click', () => dlgDetay.close());
    $('[data-tek]', ic).addEventListener('click', () => { dlgDetay.close(); oynat([id], { tur: 'tek', ad: h.ad }); });
    dlgDetay.showModal(); ic.scrollTop = 0;
  }
  dlgDetay.addEventListener('click', e => { if (e.target === dlgDetay) dlgDetay.close(); });
  let detayAnim = null;
dlgDetay.addEventListener('close', () => { detayAnim?.durdur(); detayAnim = null; $('#detayIc video')?.pause(); });

  // ---------- oynatıcı ----------
  const dlgO = $('#oynatici');
  let ses;
  function bip(f = 880, t = 0.12) {
    try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); const o = ses.createOscillator(), g = ses.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.15, ses.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ses.currentTime + t); o.connect(g).connect(ses.destination); o.start(); o.stop(ses.currentTime + t); } catch { }
  }
  function adimlarKur(ids) {
    const a = [];
    ids.forEach((id, hi) => {
      const d = H[id].doz, taraflar = d.tarafBasina ? ['Sağ taraf', 'Sol taraf'] : [''];
      for (let s = 1; s <= d.set; s++) {
        taraflar.forEach((t, ti) => {
          a.push({ tip: 'is', id, set: s, setTop: d.set, taraf: t, tekrar: d.tekrar, sure: d.tekrar ? null : d.sure });
          if (d.tarafBasina && ti === 0) a.push({ tip: 'dinlen', sure: 5, id, not: 'Taraf değiştir' });
        });
        if (s < d.set && d.dinlenme) a.push({ tip: 'dinlen', sure: d.dinlenme, id });
      }
      if (hi < ids.length - 1) a.push({ tip: 'gecis', sure: 15, id: ids[hi + 1] });
    });
    return a;
  }
  let O = null, kilit = null;
  async function ekranAcik(ac) {
    try { if (ac && 'wakeLock' in navigator) kilit = await navigator.wakeLock.request('screen'); else if (!ac && kilit) { await kilit.release(); kilit = null; } } catch { }
  }
  function oynat(ids, bilgi) {
    if (!D.onay) return onayIste(() => oynat(ids, bilgi));
    figurleriDurdur();
    O = { ids, bilgi, adimlar: adimlarKur(ids), i: 0, kalan: 0, durdu: false, t0: Date.now(), zam: null };
    dlgO.showModal(); ekranAcik(true); adimGoster();
  }
  function adimGoster() {
    clearInterval(O.zam); figurleriDurdur();
    const ic = $('#oynIc');
    if (O.i >= O.adimlar.length) return bitir();
    const a = O.adimlar[O.i], h = H[a.id], yuzde = Math.round(O.i / O.adimlar.length * 100);
    const kalanIs = O.adimlar.slice(O.i + 1).find(x => x.tip === 'is' && x.id !== a.id);
    ic.innerHTML = `<div class="oyn-ust"><button class="kapat" data-cik aria-label="Antrenmandan çık">✕</button><div class="ilerle" role="progressbar" aria-valuenow="${yuzde}" aria-valuemin="0" aria-valuemax="100"><i style="width:${yuzde}%"></i></div><span class="soluk kucuk">${yuzde}%</span></div>
      <div class="sahne"></div>
      <div class="oyn-bilgi" aria-live="polite">${a.tip === 'is'
        ? `<span class="soluk">Set ${a.set}/${a.setTop}${a.taraf ? ' · ' + a.taraf : ''}</span><h2>${esc(h.ad)}</h2>${a.tekrar ? `<div class="sayac">${a.tekrar}<span style="font-size:22px;color:var(--soluk)"> tekrar</span></div><p class="soluk kucuk">Acele etme: her tekrar yaklaşık 3 saniye.</p>` : `<div class="sayac" id="sayac">${a.sure}</div>`}`
        : a.tip === 'dinlen' ? `<span class="soluk">${a.not ? esc(a.not) : 'Dinlen'}</span><h2>${a.not ? esc(h.ad) : 'Nefeslen'}</h2><div class="sayac dinlen" id="sayac">${a.sure}</div>`
        : `<span class="soluk">Sıradaki</span><h2>${esc(h.ad)}</h2><div class="sayac dinlen" id="sayac">${a.sure}</div><p class="soluk kucuk">${esc(h.baslangic)}</p>`}</div>
      ${a.tip === 'is' ? `<p class="sonraki">💡 ${esc(h.ipucu)}</p>` : kalanIs && a.tip === 'dinlen' ? '' : ''}
      <div class="oyn-alt">${a.tip === 'is' && a.tekrar
        ? `<button class="btn ikincil" data-nasil>Nasıl?</button><button class="btn" data-ileri>Seti bitirdim</button>`
        : `<button class="btn ikincil" data-dur>${O.durdu ? 'Devam' : 'Duraklat'}</button><button class="btn ${a.tip === 'is' ? '' : 'mavi'}" data-ileri>${a.tip === 'is' ? 'Bitir' : 'Atla'}</button>`}</div>`;
    $('.sahne', ic).appendChild(hareketGorsel(a.id));
    $('[data-cik]', ic).addEventListener('click', () => { if (confirm('Antrenmandan çıkılsın mı? Bu antrenman kaydedilmez.')) kapatO(); });
    $('[data-ileri]', ic).addEventListener('click', () => { O.i++; adimGoster(); });
    $('[data-nasil]', ic)?.addEventListener('click', () => detayAc(a.id));
    $('[data-dur]', ic)?.addEventListener('click', e => { O.durdu = !O.durdu; e.target.textContent = O.durdu ? 'Devam' : 'Duraklat'; });
    if (a.sure) {
      O.kalan = a.sure;
      O.zam = setInterval(() => {
        if (O.durdu) return;
        O.kalan--; const s = $('#sayac'); if (s) s.textContent = O.kalan;
        if (O.kalan <= 3 && O.kalan > 0) bip(660);
        if (O.kalan <= 0) { bip(990, .25); navigator.vibrate?.(200); O.i++; adimGoster(); }
      }, 1000);
    }
  }
  function bitir() {
    const sn = Math.round((Date.now() - O.t0) / 1000), b = O.bilgi;
    const tur = ['sabah', 'aksam'].includes(b.tur) ? b.tur : 'serbest';
    D.oturumlar.push({ tarih: bugun(), t: new Date().toISOString(), tur, ad: b.ad, sn }); kaydet();
    ekranAcik(false);
    const n = seri();
    $('#oynIc').innerHTML = `<div class="kutlama"><div class="buyuk" aria-hidden="true">🔥</div><h1>Bastın!</h1><p class="soluk">${esc(b.ad)} · ${Math.max(1, dk(sn))} dakika</p><div class="sayac">${n}</div><p>${n === 1 ? 'Seri başladı. Yarın da gel.' : `${n} günlük seri. Zinciri kırma.`}</p><button class="btn tam" data-tamam>Tamam</button></div>`;
    bip(784, .15); setTimeout(() => bip(1046, .3), 160); navigator.vibrate?.([100, 60, 160]);
    $('[data-tamam]').addEventListener('click', kapatO);
  }
  function kapatO() { clearInterval(O?.zam); O = null; ekranAcik(false); figurleriDurdur(); dlgO.close(); git(sayfa); }
  dlgO.addEventListener('cancel', e => { e.preventDefault(); if (confirm('Antrenmandan çıkılsın mı?')) kapatO(); });

  // ---------- ilk açılış onayı ----------
  const dlgOnay = $('#onay');
  function onayIste(sonra) {
    $('#onayIc').innerHTML = `<div class="tutamak"></div><h1>Başlamadan önce</h1>
      <p>Bas! başlangıç seviyesi için hazırlandı. Yine de:</p>
      <ul class="madde"><li>Hareket sırasında keskin, batan ağrı olursa <b>dur</b>.</li><li>Kronik bir rahatsızlığın, yakın zamanda ameliyatın ya da sakatlığın varsa önce doktoruna danış.</li><li>Göğüs ağrısı, baş dönmesi ya da nefes darlığı olursa hemen bırak ve yardım al.</li><li>Buradaki içerik genel bilgilendirmedir, tıbbi tavsiye yerine geçmez.</li></ul>
      <button class="btn tam" data-ok>Anladım, başlayalım</button>`;
    $('[data-ok]', dlgOnay).addEventListener('click', () => { D.onay = true; kaydet(); dlgOnay.close(); sonra && sonra(); });
    dlgOnay.showModal();
  }

  // hatalı veri kontrolü (geliştirme)
  for (const id of Object.keys(H)) if (!POZ[id]) console.warn('Pozu olmayan hareket:', id);

  git('bugun');
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !O) seriGuncelle(); if (!document.hidden && O) ekranAcik(true); });
})();
