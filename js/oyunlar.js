const REKOR_ANAHTAR = "gs_rekorlar";

function rekorlariOku() {
  try { return JSON.parse(localStorage.getItem(REKOR_ANAHTAR)) || {}; }
  catch { return {}; }
}
function rekorYaz(oyun, deger) {
  const r = rekorlariOku();
  const yeniRekor = !(oyun in r) || deger > r[oyun];
  if (yeniRekor) { r[oyun] = deger; localStorage.setItem(REKOR_ANAHTAR, JSON.stringify(r)); }
  rekorlariGoster();
  return yeniRekor;
}
function rekorlariGoster() {
  const r = rekorlariOku();
  const yaz = (id, metin) => { const e = document.getElementById(id); if (e) e.textContent = metin; };
  yaz("enIyiSohbet",  r.sohbet  !== undefined ? "🏆 En iyi oynayışın: " + r.sohbet + " destek puanı" : "");
  yaz("enIyiSenaryo", r.senaryo !== undefined ? "🏆 Rekorun: " + r.senaryo + " / 5" : "");
  yaz("enIyiMit",     r.mit     !== undefined ? "🏆 En uzun serin: " + r.mit : "");

  const kap = document.getElementById("rozetSirasi");
  if (!kap) return;
  const rozetler = [];
  if (r.sohbet >= 8)  rozetler.push("🛡️ Yanında duran");
  else if (r.sohbet !== undefined) rozetler.push("💬 Grup Sohbeti oynandı");
  if (r.senaryo >= 5) rozetler.push("🧠 Beşte beş");
  else if (r.senaryo !== undefined) rozetler.push("🤔 Senaryolar oynandı");
  if (r.mit >= 6)     rozetler.push("⚡ Seri ustası");
  else if (r.mit !== undefined) rozetler.push("⚡ Mitler oynandı");
  kap.innerHTML = rozetler.length
    ? rozetler.map(x => '<span class="mini-rozet">' + x + "</span>").join("")
    : '<span class="mini-rozet">Henüz rozet yok</span>';
}
rekorlariGoster();

function konfetiAt(adet) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const renkler = ["#2563eb", "#06b6d4", "#60a5fa", "#10a37f", "#f6b73c"];
  for (let i = 0; i < adet; i++) {
    const p = document.createElement("div");
    p.className = "konfeti";
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = renkler[i % renkler.length];
    p.style.transform = "rotate(" + Math.random() * 360 + "deg)";
    document.body.appendChild(p);
    const sure = 1800 + Math.random() * 1400;
    p.animate([
      { transform: "translateY(0) rotate(0deg)", opacity: 1 },
      { transform: "translateY(104vh) rotate(" + (480 + Math.random() * 480) + "deg)", opacity: .15 }
    ], { duration: sure, easing: "cubic-bezier(.3,.6,.5,1)" });
    setTimeout(() => p.remove(), sure);
  }
}

const ekranlar = {
  secim:   document.getElementById("secimEkrani"),
  sohbet:  document.getElementById("oyunSohbet"),
  senaryo: document.getElementById("oyunSenaryo"),
  mit:     document.getElementById("oyunMit"),
  son:     document.getElementById("sonEkran")
};

function ekranAc(ad) {
  Object.values(ekranlar).forEach(e => e.classList.add("gizli"));
  ekranlar[ad].classList.remove("gizli");
  ekranlar[ad].style.animation = "none";
  void ekranlar[ad].offsetWidth;
  ekranlar[ad].style.animation = "yukariGel .4s cubic-bezier(.16,.84,.32,1) both";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".oyun-secim").forEach(k => {
  k.addEventListener("click", () => {
    const oyun = k.dataset.oyun;
    if (oyun === "sohbet") sohbetHazirla();
    if (oyun === "senaryo") senaryoBaslat();
    if (oyun === "mit") mitBaslat();
    ekranAc(oyun);
  });
});

document.querySelectorAll("[data-cikis]").forEach(d =>
  d.addEventListener("click", () => {
    sohbetTemizle(); mitSayacDurdur();
    document.getElementById("sonOlcer").classList.add("gizli");
    rekorlariGoster(); ekranAc("secim");
  }));

