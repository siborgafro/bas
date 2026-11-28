// Pozları Blender için kare kare dışa aktarır: node dev/poz_aktar.js > ../poz_kareler.json
global.window = {};
global.matchMedia = () => ({ matches: false });
require('../js/figur.js'); require('../js/pozlar.js');
const FPS = 24, cikti = {};
const ADLAR = ['H', 'ust', 'S1', 'S2', 'E1', 'E2', 'W1', 'W2', 'F1', 'F2', 'P', 'P1', 'P2', 'K1', 'K2', 'A1', 'A2', 'T1', 'T2'];
const sadece = process.argv[2] ? process.argv[2].split(',') : null;
for (const [id, h] of Object.entries(window.POZLAR)) {
  if (sadece && !sadece.includes(id)) continue;
  const ek = window.Figur.eklemler(h);
  const sure = ek.n === 1 ? 2000 : ek.n * ek.adim;
  const kareSay = Math.round(sure / 1000 * FPS), kareler = [];
  for (let f = 0; f < kareSay; f++) {
    const j = ek.at(f / FPS * 1000), o = {};
    for (const a of ADLAR) o[a] = [+j[a][0].toFixed(2), +j[a][1].toFixed(2)];
    kareler.push(o);
  }
  cikti[id] = { on: ek.on, sabit: h.sabit || 'P', zemin: ek.ZEMIN, sahne: h.sahne || [], kareler };
}
process.stdout.write(JSON.stringify(cikti));
