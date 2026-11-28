/* Bas! - hareket içerik verisi. Başlangıç seviyesi, ekipmansız.
   Bu içerik genel bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez. */

window.HAREKETLER = {

  /* ---------- ISINMA / MOBİLİTE ---------- */

  "kol-cevirme": {
    ad: "Kol çevirme",
    tur: "isinma",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: false },
    kaslar: { ana: ["omuz"], yardimci: ["trapez", "kurek"] },
    kasAciklama: "Omuz kasları kolu daireler çizdirir; kürek çevresindeki kaslar omuz eklemini sabit tutar.",
    baslangic: "Ayakta, ayaklar omuz genişliğinde dur. Kollarını iki yana, yerle paralel aç.",
    adimlar: [
      "Kollarını yana aç, avuç içleri yere baksın.",
      "Küçük dairelerle ileri doğru çevirmeye başla.",
      "15 saniye sonra daireleri biraz büyüt.",
      "Son 15 saniyede yön değiştirip geriye doğru çevir."
    ],
    nefes: "Normal ve rahat nefes al, nefesini tutma.",
    hatalar: [
      "Omuzları kulaklara doğru kaldırmak",
      "Çok hızlı ve sert savurmak",
      "Belini öne doğru kırıp göğsü öne atmak"
    ],
    ipucu: "Omuzların aşağıda ve gevşek kalsın, hareket yalnızca kollardan gelsin.",
    dikkat: "Omuzda keskin ağrı ya da takılma hissedersen daireleri küçült veya dur. Yakın zamanda omuz yaralanması geçirdiysen önce doktoruna sor.",
    kolaylastir: "Kollarını yana açmak zor gelirse daha küçük daireler çiz ya da elleri omuzlarına koyup dirsekle çevir.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/"]
  },

  "yerinde-yuruyus": {
    ad: "Yerinde yürüyüş",
    tur: "isinma",
    sure: 60,
    doz: { set: 1, tekrar: null, sure: 60, dinlenme: 0, tarafBasina: false },
    kaslar: { ana: ["quadriceps", "baldir"], yardimci: ["hamstring", "kalca", "kalca-fleksor"] },
    kasAciklama: "Bacak kasları dizi ve kalçayı kaldırır; baldır kasları ayağı yerden iter. Kalp ve nefes hafifçe hızlanır.",
    baslangic: "Ayakta, ayaklar kalça genişliğinde dur. Kollarını rahatça yanlarında bırak.",
    adimlar: [
      "Yavaş tempoyla yerinde yürümeye başla.",
      "Dizlerini rahat bir yüksekliğe kadar kaldır.",
      "Kollarını yürürken doğal şekilde salla.",
      "İlk 30 saniyeden sonra tempoyu biraz artır."
    ],
    nefes: "Burnundan al, ağzından ver. Hafif nefes nefese kalabilirsin ama konuşabilmelisin.",
    hatalar: [
      "Ayakları sert vurarak basmak",
      "Gövdeyi geriye yatırmak",
      "Başlangıçta çok hızlı gitmek"
    ],
    ipucu: "Ayağa topuktan değil, ayağın ortasından hafifçe bas; sessiz adımlar at.",
    dikkat: "Göğüs ağrısı, baş dönmesi ya da nefes darlığı olursa hemen dur. Dengen zayıfsa bir duvara yakın dur.",
    kolaylastir: "Dizlerini daha az kaldır ve tempoyu yavaşlat.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/"]
  },

  "omuz-yuvarlama": {
    ad: "Omuz yuvarlama",
    tur: "mobilite",
    sure: null,
    doz: { set: 1, tekrar: 10, sure: null, dinlenme: 0, tarafBasina: false },
    kaslar: { ana: ["trapez"], yardimci: ["kurek", "omuz", "boyun"] },
    kasAciklama: "Trapez kası omuzları kaldırır ve geri çeker; kürek kasları omuzları yerine oturtur.",
    baslangic: "Ayakta ya da dik oturarak, kollarını yanlarında salla. Bakışın karşıya olsun.",
    adimlar: [
      "Omuzlarını yavaşça kulaklarına doğru kaldır.",
      "Sonra geriye doğru, kürek kemiklerini birbirine yaklaştırarak çevir.",
      "Omuzları aşağı bırak, gevşet.",
      "10 tekrardan sonra istersen yönü değiştir."
    ],
    nefes: "Kaldırırken nefes al, geriye ve aşağı bırakırken ver.",
    hatalar: [
      "Çok hızlı yapmak",
      "Başı öne doğru uzatmak",
      "Beli aşırı kavisli yapmak"
    ],
    ipucu: "Hareketi büyük ve yavaş yap; kürek kemiklerinin hareket ettiğini hisset.",
    dikkat: "Boyunda ya da omuzda keskin ağrı olursa dur. Kolunda karıncalanma varsa devam etme.",
    kolaylastir: "Omuzları yalnızca yukarı kaldırıp bırak, çevirmeden yap.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/sitting-exercises/"]
  },

  "kalca-cevirme": {
    ad: "Kalça çevirme",
    tur: "mobilite",
    sure: null,
    doz: { set: 1, tekrar: 8, sure: null, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["kalca"], yardimci: ["kalca-fleksor", "karin", "bel"] },
    kasAciklama: "Kalça kasları bacağı daire çizdirir; karın kasları gövdenin sallanmasını önler.",
    baslangic: "Bir duvara ya da sandalye arkalığına tutunarak dik dur. Bir dizini kalça hizasına doğru hafifçe kaldır.",
    adimlar: [
      "Bir elinle duvara tutun, gövdeni dik tut.",
      "Kaldırdığın dizi yana doğru aç.",
      "Bacağını arkaya, sonra aşağıya doğru geniş bir daireyle getir.",
      "8 daireyi bitir, sonra bacağı değiştir."
    ],
    nefes: "Hareket boyunca düzenli nefes al, tutma.",
    hatalar: [
      "Gövdeyi yana yatırmak",
      "Dengeyi korumak için omuzları kasmak",
      "Bacağı sallayarak, hızlı çevirmek"
    ],
    ipucu: "Hareketi kalçadan başlat, ayağı değil kalçayı çevirdiğini düşün.",
    dikkat: "Kalçada sıkışma ya da keskin ağrı olursa daireyi küçült. Kalça protezi ya da ameliyatın varsa önce doktoruna danış.",
    kolaylastir: "Daireyi küçült ya da bacağı yerde tutup sadece ayak ucuyla daire çiz.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/"]
  },

  /* ---------- GÜÇ ---------- */

  "duvar-sinav": {
    ad: "Duvar şınavı",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 10, sure: null, dinlenme: 45, tarafBasina: false },
    kaslar: { ana: ["gogus", "triceps"], yardimci: ["omuz", "karin"] },
    kasAciklama: "Göğüs kası kollarını öne iter; triceps dirseği açar; karın gövdeyi düz tutar.",
    baslangic: "Duvara bir kol boyu uzaklıkta dur. Ellerini göğüs hizasında, omuz genişliğinde duvara koy.",
    adimlar: [
      "Vücudunu baştan topuğa kadar düz bir çizgi gibi tut.",
      "Dirseklerini bükerek göğsünü duvara yaklaştır.",
      "Dirsekler vücuduna yakın kalsın, yana çok açılmasın.",
      "Kollarını açarak başlangıca geri it."
    ],
    nefes: "Duvara yaklaşırken nefes al, iterken ver.",
    hatalar: [
      "Belini çukurlaştırmak ya da kalçayı geri atmak",
      "Başı öne sarkıtmak",
      "Dirsekleri çok yana açmak"
    ],
    ipucu: "Karnını hafifçe sık; gövde bir tahta gibi düz kalsın.",
    dikkat: "Omuzda ya da bilekte keskin ağrı olursa dur. Omuz yaralanman varsa daha az inerek yap.",
    kolaylastir: "Duvara daha yakın dur; ayakların duvara yaklaştıkça hareket kolaylaşır.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "diz-sinav": {
    ad: "Diz şınavı",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 6, sure: null, dinlenme: 60, tarafBasina: false },
    kaslar: { ana: ["gogus", "triceps"], yardimci: ["omuz", "karin"] },
    kasAciklama: "Göğüs ve triceps vücudunu yerden iter; omuz ve karın kasları gövdeyi sabit tutar.",
    baslangic: "Yere diz üstü gel, ellerini omuzların biraz dışında yere koy. Dizlerinin altına havlu koyabilirsin.",
    adimlar: [
      "Dizden başa kadar düz bir çizgi oluştur.",
      "Dirseklerini bükerek göğsünü yere doğru indir.",
      "Göğsün yere dokunmasın, birkaç santim önce dur.",
      "Yere doğru ittirerek başlangıca dön."
    ],
    nefes: "İnerken nefes al, kalkarken ver.",
    hatalar: [
      "Kalçayı yukarı kaldırmak ya da belini sarkıtmak",
      "Dirsekleri yana doğru açmak",
      "Başı öne düşürmek"
    ],
    ipucu: "Bakışını elinin biraz ilerisine sabitle, boynun gövdeyle aynı hizada kalsın.",
    dikkat: "Bilekte ya da omuzda ağrı olursa dur. Dizinde rahatsızlık varsa havlu koyarak ya da duvar şınavını seç.",
    kolaylastir: "Duvar şınavına geri dön ya da yatay bir yüzey olarak sandalye oturağına el koy.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "sandalye-squat": {
    ad: "Sandalye squat",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 10, sure: null, dinlenme: 45, tarafBasina: false },
    kaslar: { ana: ["quadriceps", "kalca"], yardimci: ["hamstring", "baldir", "karin"] },
    kasAciklama: "Uyluk önü ve kalça kasları seni ayağa kaldırır; karın ve bel kasları gövdeyi dik tutar.",
    baslangic: "Sağlam bir sandalyenin önünde, ayaklar omuz genişliğinde dur. Sandalye duvara dayalı olsun.",
    adimlar: [
      "Kalçanı geriye doğru iterek yavaşça otur.",
      "Dizlerin ayak parmaklarının hizasında kalsın, içe çökmesin.",
      "Sandalyeye hafifçe dokun ya da kısa süre otur.",
      "Topuklarından iterek ayağa kalk."
    ],
    nefes: "Oturarak nefes al, kalkarken ver.",
    hatalar: [
      "Dizleri içe doğru kırmak",
      "Topukları yerden kaldırmak",
      "Sırtı yuvarlamak ya da çok öne eğilmek"
    ],
    ipucu: "Göğsünü hafifçe dik tut ve kalkarken kalçanı sık.",
    dikkat: "Dizde keskin ağrı olursa dur. Dengen zayıfsa önünde bir duvar ya da masa olsun.",
    kolaylastir: "Daha yüksek bir yere (yastıkla yükseltilmiş sandalye) otur ya da kollarını destek için sandalyeye koy.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "kopru": {
    ad: "Köprü",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 10, sure: null, dinlenme: 45, tarafBasina: false },
    kaslar: { ana: ["kalca", "hamstring"], yardimci: ["bel", "karin"] },
    kasAciklama: "Kalça ve uyluk arkası kasları kalçanı yukarı kaldırır; karın kasları belini korur.",
    baslangic: "Sırt üstü uzan, dizlerini bük, ayak tabanların yerde ve kalça genişliğinde olsun. Kollar yanlarda.",
    adimlar: [
      "Karnını hafifçe sık.",
      "Kalçanı yerden kaldır; omuzdan dize düz bir çizgi oluşsun.",
      "Üstte 2 saniye bekle, kalçanı sık.",
      "Yavaşça aşağı in."
    ],
    nefes: "Kalkarken nefes ver, inerken al.",
    hatalar: [
      "Belini fazla kavisli yapıp yukarı kaldırmak",
      "Dizleri yana açmak",
      "Boynu sıkıp başı yukarı kaldırmak"
    ],
    ipucu: "Hareketin gücünü kalçadan al; belin değil kalçan çalışmalı.",
    dikkat: "Belde ağrı hissedersen kalçayı daha az kaldır. Uyluk arkasında kramp girerse dur ve ayaklarını kalçana biraz yaklaştır.",
    kolaylastir: "Kalçanı daha az kaldır ve üstte beklemeden hemen in.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "geri-lunge": {
    ad: "Geri lunge",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 6, sure: null, dinlenme: 45, tarafBasina: true },
    kaslar: { ana: ["quadriceps", "kalca"], yardimci: ["hamstring", "baldir", "karin"] },
    kasAciklama: "Öndeki bacağın uyluk ve kalça kasları gövdeni kaldırır; karın kasları dengeni korur.",
    baslangic: "Bir duvarın ya da sağlam bir sandalyenin yanında dur. Bir elinle destek al, ayakların kalça genişliğinde olsun.",
    adimlar: [
      "Bir ayağınla küçük bir adım geriye at.",
      "Dizlerini bükerek gövdeni dikey şekilde aşağı indir.",
      "Öndeki diz, ayak bileğinin üstünde kalsın.",
      "Öndeki topuğa basarak ayağa kalk, bacağı değiştir."
    ],
    nefes: "İnerken nefes al, kalkarken ver.",
    hatalar: [
      "Öndeki dizi parmak ucunun çok ilerisine taşımak",
      "Gövdeyi öne eğmek",
      "Adımı çok uzun atıp dengeyi kaybetmek"
    ],
    ipucu: "Adımı kısa tut ve yavaş in; dengen oturunca adımı büyütebilirsin.",
    dikkat: "Dizde ağrı olursa derin inme. Dengeden emin değilsen duvara dayalı yap. Dizlerinde sorun varsa önce doktoruna sor.",
    kolaylastir: "Sadece yarım in, elinle sandalyeyi sıkıca tut.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "diz-plank": {
    ad: "Diz plank",
    tur: "guc",
    sure: 20,
    doz: { set: 2, tekrar: null, sure: 20, dinlenme: 45, tarafBasina: false },
    kaslar: { ana: ["karin"], yardimci: ["omuz", "yan-karin", "kalca", "bel"] },
    kasAciklama: "Karın kasları gövdeni düz tutar; omuz ve yan karın kasları bu duruşu sabitler.",
    baslangic: "Yere diz üstü gel, ön kollarını yere koy; dirsekler omzunun hizasında olsun. Dizlerinin altına havlu koyabilirsin.",
    adimlar: [
      "Dizlerini geriye kaydırarak dizden başa düz bir çizgi oluştur.",
      "Karnını hafifçe içe çek.",
      "Boynunu uzun tut, bakışın yere doğru olsun.",
      "20 saniye boyunca bu duruşu koru."
    ],
    nefes: "Normal ve düzenli nefes al, tutma.",
    hatalar: [
      "Belini çukurlaştırmak ya da kalçayı geri atmak",
      "Nefesi tutmak",
      "Omuzların dirseklerin önüne ya da arkasına kayması"
    ],
    ipucu: "Dizden başa kadar düz kalmak, uzun süre durmaktan daha değerlidir.",
    dikkat: "Belde ağrı olursa hemen bırak ve kalçanı hafifçe yukarı çek. Omuzda ağrı varsa dur.",
    kolaylastir: "Süreyi 10 saniyeye indir ya da elinle duvara yaslanarak ayakta yap.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "olu-bocek": {
    ad: "Ölü böcek",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 6, sure: null, dinlenme: 45, tarafBasina: true },
    kaslar: { ana: ["karin"], yardimci: ["kalca-fleksor", "yan-karin", "bel"] },
    kasAciklama: "Derin karın kasları belini yerde sabit tutar; kalça kasları bacağı hareket ettirir.",
    baslangic: "Sırt üstü uzan. Kollarını tavana doğru uzat, dizlerini 90 derece bükerek kaldır.",
    adimlar: [
      "Belini yere doğru hafifçe bastır.",
      "Bir kolunu başının arkasına, karşı bacağını yere doğru uzat.",
      "Beli yerden kopmadan başlangıca dön.",
      "Karşı kol ve bacakla tekrar et."
    ],
    nefes: "Uzanırken nefes ver, dönerken al.",
    hatalar: [
      "Belin yerden kalkması",
      "Çok hızlı yapmak",
      "Boynu gererek başı kaldırmak"
    ],
    ipucu: "Hareket küçük olsa da beli yerde sabit tutmak asıl hedeftir.",
    dikkat: "Belin yerden kalkıyorsa hareketi küçült. Belde ağrı olursa dur.",
    kolaylastir: "Sadece bacakları hareket ettir, kollar tavanda sabit kalsın.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "kus-kopek": {
    ad: "Kuş-köpek",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 6, sure: null, dinlenme: 45, tarafBasina: true },
    kaslar: { ana: ["bel", "kalca"], yardimci: ["karin", "omuz", "hamstring"] },
    kasAciklama: "Bel ve kalça kasları kol ve bacağı uzatır; karın kasları gövdeyi sallanmadan tutar.",
    baslangic: "Dört ayak üstü gel; eller omuzun altında, dizler kalçanın altında olsun. Dizlerin altına havlu koyabilirsin.",
    adimlar: [
      "Karnını hafifçe sık, sırtını düz tut.",
      "Bir kolunu öne, karşı bacağını arkaya doğru uzat.",
      "Vücudunu sabit tut ve 2 saniye bekle.",
      "Yavaşça başlangıca dön, tarafı değiştir."
    ],
    nefes: "Uzanırken nefes ver, dönerken al.",
    hatalar: [
      "Bacağı çok yukarı kaldırıp belini çukurlaştırmak",
      "Kalçayı yana sallamak",
      "Boynu yukarı kıvırmak"
    ],
    ipucu: "Bacağı kalça hizasından yukarı çıkarma; yeter. Gövden masa gibi düz kalsın.",
    dikkat: "Belde ağrı olursa sadece kol ya da sadece bacak kaldır. Bilekte ağrı varsa yumruk yaparak ya da ön kollarına yaslanarak yap.",
    kolaylastir: "Önce sadece bir kolunu, sonra sadece bir bacağını uzat; ikisini birleştirmeden başla.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "superman": {
    ad: "Superman",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 8, sure: null, dinlenme: 45, tarafBasina: false },
    kaslar: { ana: ["bel", "kalca"], yardimci: ["sirt-genis", "trapez", "hamstring"] },
    kasAciklama: "Bel ve kalça kasları göğsünü ve bacaklarını hafifçe yerden kaldırır.",
    baslangic: "Yüzüstü uzan. Alnının altına katlı bir havlu koy, kollarını ileriye ya da yanlarına uzat.",
    adimlar: [
      "Boynunu uzun tut, bakışın yere doğru kalsın.",
      "Kollarını ve göğsünü yerden sadece birkaç santim kaldır.",
      "2 saniye bekle, kalçanı hafifçe sık.",
      "Yavaşça yere in."
    ],
    nefes: "Kaldırırken nefes ver, inerken al.",
    hatalar: [
      "Çok yükseğe kalkıp beli aşırı kavislendirmek",
      "Boynu geriye kırıp tavana bakmak",
      "Hızlı sallanarak yapmak"
    ],
    ipucu: "Küçük kaldır. Birkaç santim bile yeterli ve daha güvenli.",
    dikkat: "Belde sıkışma ya da ağrı olursa dur. Bel fıtığı ya da ciddi bel sorunu varsa bu hareketi doktoruna sormadan yapma.",
    kolaylastir: "Önce sadece kolları kaldır, sonra sadece bacakları kaldır.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "yan-bacak-kaldirma": {
    ad: "Yan bacak kaldırma",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 8, sure: null, dinlenme: 45, tarafBasina: true },
    kaslar: { ana: ["kalca"], yardimci: ["yan-karin", "quadriceps"] },
    kasAciklama: "Kalçanın yan kasları bacağını yana kaldırır; yan karın kasları gövdeni dik tutar.",
    baslangic: "Bir duvarın ya da sandalyenin yanında dur ve bir elinle destek al. Ayakların birbirine yakın olsun.",
    adimlar: [
      "Gövdeni dik tut.",
      "Bir bacağını dizini bükmeden yana doğru kaldır.",
      "Ayak parmakların ileriye baksın.",
      "Yavaşça indir; 8 tekrardan sonra bacağı değiştir."
    ],
    nefes: "Kaldırırken nefes ver, indirirken al.",
    hatalar: [
      "Gövdeyi yana yatırmak",
      "Bacağı çok yükseğe sallamak",
      "Ayağı dışa doğru çevirmek"
    ],
    ipucu: "Bacağı yalnızca kalçan çalıştığını hissedene kadar kaldır; yüksekliğin önemi yok.",
    dikkat: "Dengen zayıfsa iki elle destek al. Kalçada ağrı olursa dur.",
    kolaylastir: "Bacağı daha az kaldır; iki elle sandalyeye tutun.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "baldir-kaldirma": {
    ad: "Baldır kaldırma",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 12, sure: null, dinlenme: 40, tarafBasina: false },
    kaslar: { ana: ["baldir"], yardimci: ["quadriceps", "karin"] },
    kasAciklama: "Baldır kasları topuklarını yukarı kaldırır; ayak bileği ve uyluk kasları dengeyi sağlar.",
    baslangic: "Bir sandalye ya da duvara tutunarak dik dur. Ayakların kalça genişliğinde olsun.",
    adimlar: [
      "Gövdeni dik tut, bakışın karşıya olsun.",
      "Topuklarını yavaşça kaldırıp ayak ucunda yüksel.",
      "Üstte 1 saniye bekle.",
      "Topukları kontrollü şekilde indir."
    ],
    nefes: "Yükselirken nefes al, inerken ver.",
    hatalar: [
      "Hızlı, sallanarak yapmak",
      "Ayak bileklerini içe ya da dışa kırmak",
      "Dizleri kilitlemek"
    ],
    ipucu: "Çıkarken de inerken de yavaş ol; yavaşça inmek kası daha çok çalıştırır.",
    dikkat: "Dengende sorun varsa iki elle tutun. Baldırda sert kramp olursa dur ve kasını nazikçe gerdir.",
    kolaylastir: "Duvara ya da sandalyeye iki elle destek al.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "duvar-oturus": {
    ad: "Duvar oturuşu",
    tur: "guc",
    sure: 20,
    doz: { set: 2, tekrar: null, sure: 20, dinlenme: 45, tarafBasina: false },
    kaslar: { ana: ["quadriceps", "kalca"], yardimci: ["baldir", "hamstring", "karin"] },
    kasAciklama: "Uyluk önü ve kalça kasları bu pozisyonda uzun süre kasılı kalarak seni tutar.",
    baslangic: "Sırtını duvara yasla. Ayakların duvardan yarım adım ileride ve kalça genişliğinde olsun.",
    adimlar: [
      "Sırtını duvarda tutarak yavaşça aşağı kay.",
      "Dizlerin yaklaşık dik açıya gelmeden dur; daha yüksek durmak daha kolaydır.",
      "Dizlerin ayak bileğinin üstünde kalsın.",
      "20 saniye bekle, sonra yukarı kay."
    ],
    nefes: "Normal ve düzenli nefes al; tutma.",
    hatalar: [
      "Dizlerin ayak parmaklarının çok ilerisine geçmesi",
      "Elleri dizlere bastırmak",
      "Nefesi tutmak"
    ],
    ipucu: "Zor geliyorsa daha yukarıda dur; dizlerin için kolay bir açı bul.",
    dikkat: "Dizde ağrı olursa hemen yukarı çık. Diz sorunun varsa bu hareketi doktoruna danışmadan yapma.",
    kolaylastir: "Daha az kay ve süreyi 10 saniyeye indir.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/strength-exercises/"]
  },

  "pelvik-tilt": {
    ad: "Pelvik tilt",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 10, sure: null, dinlenme: 30, tarafBasina: false },
    kaslar: { ana: ["karin"], yardimci: ["bel", "kalca"] },
    kasAciklama: "Karın kasları pelvisi yukarı eğer; bel kasları gevşer ve bel omurgası nazikçe hareket eder.",
    baslangic: "Sırt üstü uzan, dizlerini bük ve ayaklarını yere bas. Kollar yanlarda olsun.",
    adimlar: [
      "Karnını içe çekerek belini yere doğru bastır.",
      "Kalçan hafifçe yukarı eğilsin.",
      "5 saniyeye kadar bu pozisyonu tut.",
      "Gevşet ve belinde hafif doğal boşluğa dön."
    ],
    nefes: "Bastırırken nefes ver, gevşetirken al.",
    hatalar: [
      "Kalçayı yerden kaldırmak",
      "Nefesi tutmak",
      "Bacakları gererek hareketi yapmak"
    ],
    ipucu: "Küçük bir hareket bu. Belinin yerde ezildiğini hayal et.",
    dikkat: "Belde keskin ağrı olursa dur. Bacağına yayılan ağrı ya da uyuşma olursa devam etme.",
    kolaylastir: "Süreyi kısalt; sadece 1-2 saniye tut.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "duvar-melegi": {
    ad: "Duvar meleği",
    tur: "guc",
    sure: null,
    doz: { set: 2, tekrar: 8, sure: null, dinlenme: 40, tarafBasina: false },
    kaslar: { ana: ["kurek", "trapez"], yardimci: ["omuz", "sirt-genis", "karin"] },
    kasAciklama: "Kürek ve trapez kasları kolların yukarı çıkarken kürek kemiklerini kontrollü hareket ettirir.",
    baslangic: "Sırtını duvara yasla; ayakların duvardan bir ayak boyu ileride olsun. Dirsekler 90 derece bükülü, kollar duvarda.",
    adimlar: [
      "Kuyruk sokumun, sırtın ve mümkünse başın duvara değsin.",
      "Kollarını duvara temas ettirerek yavaşça yukarı kaydır.",
      "Kolların yukarı çıkarken omuzlarını kulaklarından uzak tut.",
      "Kollarını yavaşça başlangıca indir."
    ],
    nefes: "Yukarı kayarken nefes al, inerken ver.",
    hatalar: [
      "Belini duvardan uzaklaştırıp çukurlaştırmak",
      "Omuzları kulaklara kaldırmak",
      "Kolları duvardan koparmak"
    ],
    ipucu: "Kolların duvara tam değmiyorsa sorun yok; ulaşabildiğin kadar kay.",
    dikkat: "Omuzda sıkışma ya da keskin ağrı olursa dur. Kolunda karıncalanma olursa devam etme.",
    kolaylastir: "Kolları daha az yukarı kaydır; hareketi küçült.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/sitting-exercises/"]
  },

  /* ---------- ESNEME ---------- */

  "kedi-deve": {
    ad: "Kedi-deve",
    tur: "esneme",
    sure: null,
    doz: { set: 1, tekrar: 8, sure: null, dinlenme: 0, tarafBasina: false },
    kaslar: { ana: ["bel", "sirt-genis"], yardimci: ["karin", "kurek", "trapez"] },
    kasAciklama: "Omurga boyunca kaslar sırayla hem gerilir hem gevşer; karın kasları hareketi yönlendirir.",
    baslangic: "Dört ayak üstü gel; eller omuzun altında, dizler kalçanın altında. Dizlerin altına havlu koyabilirsin.",
    adimlar: [
      "Nefes alırken sırtını yavaşça aşağı doğru çukurlaştır, bakışın hafifçe yukarı olsun.",
      "Nefes verirken sırtını tavana doğru yuvarla.",
      "Çeneni hafifçe göğsüne yaklaştır.",
      "Yavaş, akıcı şekilde 8 kez tekrarla."
    ],
    nefes: "Çukurlaştırırken nefes al, yuvarlarken ver.",
    hatalar: [
      "Hareketi çok hızlı yapmak",
      "Kolların bükülmesi",
      "Zorlayarak ağrı noktasına kadar gitmek"
    ],
    ipucu: "Her tekrarı omurganın bir ucundan diğerine dalga gibi hissettir.",
    dikkat: "Bilekte ağrı olursa yumruk yapıp ya da ön kollarına yaslanarak yap. Belde ağrı artarsa hareketi küçült ya da dur.",
    kolaylastir: "Hareketi küçük tut; çok yukarı ya da aşağı gitme.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "cocuk-pozu": {
    ad: "Çocuk pozu",
    tur: "esneme",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: false },
    kaslar: { ana: ["bel", "sirt-genis"], yardimci: ["kalca", "omuz"] },
    kasAciklama: "Bel ve sırt boyunca uzanan kaslar nazikçe gerilir; kalça ve omuzlar gevşer.",
    baslangic: "Dört ayak üstü gel. Dizlerini kalçandan biraz açık tut, topuklarına doğru otur.",
    adimlar: [
      "Kalçanı topuklarına doğru geri bırak.",
      "Kollarını önüne uzat, alnını yere ya da bir yastığa dayan.",
      "Gövdeni uyluklarının arasına bırak.",
      "30 saniye derin nefesle bekle."
    ],
    nefes: "Yavaş ve derin nefes al; her nefes verişte biraz daha gevşe.",
    hatalar: [
      "Zorla kalçayı topuğa bastırmak",
      "Omuzları kulaklara kaldırmak",
      "Diz ağrısına rağmen devam etmek"
    ],
    ipucu: "Kalçan topuğa inmiyorsa dizinin arkasına katlı havlu ya da yastık koy.",
    dikkat: "Dizde ağrı olursa pozu bırak. Diz ameliyatı geçirdiysen doktoruna danış.",
    kolaylastir: "Kalçanın altına yastık koy ya da dizlerini daha geniş aç.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "boyun-yana-esneme": {
    ad: "Boyun yana esneme",
    tur: "esneme",
    sure: 20,
    doz: { set: 1, tekrar: null, sure: 20, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["boyun", "trapez"], yardimci: ["omuz"] },
    kasAciklama: "Boynun yan tarafındaki ve omuza uzanan kaslar nazikçe gerilir.",
    baslangic: "Dik otur ya da dur. Omuzların gevşek, bakışın karşıya olsun.",
    adimlar: [
      "Kulağını omzuna doğru yavaşça yaklaştır.",
      "Omzunu aşağıda ve gevşek tut.",
      "İstersen aynı taraftaki elinle çok hafif destek ver; çekme.",
      "20 saniye bekle, sonra diğer tarafa geç."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Elle başı zorla çekmek",
      "Omzu kaldırmak",
      "Başı öne ya da arkaya düşürmek"
    ],
    ipucu: "Gerginlik hafif olmalı; ağrı değil, hoş bir çekilme hissetmelisin.",
    dikkat: "Kolunda uyuşma, karıncalanma ya da baş dönmesi olursa hemen bırak. Boyunda ağrı artarsa devam etme.",
    kolaylastir: "Başı daha az eğ ya da elle destek vermeden yap.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/sitting-exercises/"]
  },

  "cene-geri": {
    ad: "Çene geri",
    tur: "esneme",
    sure: null,
    doz: { set: 1, tekrar: 10, sure: null, dinlenme: 0, tarafBasina: false },
    kaslar: { ana: ["boyun"], yardimci: ["trapez", "kurek"] },
    kasAciklama: "Boynun ön kasları başı gövdenin üstüne hizalar; boyun arkası kasları nazikçe gerilir.",
    baslangic: "Dik otur ya da dur. Bakışın karşıda, omuzların gevşek olsun.",
    adimlar: [
      "Çeneni yukarı ya da aşağı eğmeden düz geriye doğru çek, çift çene yapar gibi.",
      "Başının arkası hafifçe uzasın.",
      "2 saniye bekle.",
      "Gevşet ve başlangıca dön."
    ],
    nefes: "Normal nefes al, tutma.",
    hatalar: [
      "Çeneyi göğse eğmek",
      "Başı geriye atıp yukarı bakmak",
      "Çok zorlamak"
    ],
    ipucu: "Hareket küçük ve yatay olsun; bir parmağınla çenene dokunup kılavuz olabilirsin.",
    dikkat: "Boyunda ağrı ya da kolunda uyuşma olursa dur. Çene eklemi (TME) rahatsızlığın varsa dikkatli ol.",
    kolaylastir: "Hareketi küçült ve beklemeden hemen bırak.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/sitting-exercises/"]
  },

  "gogus-kapi-esneme": {
    ad: "Göğüs kapı esnemesi",
    tur: "esneme",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: false },
    kaslar: { ana: ["gogus"], yardimci: ["omuz", "biceps", "on-kol"] },
    kasAciklama: "Göğüs kası ve omuzun ön kısmı gerilir; masa başında öne yuvarlanan omuzlar için faydalıdır.",
    baslangic: "Bir kapı eşiğinde ya da duvarın köşesinde dur. Ön kollarını eşiğe dayan; dirsekler omuz hizasının biraz altında olsun.",
    adimlar: [
      "Bir ayağını öne at.",
      "Gövdeni yavaşça öne doğru taşı.",
      "Göğsünün önünde hafif bir gerilme hisset.",
      "30 saniye bekle."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Belini çukurlaştırmak",
      "Omuzları kulaklara kaldırmak",
      "Fazla zorlamak"
    ],
    ipucu: "Karnını hafifçe sık; böylece bel yerine göğsün gerilir.",
    dikkat: "Omuzda keskin ağrı ya da kolunda karıncalanma olursa hemen bırak. Omuz çıkığı geçirdiysen doktoruna danış.",
    kolaylastir: "Gövdeni daha az öne taşı ya da kolu biraz daha aşağı tut.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/flexibility-exercises/"]
  },

  "kalca-fleksor-esneme": {
    ad: "Kalça fleksör esnemesi",
    tur: "esneme",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["kalca-fleksor"], yardimci: ["quadriceps", "karin"] },
    kasAciklama: "Kalçanın ön kısmındaki kaslar gerilir; uzun süre oturmak bu kasları kısaltır.",
    baslangic: "Bir dizinin üstünde yarım diz çök; diğer ayağın önünde dursun. Dizinin altına havlu koy.",
    adimlar: [
      "Karnını hafifçe sık, gövdeni dik tut.",
      "Kalçanı nazikçe öne doğru taşı.",
      "Arkadaki kalçanın önünde bir gerilme hisset.",
      "30 saniye bekle, tarafı değiştir."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Belini çukurlaştırmak",
      "Öndeki dizi parmak ucunun çok ilerisine taşımak",
      "Gövdeyi öne eğmek"
    ],
    ipucu: "Küçük bir hareket yeter; kalçanı hafifçe öne iterken kuyruk sokumunu altına kıvır.",
    dikkat: "Dizde ağrı olursa kalın bir havlu ya da yastık kullan. Kalçada sıkışma ya da keskin ağrı olursa bırak.",
    kolaylastir: "Ayakta yap: bir ayağını sandalyeye koy ve kalçanı hafifçe öne taşı.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/flexibility-exercises/"]
  },

  "hamstring-esneme": {
    ad: "Hamstring esnemesi",
    tur: "esneme",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["hamstring"], yardimci: ["baldir", "bel"] },
    kasAciklama: "Uyluğun arka tarafındaki kaslar gerilir; sıkı hamstring beli yorabilir.",
    baslangic: "Sırt üstü uzan. Bir dizini bük, ayağı yerde dursun; diğer bacağını havlu ile ayak tabanından tut.",
    adimlar: [
      "Bacağını yavaşça tavana doğru uzat.",
      "Havluyu hafifçe kendine doğru çek.",
      "Uyluk arkasında hafif bir gerilme hisset.",
      "30 saniye bekle, bacağı değiştir."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Dizi tamamen kilitleyip zorlamak",
      "Belini yerden kaldırmak",
      "Çok çekerek ağrı yapmak"
    ],
    ipucu: "Diz biraz bükülü olabilir; gerilme dizin arkasında değil uylukta olmalı.",
    dikkat: "Bacağında yanma ya da uyuşma hissedersen bırak. Uyluk arkasında yırtılma hissi olursa devam etme.",
    kolaylastir: "Dizini bükerek yap ve havlu yerine elleriyle uyluğunu tut.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/"]
  },

  "diz-gogse": {
    ad: "Diz göğse",
    tur: "esneme",
    sure: 20,
    doz: { set: 1, tekrar: null, sure: 20, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["bel", "kalca"], yardimci: ["hamstring"] },
    kasAciklama: "Bel ve kalçanın arka kısmındaki kaslar nazikçe gerilir ve gevşer.",
    baslangic: "Sırt üstü uzan; dizlerini bük, ayakların yerde olsun.",
    adimlar: [
      "Bir dizini yavaşça göğsüne doğru çek.",
      "Ellerini uyluğunun arkasında ya da dizinin altında kenetle.",
      "Karşı ayağını yerde bırak, beli rahat tut.",
      "20 saniye bekle, bacağı değiştir."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Dizi zorla göğse bastırmak",
      "Başı yerden kaldırmak",
      "Nefesi tutmak"
    ],
    ipucu: "Ellerini dizin önüne değil, uyluğunun arkasına koy; böylece diz ekleminde sıkışma olmaz.",
    dikkat: "Kalçanın önünde sıkışma ya da bacağında yanma hissedersen bırak. Kalça protezin varsa doktoruna danış.",
    kolaylastir: "Dizi daha az çek ya da havlu kullanarak uyluğundan tut.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "yatarak-burgu": {
    ad: "Yatarak burgu",
    tur: "esneme",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["bel", "yan-karin"], yardimci: ["gogus", "kalca"] },
    kasAciklama: "Bel ve gövde yanındaki kaslar nazikçe döndürülerek gerilir.",
    baslangic: "Sırt üstü uzan. Dizlerini bük, ayakların yerde olsun. Kollarını yanlara aç.",
    adimlar: [
      "Dizlerini birlikte yavaşça bir yana bırak.",
      "Omuzların yerde kalsın.",
      "Başını istersen diğer yana çevir.",
      "30 saniye bekle, sonra diğer tarafa geç."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Omuzları yerden kaldırmak",
      "Dizleri zorla yere bastırmak",
      "Hızlı hareket etmek"
    ],
    ipucu: "Dizlerin yere değmek zorunda değil; arasına yastık koyabilirsin.",
    dikkat: "Belde ağrı olursa hareketi küçült. Bacağına yayılan ağrı ya da uyuşma olursa bırak.",
    kolaylastir: "Dizlerinin altına yastık koy ve dizleri daha az indir.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/exercises-for-back-pain/"]
  },

  "bilek-esneme": {
    ad: "Bilek esnemesi",
    tur: "esneme",
    sure: 20,
    doz: { set: 1, tekrar: null, sure: 20, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["on-kol"], yardimci: ["biceps", "triceps"] },
    kasAciklama: "Ön kol kasları gerilir; klavye ve fare kullanımı bu kasları yorar.",
    baslangic: "Dik otur ya da dur. Bir kolunu önüne düz uzat, avuç içi yukarı baksın.",
    adimlar: [
      "Diğer eliyle uzattığın elin parmaklarını yavaşça aşağı doğru çek.",
      "Ön kolunun alt kısmında hafif gerilme hisset.",
      "10 saniye bekle, sonra avuç içini yere çevirip parmakları yukarı çek.",
      "Diğer elde tekrarla."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Parmakları zorla çekmek",
      "Dirseği bükmek",
      "Omuzları kaldırmak"
    ],
    ipucu: "Dirseğin düz kalsın; gerilme bilekte değil ön kolda hissedilsin.",
    dikkat: "Karıncalanma, uyuşma ya da keskin ağrı olursa bırak. Bileğinde sürekli ağrı varsa doktora git.",
    kolaylastir: "Parmakları daha hafif çek ya da dirseği hafif bük.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/sitting-exercises/"]
  },

  "oturarak-burgu": {
    ad: "Oturarak burgu",
    tur: "esneme",
    sure: 20,
    doz: { set: 1, tekrar: null, sure: 20, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["sirt-genis", "yan-karin"], yardimci: ["bel", "kurek", "omuz"] },
    kasAciklama: "Sırt ve gövde yanındaki kaslar nazikçe döndürülerek gerilir.",
    baslangic: "Sandalyede dik otur, ayakların yerde olsun. Sırtın düz, omuzların gevşek.",
    adimlar: [
      "Bir elini karşı dizine ya da sandalye arkalığına koy.",
      "Gövdeni yavaşça o tarafa çevir.",
      "Kalçan sandalyeden kalkmasın.",
      "20 saniye bekle, diğer tarafa geç."
    ],
    nefes: "Çevirirken nefes ver, beklerken yavaş ve derin nefes al.",
    hatalar: [
      "Zorla döndürmek",
      "Sırtı kamburlaştırmak",
      "Kalçayı kaldırmak"
    ],
    ipucu: "Önce omurganı dikleştir, sonra dön; döndükçe boyun uzasın.",
    dikkat: "Belde keskin ağrı ya da bacağa yayılan ağrı olursa bırak. Omurga ameliyatı geçirdiysen doktoruna danış.",
    kolaylastir: "Daha az çevir ve zorlamadan bekle.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/sitting-exercises/"]
  },

  "figur-dort": {
    ad: "Figür dört esnemesi",
    tur: "esneme",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["kalca"], yardimci: ["bel", "hamstring"] },
    kasAciklama: "Kalçanın derinindeki kaslar gerilir; sıkı kalça beli ve dizi etkileyebilir.",
    baslangic: "Sırt üstü uzan, dizlerini bük ve ayakların yerde olsun.",
    adimlar: [
      "Bir ayak bileğini diğer dizinin üzerine koy.",
      "Alttaki dizini göğsüne doğru çek.",
      "Ellerinle uyluğunun arkasını tut.",
      "30 saniye bekle, tarafı değiştir."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Üstteki dizi zorla itmek",
      "Başı yerden kaldırmak",
      "Beli yerden kaldırmak"
    ],
    ipucu: "Üstteki ayağın bileğini dışa doğru bük; böylece diz eklemini korursun.",
    dikkat: "Dizde ağrı hissedersen bırak. Kalça protezin varsa bu hareketi doktoruna danışmadan yapma.",
    kolaylastir: "Alttaki ayağını yerde bırak, sadece üstteki dizi hafifçe uzaklaştır.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/flexibility-exercises/"]
  },

  "quadriceps-esneme": {
    ad: "Quadriceps esnemesi",
    tur: "esneme",
    sure: 30,
    doz: { set: 1, tekrar: null, sure: 30, dinlenme: 0, tarafBasina: true },
    kaslar: { ana: ["quadriceps"], yardimci: ["kalca-fleksor"] },
    kasAciklama: "Uyluğun ön kasları gerilir; bu kaslar sıkı olunca kalça ve diz etkilenebilir.",
    baslangic: "Bir duvara ya da sandalye arkalığına tutunarak dik dur. Ayakların kalça genişliğinde olsun.",
    adimlar: [
      "Bir dizini bükerek topuğunu kalçana doğru kaldır.",
      "Elinle ayak bileğini tut.",
      "Dizlerini birbirine yakın tut, gövde dik kalsın.",
      "30 saniye bekle, bacağı değiştir."
    ],
    nefes: "Yavaş ve derin nefes al; nefes verirken biraz daha gevşe.",
    hatalar: [
      "Belini çukurlaştırmak",
      "Dizi yana açmak",
      "Ayağı zorla kalçaya çekmek"
    ],
    ipucu: "Karnını hafifçe sık; böylece bel yerine uyluğun gerilir.",
    dikkat: "Dizde ağrı olursa bırak. Ayak bileğine ulaşamıyorsan havlu kullan.",
    kolaylastir: "Ayak bileğini havlu ile tut ya da topuğu kalçaya daha az yaklaştır.",
    kaynaklar: ["https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/"]
  }
};