function sonEkran(baslik, metin, rekorMetni, kutla) {
  document.getElementById("sonBaslik").textContent = baslik;
  document.getElementById("sonMetin").textContent = metin;
  document.getElementById("sonRekor").textContent = rekorMetni || "";
  ekranAc("son");
  if (kutla) konfetiAt(80);
}

const SAHNE_SAYISI = 4;

const SOHBET_SURE = 10;

const sohbetKutu   = document.getElementById("sohbet");
const secimAlani   = document.getElementById("secimAlani");
let sohbetSahne = 0, destekPuan = 0, riskPuan = 0;
let SOHBET = [];
let sohbetZamanlayicilar = [], secimSayacID = null, secimKalan = 0, secimKilit = false;

function sohbetTemizle() {
  sohbetZamanlayicilar.forEach(clearTimeout);
  sohbetZamanlayicilar = [];
  clearInterval(secimSayacID);
}

function karistir(dizi) {
  const k = dizi.slice();
  for (let i = k.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [k[i], k[j]] = [k[j], k[i]];
  }
  return k;
}

function sohbetHazirla() {
  sohbetTemizle();
  sohbetKutu.innerHTML = "";
  secimAlani.classList.add("gizli");

  SOHBET = karistir(KURGULAR).slice(0, SAHNE_SAYISI);
  sohbetSahne = 0; destekPuan = 0; riskPuan = 0;
  document.getElementById("sohbetSahne").textContent = 1;
  document.getElementById("sohbetToplam").textContent = SAHNE_SAYISI;
  grupAdiYaz(0);
  const d = document.getElementById("sohbetBasla");
  d.classList.remove("gizli");
  d.textContent = "Sohbete gir";
}

function grupAdiYaz(indeks) {
  const k = SOHBET[indeks];
  if (k) document.getElementById("sohbetGrup").textContent = k.grup;
}

function balonEkle(kim, metin, tur) {
  const b = document.createElement("div");
  b.className = "balon " + tur;
  if (tur === "sistem") {
    b.textContent = metin;
  } else {
    const ad = document.createElement("span");
    ad.className = "kim";
    ad.textContent = tur === "ozel" ? "Sen · özel mesaj (grup görmüyor)" : kim;
    b.appendChild(ad);
    const g = document.createElement("span");
    g.textContent = metin;
    b.appendChild(g);
  }
  sohbetKutu.appendChild(b);
  sohbetKutu.scrollTop = sohbetKutu.scrollHeight;
  return b;
}

function gorselEkle(kim) {
  const b = document.createElement("div");
  b.className = "balon gelen gorsel";
  b.innerHTML = '<span class="kim">' + kim + "</span>" +
    '<div class="sahte-gorsel">fotoğraf<br>(gösterilmiyor)</div>';
  sohbetKutu.appendChild(b);
  sohbetKutu.scrollTop = sohbetKutu.scrollHeight;
}

function yaziyorGoster() {
  const y = document.createElement("div");
  y.className = "yaziyor";
  y.innerHTML = "<i></i><i></i><i></i>";
  sohbetKutu.appendChild(y);
  sohbetKutu.scrollTop = sohbetKutu.scrollHeight;
  return y;
}

function sahneyiOynat(indeks, bitince) {
  const mesajlar = SOHBET[indeks].sahne;
  let gecikme = 300;

  mesajlar.forEach(m => {
    const yazmaSuresi = m.kim === "sistem" ? 0 : 750 + Math.random() * 500;

    if (yazmaSuresi) {
      sohbetZamanlayicilar.push(setTimeout(() => {
        const y = yaziyorGoster();
        sohbetZamanlayicilar.push(setTimeout(() => y.remove(), yazmaSuresi));
      }, gecikme));
      gecikme += yazmaSuresi;
    }

    sohbetZamanlayicilar.push(setTimeout(() => {
      if (m.gorsel) gorselEkle(m.kim);
      else balonEkle(m.kim, m.metin, m.kim === "sistem" ? "sistem" : "gelen");
    }, gecikme));
    gecikme += 520;
  });

  sohbetZamanlayicilar.push(setTimeout(bitince, gecikme));
}

