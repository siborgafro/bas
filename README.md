# Bas!

Ekipmansız, evde kendi ağırlığınla başlangıç antrenmanı. Sabah ve akşam 20 dakika.
Kurulum yok: tarayıcıda aç, telefonun ana ekranına ekle. Bir Duldalab uygulaması.

**Aç ve kullan:** https://siborgafro.github.io/bas/

## Kurulum

Uygulama mağazası yok; tarayıcıdan ana ekrana eklenir ve internetsiz de açılır.

- **iPhone:** Safari'de aç → Paylaş → **Ana Ekrana Ekle**.
- **Android:** Chrome'da aç → menü → **Uygulamayı yükle**.
- **Windows / Mac:** Chrome ya da Edge'de aç → adres çubuğundaki **Yükle** simgesi.

## Neler var

- **Bugün:** her gün sabah ve akşam için 20 dakikalık program (A/B dönüşümlü), haftalık şerit.
- **Hareketler:** 31 hareket. Her birinde animasyon, kas haritası (ana ve yardımcı kaslar),
  başlangıç duruşu, adımlar, nefes, sık hatalar, ipucu, kolaylaştırma ve dikkat notu.
- **Antrenman oynatıcısı:** set ve tekrar takibi, süreli hareketlerde geri sayım, dinlenme,
  taraf değiştirme, sesli uyarı, ekranın kapanmaması.
- **Rahatla:** masa başı çalışanlar için ergonomi ve mola paketleri; bel, sırt, boyun, omuz,
  bilek, kalça ve diz için rutinler ve "doktora git" belirtileri.
- **İlerleme:** seri sayacı, en uzun seri, 12 haftalık ısı haritası, geçmiş.
- **Hatırlatıcı:** telefon takvimine her gün tekrarlayan sabah/akşam etkinliği (.ics).
- **Veri:** yalnız cihazda (localStorage). JSON yedek indir / yükle.

## Çalıştırma

Statik dosyalar. Yerelde:

```
py -3 -m http.server 8812
```

sonra `http://localhost:8812`.

## Yapı

- `index.html`, `css/` — arayüz (grafit + lime, cam kartlar)
- `js/veri.js` — hareket, program ve ağrı içerikleri
- `js/pozlar.js` — her hareketin animasyon pozları
- `js/figur.js` — çubuk figür animasyon motoru
- `js/kas.js` — kas haritası
- `js/app.js` — ekranlar, oynatıcı, seri, kayıt
- `sw.js`, `manifest.webmanifest`, `icons/` — PWA
- `dev/pozlar.html` — pozları tek tek görmek için geliştirme sayfası

## Uyarı

İçerik genel bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez. Ağrı ciddiyse doktora git.

## English

Bas! is a Turkish, equipment-free bodyweight workout app for beginners that installs to the
home screen (PWA). Morning and evening 20-minute routines, 31 animated exercises with a muscle
map, a desk-worker relief section and a daily streak. Data stays on the device.

---

Bir Duldalab uygulaması.