/* ---------- AĞRI BÖLGELERİ ---------- */

window.AGRI_BOLGELERI = [
  {
    id: "bel",
    ad: "Bel",
    aciklama: "Uzun süre oturmak bel çevresindeki kasları yorar. Kalça önü kısalır, karın kasları gevşer ve bel daha çok yük taşır. Hareket etmek bel için genelde iyi gelir.",
    hareketler: ["pelvik-tilt", "diz-gogse", "kedi-deve", "kopru", "cocuk-pozu"],
    gunluk: "Her 30-45 dakikada bir kalk, bir iki dakika yürü. Otururken belinin arkasına küçük bir havlu rulosu koyabilirsin.",
    doktor: [
      "Bacaklarında uyuşma, karıncalanma ya da güçsüzlük",
      "İdrar ya da bağırsak kontrolünde değişiklik",
      "Gece ağrısı ya da dinlenince hiç geçmeyen ağrı",
      "Düşme veya darbe sonrası başlayan ağrı",
      "Ateş, açıklanamayan kilo kaybı ya da genel halsizlik ile birlikte bel ağrısı"
    ]
  },
  {
    id: "sirt",
    ad: "Sırt (üst sırt / kürek arası)",
    aciklama: "Ekrana doğru eğilince omuzlar öne yuvarlanır ve kürek arası kaslar sürekli gerilir. Bu yüzden kürek arasında yanma ya da sertlik hissi olabilir.",
    hareketler: ["kedi-deve", "duvar-melegi", "gogus-kapi-esneme", "oturarak-burgu", "cocuk-pozu"],
    gunluk: "Saatte bir omuzlarını geriye aç ve göğsünü genişlet. Ekranı göz hizasına çıkar; öne eğilmeyi azaltırsın.",
    doktor: [
      "Göğüs ağrısı, nefes darlığı ya da sol kola yayılan ağrı (hemen acile git)",
      "Kollarda uyuşma, karıncalanma ya da güçsüzlük",
      "Gece uyandıran ya da dinlenince geçmeyen ağrı",
      "Düşme veya darbe sonrası başlayan ağrı",
      "Ateş ya da açıklanamayan kilo kaybı ile birlikte sırt ağrısı"
    ]
  },
  {
    id: "boyun",
    ad: "Boyun",
    aciklama: "Başın öne doğru gitmesi boynun arkasındaki kasları sürekli çalıştırır. Telefona ya da ekrana bakmak boynu yoran en yaygın nedenlerdendir.",
    hareketler: ["cene-geri", "boyun-yana-esneme", "omuz-yuvarlama", "gogus-kapi-esneme", "duvar-melegi"],
    gunluk: "Ekranı göz hizasına getir ve telefona bakarken başını eğmek yerine telefonu yukarı kaldır. Her saat başı boynunu nazikçe esnet.",
    doktor: [
      "Kolunda uyuşma, karıncalanma ya da güçsüzlük",
      "Baş dönmesi, görme bulanıklığı ya da konuşma güçlüğü",
      "Ateşle birlikte şiddetli boyun sertliği ve baş ağrısı",
      "Düşme veya darbe sonrası başlayan ağrı",
      "Gece uyandıran ya da giderek artan ağrı"
    ]
  },
  {
    id: "omuz",
    ad: "Omuz",
    aciklama: "Klavye ve fare başında omuzlar çoğu zaman yukarıda ve öne doğru durur. Bu duruş omuz çevresindeki kasları yorar ve sertleştirir.",
    hareketler: ["kol-cevirme", "omuz-yuvarlama", "gogus-kapi-esneme", "duvar-melegi", "duvar-sinav"],
    gunluk: "Çalışırken dirseklerini masaya ya da kolçağa dayayabilir ve omuzlarını gevşek bırakabilirsin. Saatte bir omuzlarını yuvarla.",
    doktor: [
      "Kolunu kaldıramama ya da ani güç kaybı",
      "Gece uyandıran şiddetli ağrı",
      "Düşme veya darbe sonrası omuzda ağrı ya da şekil bozukluğu",
      "Kolda uyuşma ya da karıncalanma",
      "Göğüs ağrısı ya da nefes darlığı ile birlikte omuz ağrısı (hemen acile git)"
    ]
  },
  {
    id: "bilek",
    ad: "Bilek",
    aciklama: "Klavye ve fareyle uzun süre çalışmak bilek ve ön kol kaslarını yorar. Bilek bükük ya da sıkışık kalınca rahatsızlık yapabilir.",
    hareketler: ["bilek-esneme", "kol-cevirme", "omuz-yuvarlama"],
    gunluk: "Bileklerini düz tut ve klavyede bileklerin masaya yaslanıp bükülmesine izin verme. Her saat başı ellerini silkele ve parmaklarını aç-kapa.",
    doktor: [
      "Parmaklarda uyuşma ya da karıncalanma, özellikle geceleri",
      "Eşya tutarken güç kaybı ya da sık sık düşürmek",
      "Bilekte şişlik, kızarıklık ya da ısı artışı",
      "Düşme veya darbe sonrası bilekte ağrı",
      "Birkaç hafta düzenli yaptığın halde geçmeyen ağrı"
    ]
  },
  {
    id: "kalca",
    ad: "Kalça",
    aciklama: "Uzun süre oturmak kalçanın önündeki kasları kısaltır ve kalça kaslarını zayıflatır. Bu yüzden kalçada sertlik ve bel ağrısı birlikte görülebilir.",
    hareketler: ["kalca-cevirme", "figur-dort", "kalca-fleksor-esneme", "kopru", "yan-bacak-kaldirma"],
    gunluk: "Oturduğun yerden sık sık kalk ve ayakta kısa bir yürüyüş yap. Bacak bacak üstüne atmak yerine ayaklarını yere bas.",
    doktor: [
      "Kalçada ani ve şiddetli ağrı, bacağa ağırlık veremeyecek kadar",
      "Düşme veya darbe sonrası başlayan ağrı",
      "Bacakta uyuşma, karıncalanma ya da güçsüzlük",
      "Gece uyandıran ya da dinlenince geçmeyen ağrı",
      "Ateş, şişlik ya da kızarıklık ile birlikte kalça ağrısı"
    ]
  },
  {
    id: "diz",
    ad: "Diz",
    aciklama: "Uzun süre diz bükülü oturmak ve zayıf bacak kasları dizi zorlayabilir. Güçlü kalça ve uyluk kasları dizin yükünü azaltır. Bu bölümde yalnızca düşük riskli hareketleri seçtik.",
    hareketler: ["yerinde-yuruyus", "kopru", "yan-bacak-kaldirma", "hamstring-esneme", "baldir-kaldirma"],
    gunluk: "Otururken dizlerini uzun süre bükülü bırakma; arada bacaklarını uzat. Merdiven ve çömelme gibi dizi zorlayan hareketleri yavaş yap.",
    doktor: [
      "Dizde ani şişlik, kızarıklık ya da ısı artışı",
      "Düşme veya burkulma sonrası başlayan ağrı",
      "Dizin kilitlenmesi, boşalması ya da bacağa ağırlık verememe",
      "Bacakta uyuşma ya da karıncalanma",
      "Gece uyandıran ya da ateşle birlikte olan ağrı"
    ]
  }
];