function secenekleriGoster(indeks) {
  const veri = SOHBET[indeks];
  secimKilit = false;
  secimAlani.classList.remove("gizli");
  document.getElementById("secimUyari").textContent = veri.soru;

  const kap = document.getElementById("sohbetSecenek");
  kap.innerHTML = "";

  karistir(veri.secenekler).forEach((sec, i) => {
    const d = document.createElement("div");
    d.className = "secenek";
    d.style.animationDelay = (i * 60) + "ms";
    d.textContent = sec.m;
    d.addEventListener("click", () => secimYap(sec));
    kap.appendChild(d);
  });

  secimKalan = SOHBET_SURE;
  const cubuk = document.getElementById("secimSureCubuk");
  cubuk.style.transition = "none"; cubuk.style.width = "100%";
  void cubuk.offsetWidth; cubuk.style.transition = "width .95s linear";

  clearInterval(secimSayacID);
  secimSayacID = setInterval(() => {
    if (document.hidden) return;
    secimKalan--;
    cubuk.style.width = (secimKalan / SOHBET_SURE) * 100 + "%";
    if (secimKalan <= 0) {
      clearInterval(secimSayacID);
      secimYap({ m: "(sustun)", yaz: null, ozel: false, destek: -1, risk: 0, zamanAsimi: true });
    }
  }, 1000);
}

function secimYap(sec) {
  if (secimKilit) return;
  secimKilit = true;
  clearInterval(secimSayacID);
  secimAlani.classList.add("gizli");

  destekPuan += sec.destek;
  riskPuan   += sec.risk;

  if (sec.yaz) {
    balonEkle("Sen", sec.yaz, sec.ozel ? "ozel" : "giden");
  } else {
    balonEkle("", sec.zamanAsimi
      ? "Süre doldu. Sohbet sensiz devam etti."
      : "Hiçbir şey yazmadın.", "sistem");
  }

  const tepkiler = SOHBET[sohbetSahne].tepki || [];
  let gecikme = 900;
  tepkiler.forEach(t => {
    sohbetZamanlayicilar.push(setTimeout(() => {
      balonEkle(t.kim, t.metin, t.kim === "sistem" ? "sistem" : "gelen");
    }, gecikme));
    gecikme += 1100;
  });

  sohbetSahne++;
  document.getElementById("sohbetSahne").textContent =
    Math.min(sohbetSahne + 1, SAHNE_SAYISI);

  sohbetZamanlayicilar.push(setTimeout(() => {
    if (sohbetSahne >= SOHBET.length) { sohbetBitir(); return; }
    grupAdiYaz(sohbetSahne);
    balonEkle("", "— yeni sohbet —", "sistem");
    sahneyiOynat(sohbetSahne, () => secenekleriGoster(sohbetSahne));
  }, gecikme + 500));
}

function sohbetBitir() {
  sohbetTemizle();

  const destekYuzde = Math.max(0, Math.min(100, Math.round(((destekPuan + 12) / 24) * 100)));
  const riskYuzde   = Math.max(0, Math.min(100, Math.round(((riskPuan + 4) / 12) * 100)));

  let baslik, metin;
  if (destekPuan >= 9) {
    baslik = "Kimse yalnız kalmadı.";
    metin = "Grupları tek başına değiştirmedin, zaten kimse yapamaz. Ama hedefteki " +
            "kişilerin o gün birinin kendilerini gördüğünü bilmesi, uzun vadede en çok " +
            "fark yaratan şey. Dikkat ettiysen bunu çoğunlukla özel mesajla yaptın: " +
            "sosyal riske girmeden destek olmak mümkün.";
  } else if (destekPuan >= 4) {
    baslik = "Bir şeyler yaptın ama her seferinde değil.";
    metin = "Bazı sohbetlerde sustun. Zorbalıkta zamanlama önemli: ilk tepki geldiği anda " +
            "gruptaki herkes diğerlerinin ne yapacağına bakar. O an kimse kıpırdamazsa " +
            "sessizlik onay hâline gelir.";
  } else if (destekPuan >= -3) {
    baslik = "Çoğunlukla izledin.";
    metin = "Hiçbir kötü şey yazmadın ve bu önemli. Ama grup sohbetlerinde tarafsızlık " +
            "diye bir yer yok: zorba, tepkisizliği onay olarak okur. Buna 'seyirci etkisi' " +
            "deniyor ve herkesin başına gelir.";
  } else {
    baslik = "Sen de bir parçası oldun.";
    metin = "Belki şaka olsun diye yazdın, belki hedef olmamak için. İkisi de anlaşılır. " +
            "Ama hedefteki kişi açısından fark yok: tek bir gülen emoji bile zorbalığa " +
            "'devam edebilirsin' sinyali verir.";
  }

  const yeniRekor = rekorYaz("sohbet", destekPuan);

  sonEkran(baslik, metin,
    yeniRekor ? "Bu şimdiye kadarki en destekleyici oynayışın." : "", false);

  document.getElementById("sonOlcer").classList.remove("gizli");
  setTimeout(() => {
    document.getElementById("olcerDestek").style.width = destekYuzde + "%";
    document.getElementById("olcerRisk").style.width   = riskYuzde + "%";
  }, 120);
}

document.getElementById("sohbetBasla").addEventListener("click", () => {
  document.getElementById("sohbetBasla").classList.add("gizli");
  sahneyiOynat(0, () => secenekleriGoster(0));
});

const SENARYOLAR = [
  {
    metin: "Sınıftan bir arkadaşının fotoğrafı, altına alay eden yazılar eklenerek " +
           "sınıf grubunda paylaşılıyor. Herkes gülen emoji atıyor.",
    secenekler: [
      { m: "Ben de gülen emoji atarım, yoksa bana da takarlar.", p: "yanlis",
        g: "Tek bir gülen emoji bile zorbalığa 'devam et' sinyali verir. Grubun onayı, " +
           "zorbalığı sürdüren en güçlü yakıttır. Korkun anlaşılır ama sessiz kalmanın da bir bedeli var." },
      { m: "Gruba hiçbir şey yazmam, ama arkadaşıma özelden 'iyi misin' derim.", p: "dogru",
        g: "İyi bir seçim. Kalabalığın önünde karşı çıkmak her zaman güvenli değildir; ama hedef olan " +
           "kişiye özelden ulaşmak yalnız olmadığını hissettirir. Araştırmalar bunun en çok işe yarayan " +
           "davranışlardan biri olduğunu gösteriyor." },
      { m: "Grupta herkese bağırır, paylaşanı rezil ederim.", p: "kismen",
        g: "Niyetin doğru ama bu yol çoğu zaman işi büyütür ve seni de hedef hâline getirir. " +
           "Daha etkilisi: içeriği kaydet, hedef olan kişiye ulaş, sonra bir yetişkine bildir." }
    ]
  },
  {
    metin: "Koridorda bir öğrencinin önü kesiliyor ve itiliyor. Etrafta birkaç kişi var " +
           "ama kimse hareket etmiyor.",
    secenekler: [
      { m: "Kimse karışmıyorsa demek ki büyük bir şey değildir, geçerim.", p: "yanlis",
        g: "Buna 'seyirci etkisi' deniyor: herkes başkasının müdahale etmesini bekler ve kimse etmez. " +
           "Kalabalık arttıkça yardım etme ihtimali azalır. Bunu bilmek bile kırmak için yeterli olabilir." },
      { m: "Araya girmem ama yüksek sesle 'hoca geliyor' derim ve hedefteki kişiyi yanıma çağırırım.", p: "dogru",
        g: "Akıllıca. Buna 'dikkat dağıtma' yöntemi deniyor. Kendini tehlikeye atmadan olayı kesersin. " +
           "Fiziksel olarak araya girmek her zaman güvenli değildir; ortamı bölmek çoğu zaman yeterlidir." },
      { m: "Hemen aralarına girip iterim.", p: "kismen",
        g: "Cesur ama riskli. Fiziksel müdahale seni de olayın bir parçası yapar ve olay büyüyebilir. " +
           "Önce ortamı bölmeyi, sonra bir yetişkine ulaşmayı dene." }
    ]
  },
  {
    metin: "Yakın arkadaşın sana 'beni sürekli rahatsız ediyorlar ama sakın kimseye söyleme' " +
           "diyor. Durumun ciddi olduğunu düşünüyorsun.",
    secenekler: [
      { m: "Söz verdim, kimseye söylemem.", p: "kismen",
        g: "Sadakatin değerli ama bazı sırlar tek başına taşınamaz. Özellikle kendine zarar verme " +
           "riski varsa, susmak arkadaşını korumaz." },
      { m: "'Bunu tek başımıza çözemeyiz' derim ve birlikte rehber öğretmene gitmeyi teklif ederim.", p: "dogru",
        g: "En iyisi bu. Arkadaşının kontrolünü elinden almadan onu yalnız bırakmamış olursun. " +
           "'Ben de geliyorum' cümlesi, bir çocuğun yardım istemesini en çok kolaylaştıran şeylerden biri." },
      { m: "Haberi olmadan ailesine anlatırım.", p: "kismen",
        g: "İyi niyetli ama arkadaşın buna ihanet olarak bakabilir ve bir daha kimseye anlatmayabilir. " +
           "Önce onunla konuş, birlikte karar verin." }
    ]
  },
  {
    metin: "Bir öğrenci her teneffüste tek başına oturuyor. Sınıftakiler onu oyunlara, gruplara, " +
           "sohbetlere hiç çağırmıyor. Kimse ona kötü bir şey söylemiyor.",
    secenekler: [
      { m: "Kimse ona kötü bir şey söylemiyorsa bu zorbalık sayılmaz.", p: "yanlis",
        g: "Sayılır. Buna 'ilişkisel zorbalık' deniyor: sistematik dışlama, görmezden gelme, gruptan " +
           "çıkarma. İz bırakmadığı için en zor fark edilen ve en çok yara açan türlerden biridir." },
      { m: "Bir gün yanına oturur, sıradan bir şey sorarım.", p: "dogru",
        g: "Büyük jestlere gerek yok. Dışlanan bir öğrenci için en önemli şey, birinin onu görünür " +
           "kılması. 'Bu sorunun cevabını biliyor musun' demek bile fark yaratır." },
      { m: "Herkese 'onu da aranıza alın' derim.", p: "kismen",
        g: "Niyet iyi ama bu onu 'acınan kişi' konumuna sokabilir. Kendin yanına gitmek, " +
           "başkalarından onu kabul etmelerini istemekten daha etkilidir." }
    ]
  },
  {
    metin: "Zorbalığa uğrayan bir arkadaşın 'zaten söylesem de kimse bir şey yapmaz' diyor.",
    secenekler: [
      { m: "Haklı olabilir, bence de boşuna uğraşmasın.", p: "yanlis",
        g: "Bu inanca 'etkililik beklentisinin düşüklüğü' deniyor ve bildirmemenin en sık " +
           "nedenlerinden biri. Onaylamak, arkadaşını umutsuzlukta yalnız bırakır." },
      { m: "'Bir kere denemeye ne dersin, ben de yanında olurum' derim.", p: "dogru",
        g: "Doğru yaklaşım. Bu inancı kırmanın yolu tartışmak değil, küçük bir adımı birlikte atmak. " +
           "Yanında birinin olması, başvurma ihtimalini belirgin biçimde artırır." },
      { m: "'Saçmalama, tabii ki yaparlar' derim.", p: "kismen",
        g: "Umut vermek iyi ama yaşadığı hayal kırıklığını yok saymak, seni de anlamayanlardan biri " +
           "yapar. Önce duygusunu kabul et, sonra adım öner." }
    ]
  }
];