/* ---------- MASA BAŞI ---------- */

window.MASA_BASI = {
  aciklama: "Uzun süre aynı pozisyonda oturmak boyun, sırt, bel ve bileği yorar. Her şeyi bir anda düzeltmen gerekmez; küçük molalar ve doğru ayarlar çoğu zaman yeterli olur.",
  ergonomi: [
    "Ekranın üst kenarı göz hizasında ya da biraz altında olsun",
    "Ekran kol boyu kadar uzaklıkta dursun",
    "Ayaklar yere tam bassın; yetmiyorsa bir destek koy",
    "Dizlerin kalça hizasında ya da biraz altında olsun",
    "Sırtın sandalyeye yaslansın, belin arkasında küçük bir destek olsun",
    "Dirsekler yaklaşık 90 derece bükülü ve omuzlar gevşek olsun",
    "Her 30-45 dakikada bir ayağa kalk ve biraz hareket et"
  ],
  molalar: [
    {
      ad: "Her saat 2 dakika",
      hareketler: ["boyun-yana-esneme", "cene-geri", "omuz-yuvarlama"]
    },
    {
      ad: "Öğle arası 5 dakika",
      hareketler: ["gogus-kapi-esneme", "oturarak-burgu", "bilek-esneme", "kalca-fleksor-esneme"]
    },
    {
      ad: "Gün sonu 4 dakika",
      hareketler: ["diz-gogse", "figur-dort", "cocuk-pozu"]
    }
  ]
};