let senaryoSira = 0, senaryoDogru = 0;

function senaryoBaslat() {
  senaryoSira = 0; senaryoDogru = 0;
  document.getElementById("senaryoTop").textContent = SENARYOLAR.length;
  senaryoCiz();
}

function noktalariCiz() {
  document.getElementById("senaryoNoktalar").innerHTML = SENARYOLAR.map((_, i) =>
    '<span class="nokta ' + (i < senaryoSira ? "bitti" : i === senaryoSira ? "aktif" : "") + '"></span>'
  ).join("");
}

function senaryoCiz() {
  const s = SENARYOLAR[senaryoSira];
  document.getElementById("senaryoNo").textContent = senaryoSira + 1;
  document.getElementById("senaryoMetin").textContent = s.metin;
  document.getElementById("senaryoGeri").innerHTML = "";
  document.getElementById("senaryoIleri").classList.add("gizli");
  noktalariCiz();

  const kapsayici = document.getElementById("senaryoSecenek");
  kapsayici.innerHTML = "";
  s.secenekler.forEach((secenek, i) => {
    const d = document.createElement("div");
    d.className = "secenek";
    d.style.animationDelay = (i * 70) + "ms";
    d.textContent = secenek.m;
    d.addEventListener("click", () => senaryoSec(secenek, kapsayici));
    kapsayici.appendChild(d);
  });
}

function senaryoSec(secenek, kapsayici) {

  kapsayici.querySelectorAll(".secenek").forEach(d => {
    d.style.pointerEvents = "none";
    d.style.opacity = d.textContent === secenek.m ? "1" : ".42";
    if (d.textContent === secenek.m) d.classList.add("secili");
  });
  if (secenek.p === "dogru") { senaryoDogru++; konfetiAt(18); }

  const basliklar = { dogru: "İyi seçim.", kismen: "Kısmen.", yanlis: "Burada dikkat." };
  document.getElementById("senaryoGeri").innerHTML =
    '<div class="geri-bildirim ' + secenek.p + '"><strong>' +
    basliklar[secenek.p] + "</strong> " + secenek.g + "</div>";

  const ileri = document.getElementById("senaryoIleri");
  ileri.classList.remove("gizli");
  ileri.textContent = senaryoSira === SENARYOLAR.length - 1 ? "Bitir" : "Devam";
}

document.getElementById("senaryoIleri").addEventListener("click", () => {
  senaryoSira++;
  if (senaryoSira >= SENARYOLAR.length) {
    const yeniRekor = rekorYaz("senaryo", senaryoDogru);
    sonEkran(
      senaryoDogru + " / " + SENARYOLAR.length + " en etkili seçenek",
      "Buradaki seçeneklerin hiçbiri 'kötü insan' seçeneği değildi. Fark, niyetin iyi olup " +
      "olmamasında değil; seçtiğin yolun hem hedefteki kişiyi hem de seni güvende tutup tutmamasında.",
      yeniRekor ? "🏆 Yeni rekor!" : "Rekorun: " + rekorlariOku().senaryo + " / 5",
      senaryoDogru >= 4
    );
  } else {
    senaryoCiz();
  }
});

const MITLER = [
  { c: "Zorbalığa uğrayan kişi karşılık verirse zorbalık biter.", d: false,
    a: "Çoğu durumda tam tersi olur: olay büyür ve karşılık veren kişi de ceza alabilir. " +
       "Güç dengesizliği olduğu için zorbalık kendi kendine bitmez." },
  { c: "Dışlamak, görmezden gelmek de bir zorbalık türüdür.", d: true,
    a: "Doğru. Buna ilişkisel zorbalık deniyor. Fark edilmesi zordur ama etkisi uzun sürer." },
  { c: "Zorbalığı bildiren kişi 'ispiyoncu' olur.", d: false,
    a: "Ayrım şurada: ispiyonculuk birini başını belaya sokmak için yapılır, bildirim ise " +
       "birini korumak için. Niyet farklıdır." },
  { c: "İnternette yazılanlar gerçek hayattaki zorbalık kadar etkili değildir.", d: false,
    a: "Siber zorbalık okul kapısında bitmez; eve kadar gelir ve izleyici sayısı çok daha fazladır. " +
       "Etkisi genellikle daha ağırdır." },
  { c: "Zorbalığa tanık olan kişi sessiz kalırsa hiçbir şeye karışmamış olur.", d: false,
    a: "Sessizlik tarafsız değildir. Zorba, çevresinin tepkisizliğini onay olarak okur." },
  { c: "Bir kişi yanında durduğunda, zorbalığa uğrayanın kendini toparlama ihtimali artar.", d: true,
    a: "Doğru. Tek bir destekleyici arkadaş bile uzun vadeli etkiyi azaltır. Kahraman olmana " +
       "gerek yok, sadece yanında olman yeter." },
  { c: "Zorbalık yapan kişi mutlaka güçlü ve kendine güvenen biridir.", d: false,
    a: "Her zaman değil. Bir kısmı kendi yaşadığı şiddeti başkasına aktarır. Bu davranışı mazur " +
       "göstermez ama çözümün yalnızca ceza olmaması gerektiğini gösterir." },
  { c: "Şaka olarak söylenen bir söz, karşı taraf incindiyse artık şaka değildir.", d: true,
    a: "Doğru. Ölçüt söyleyenin niyeti değil, tekrarlanması ve karşı tarafın kendini " +
       "savunamaz hissetmesidir." },
  { c: "Okulda zorbalığı yalnızca öğretmenler çözebilir, öğrencilerin yapabileceği bir şey yoktur.", d: false,
    a: "Öğrencilerin tepkisi belirleyicidir. Seyircilerin desteği çekildiğinde zorbalık çoğu " +
       "durumda kısa sürede sönümlenir." },
  { c: "Zorbalığa uğrayan biri bunu hemen birine anlatır.", d: false,
    a: "Tam tersi. Çoğu öğrenci misilleme korkusu ve etiketlenme kaygısı nedeniyle uzun süre " +
       "kimseye anlatmaz. Bu projenin çıkış noktası da bu." }
];