/* ---------- PROGRAMLAR ---------- */

window.PROGRAMLAR = {
  sabah: [
    {
      ad: "Sabah A",
      aciklama: "Uyanış odaklı: vücudu yavaşça açar, hafif güç ekler ve esnetir.",
      bloklar: [
        { baslik: "Isınma", hareketler: ["kol-cevirme", "omuz-yuvarlama", "kalca-cevirme", "yerinde-yuruyus"] },
        { baslik: "Güç", hareketler: ["duvar-sinav", "sandalye-squat", "kopru", "pelvik-tilt", "olu-bocek"] },
        { baslik: "Esneme", hareketler: ["kedi-deve", "cocuk-pozu", "boyun-yana-esneme", "diz-gogse", "yatarak-burgu", "figur-dort"] }
      ]
    },
    {
      ad: "Sabah B",
      aciklama: "Uyanış odaklı: omuz ve kalçayı açar, hafif güç ve esneme ile bitirir.",
      bloklar: [
        { baslik: "Isınma", hareketler: ["yerinde-yuruyus", "kol-cevirme", "omuz-yuvarlama", "kalca-cevirme"] },
        { baslik: "Güç", hareketler: ["duvar-melegi", "kus-kopek", "baldir-kaldirma", "geri-lunge", "yan-bacak-kaldirma"] },
        { baslik: "Esneme", hareketler: ["kedi-deve", "cene-geri", "gogus-kapi-esneme", "kalca-fleksor-esneme", "cocuk-pozu"] }
      ]
    }
  ],
  aksam: [
    {
      ad: "Akşam A",
      aciklama: "Mesai sonrası: güç ağırlıklı, sonra masa başı gerginliğine esneme.",
      bloklar: [
        { baslik: "Isınma", hareketler: ["yerinde-yuruyus", "kol-cevirme", "kalca-cevirme"] },
        { baslik: "Güç", hareketler: ["diz-sinav", "sandalye-squat", "geri-lunge", "kopru", "diz-plank", "superman"] },
        { baslik: "Esneme", hareketler: ["gogus-kapi-esneme", "hamstring-esneme", "kalca-fleksor-esneme", "figur-dort", "cocuk-pozu"] }
      ]
    },
    {
      ad: "Akşam B",
      aciklama: "Mesai sonrası: bacak ve gövde gücü, ardından boyun, omuz ve kalça esnemesi.",
      bloklar: [
        { baslik: "Isınma", hareketler: ["yerinde-yuruyus", "omuz-yuvarlama", "kalca-cevirme"] },
        { baslik: "Güç", hareketler: ["duvar-sinav", "duvar-oturus", "yan-bacak-kaldirma", "kus-kopek", "olu-bocek", "baldir-kaldirma"] },
        { baslik: "Esneme", hareketler: ["boyun-yana-esneme", "bilek-esneme", "quadriceps-esneme", "oturarak-burgu", "diz-gogse"] }
      ]
    }
  ]
};

/* Hesaplanan süreler (tekrar x 3 sn; süreli = sure; tarafBasina x2; setler arası dinlenme; hareketler arası 15 sn geçiş):
   Sabah A: 1154 sn (19.2 dk)
   Sabah B: 1112 sn (18.5 dk)
   Akşam A: 1174 sn (19.6 dk)
   Akşam B: 1230 sn (20.5 dk) */