const MIT_SURE = 8;
let mitSira = 0, mitPuan = 0, mitSeri = 0, mitEnIyiSeri = 0, mitKilit = false;
let mitSayacID = null, mitKalan = MIT_SURE;

function mitBaslat() {
  mitSira = 0; mitPuan = 0; mitSeri = 0; mitEnIyiSeri = 0; mitKilit = false;
  MITLER.sort(() => Math.random() - 0.5);
  mitCiz();
}

function mitTabela() {
  document.getElementById("mitPuan").textContent = mitPuan;
  document.getElementById("mitSeri").textContent =
    (mitSeri >= 3 ? "🔥 " : "") + "Seri: " + mitSeri +
    (mitEnIyiSeri ? "  ·  En iyi: " + mitEnIyiSeri : "");
}

function mitSayacDurdur() { clearInterval(mitSayacID); }

function mitCiz() {
  mitKilit = false;
  const kart = document.getElementById("mitKart");
  kart.textContent = MITLER[mitSira].c;
  kart.style.animation = "none"; void kart.offsetWidth; kart.style.animation = "";
  document.getElementById("mitGeri").innerHTML = "";
  mitTabela();

  mitSayacDurdur();
  mitKalan = MIT_SURE;
  const cubuk = document.getElementById("mitSureCubuk");
  cubuk.style.transition = "none";
  cubuk.style.width = "100%";
  void cubuk.offsetWidth;
  cubuk.style.transition = "width .95s linear";
  mitSayacID = setInterval(() => {
    if (document.hidden) return;
    mitKalan--;
    cubuk.style.width = (mitKalan / MIT_SURE) * 100 + "%";
    if (mitKalan <= 0) { mitSayacDurdur(); mitCevapla(null); }
  }, 1000);
}

function mitCevapla(cevap) {
  if (mitKilit) return;
  mitKilit = true;
  mitSayacDurdur();
  const m = MITLER[mitSira];
  const dogruMu = cevap === m.d;

  if (dogruMu) {
    mitPuan++; mitSeri++;
    mitEnIyiSeri = Math.max(mitEnIyiSeri, mitSeri);
  } else {
    mitSeri = 0;
    const kart = document.getElementById("mitKart");
    kart.classList.add("sallan");
    setTimeout(() => kart.classList.remove("sallan"), 360);
  }

  const bas = cevap === null
    ? "Süre doldu. Doğrusu: " + (m.d ? "doğru. " : "yanlış. ")
    : dogruMu ? "Doğru bildin. " : "Aslında " + (m.d ? "doğru. " : "yanlış. ");
  document.getElementById("mitGeri").innerHTML =
    '<div class="geri-bildirim ' + (dogruMu ? "dogru" : "yanlis") + '"><strong>' +
    bas + "</strong>" + m.a + "</div>";
  mitTabela();

  setTimeout(() => {
    mitSira++;
    if (mitSira >= MITLER.length) {
      const yeniRekor = rekorYaz("mit", mitEnIyiSeri);
      sonEkran(
        mitPuan + " / " + MITLER.length + " doğru",
        "En uzun serin: " + mitEnIyiSeri + ". Bu cümlelerin çoğu okulda sıkça duyulur ve doğru " +
        "sanılır. Yanlış bilinen her cümle, birinin yardım istemesini biraz daha zorlaştırır.",
        yeniRekor ? "🏆 Yeni rekor!" : "En uzun serin: " + rekorlariOku().mit,
        mitPuan >= MITLER.length - 2
      );
    } else {
      mitCiz();
    }
  }, 2800);
}

document.getElementById("mitDogru").addEventListener("click", () => mitCevapla(true));
document.getElementById("mitYanlis").addEventListener("click", () => mitCevapla(false));
