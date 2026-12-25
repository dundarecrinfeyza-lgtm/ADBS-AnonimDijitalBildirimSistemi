const SINIF    = ["Hazırlık sınıfı", "9. sınıf", "10. sınıf", "11. sınıf", "12. sınıf"];
const CINSIYET = ["Kadın", "Erkek", "Belirtmek istemiyorum"];

const ROL = [
  "Bu benim başıma geliyor",
  "Bir arkadaşımın başına geliyor, ben tanık oldum",
  "Hem bana hem başkalarına oluyor",
  "Emin değilim, sadece anlatmak istedim"
];

const TURLER = [
  "Beden, kilo veya dış görünüş üzerinden alay (body shaming)",
  "Sözlü sataşma, lakap takma, aşağılama",
  "Fiziksel şiddet (itme, vurma, çelme takma)",
  "Gruptan dışlama, görmezden gelme, dedikodu yayma",
  "İnternet veya grup sohbetinde hedef gösterme (siber zorbalık)",
  "İzinsiz fotoğraf veya video çekilip paylaşılması",
  "Tehdit, korkutma, şantaj",
  "Para veya eşya alma, eşyaya zarar verme",
  "Cinsel içerikli söz veya davranış",
  "Kimlik üzerinden hedef alma (dil, memleket, inanç, engel durumu)",
  "Diğer"
];

const YERLER = [
  "Sınıf içi", "Koridor veya merdiven", "Tuvalet", "Okul bahçesi",
  "Kantin veya yemekhane", "Spor salonu, soyunma odası",
  "Servis veya okul yolu", "İnternet, telefon, grup sohbeti",
  "Emin değilim, yeri değişiyor"
];

const KIMLER = [
  "Aynı sınıftan bir kişi", "Aynı sınıftan bir grup",
  "Üst sınıftan biri veya bir grup", "Alt sınıftan biri",
  "Okul dışından biri", "Kim olduğunu bilmiyorum"
];

const SIKLIK = ["Bir kez oldu", "Ara sıra oluyor", "Haftada birkaç kez", "Neredeyse her gün"];

const SURE = ["Yeni başladı", "Birkaç haftadır", "Birkaç aydır", "Bir yıldan uzun süredir"];

const ETKILER = [
  "Okula gelmek istemiyorum",
  "Derslere odaklanamıyorum",
  "Uykum veya iştahım bozuldu",
  "Kendimi yalnız hissediyorum",
  "Sürekli tedirgin geziyorum",
  "Kendime güvenim azaldı",
  "Belirgin bir etkisi yok"
];

const BILDIRDI = [
  "Evet, bir öğretmene veya rehber öğretmene söyledim",
  "Evet, aileme söyledim",
  "Hayır, kimseye söylemedim"
];

const NEDENLER = [
  "Misilleme göreceğimi düşündüm",
  "Arkadaşlarımın beni olumsuz etiketlemesinden çekindim",
  "Söylesem de bir şey değişmeyeceğini düşündüm",
  "Bana inanılmayacağını düşündüm",
  "Kime ve nasıl söyleyeceğimi bilmiyordum",
  "Olayın büyümesinden korktum",
  "Ailemin üzüleceğini veya kızacağını düşündüm",
  "Kendi suçum olduğunu düşündüm"
];

const SONUCLAR = [
  "Durum düzeldi", "Bir süre düzeldi, sonra tekrar başladı",
  "Hiçbir şey değişmedi", "Durum daha da kötüleşti"
];

const DEGERLENDIRME = [
  ["guven",     "Bu uygulama bana güven verdi"],
  ["kimlik",    "Kimliğimin korunduğuna inanıyorum"],
  ["kolaylik",  "Uygulamayı kullanmak kolaydı"],
  ["anlasilir", "Sorular anlaşılırdı"],
  ["tekrar",    "Gerekirse yeniden kullanırım"],
  ["yuzyuze",   "Yüz yüze anlatmaya göre bu yolu tercih ederim"],
  ["tavsiye",   "Bu uygulamayı bir arkadaşıma önerirdim"],
  ["rahat",     "Anlatırken kendimi rahat hissettim"]
];

function kutulariOlustur(kapsayiciId, secenekler, tip, ad) {
  const kapsayici = document.getElementById(kapsayiciId);
  secenekler.forEach((metin, i) => {
    const etiket = document.createElement("label");
    etiket.className = "secenek";
    etiket.style.animationDelay = (i * 35) + "ms";
    etiket.innerHTML = '<input type="' + tip + '" name="' + ad + '" value="' + i + '"><span>' + metin + "</span>";

    etiket.addEventListener("pointerdown", olay => {
      const h = document.createElement("span");
      h.className = "halka";
      const kutu = etiket.getBoundingClientRect();
      h.style.left = (olay.clientX - kutu.left - 60) + "px";
      h.style.top  = (olay.clientY - kutu.top  - 60) + "px";
      etiket.appendChild(h);
      setTimeout(() => h.remove(), 560);
    });
    kapsayici.appendChild(etiket);
  });
  kapsayici.addEventListener("change", () => {
    kapsayici.querySelectorAll(".secenek").forEach(s =>
      s.classList.toggle("secili", s.querySelector("input").checked));
  });
}

function olcekOlustur() {
  const kapsayici = document.getElementById("degerlendirme");
  DEGERLENDIRME.forEach(([ad, metin], i) => {
    const blok = document.createElement("div");
    blok.style.marginBottom = "20px";
    blok.style.animation = "yukariGel .34s " + (i * 45) + "ms both";
    let puanlar = "";
    for (let p = 1; p <= 5; p++) {
      puanlar += '<label><input type="radio" name="d_' + ad + '" value="' + p + '">' + p + "</label>";
    }
    blok.innerHTML = "<div><strong>" + metin + "</strong></div>" +
      '<div class="olcek">' + puanlar + "</div>" +
      '<div class="olcek-uc"><span>Hiç katılmıyorum</span><span>Tamamen katılıyorum</span></div>';
    blok.addEventListener("change", () => {
      blok.querySelectorAll(".olcek label").forEach(l =>
        l.classList.toggle("secili", l.querySelector("input").checked));
    });
    kapsayici.appendChild(blok);
  });
}

function secilenler(ad, kaynak) {
  return Array.from(document.querySelectorAll('input[name="' + ad + '"]:checked'))
    .map(g => kaynak[Number(g.value)]);
}
function tekSecim(ad, kaynak) {
  const s = document.querySelector('input[name="' + ad + '"]:checked');
  return s ? kaynak[Number(s.value)] : null;
}

kutulariOlustur("sinif",      SINIF,    "radio",    "sinif");
kutulariOlustur("cinsiyet",   CINSIYET, "radio",    "cins");
kutulariOlustur("rol",        ROL,      "radio",    "rol");
kutulariOlustur("turler",     TURLER,   "checkbox", "tur");
kutulariOlustur("yerler",     YERLER,   "checkbox", "yer");
kutulariOlustur("kimler",     KIMLER,   "checkbox", "kim");
kutulariOlustur("siklik",     SIKLIK,   "radio",    "sik");
kutulariOlustur("sure",       SURE,     "radio",    "sur");
kutulariOlustur("etkiler",    ETKILER,  "checkbox", "etk");
kutulariOlustur("bildirdiMi", BILDIRDI, "radio",    "bil");
kutulariOlustur("nedenler",   NEDENLER, "checkbox", "ned");
kutulariOlustur("sonuclar",   SONUCLAR, "radio",    "snc");
olcekOlustur();

const SON_SORU = 12;
let adim = 0;

const adimlar = document.querySelectorAll(".adim");
const ilerlemeSarma = document.getElementById("ilerlemeSarma");
const cubuk = document.getElementById("ilerlemeCubuk");
const ilerlemeYazi = document.getElementById("ilerlemeYazi");

function adimGoster(no, yon) {
  adimlar.forEach(s => {
    const bu = Number(s.dataset.adim) === no;
    s.classList.toggle("gizli", !bu);
    if (bu) {
      s.style.animation = "none";
      void s.offsetWidth;
      s.style.animation = (yon === "geri" ? "soldanGel" : "sagdanGel") +
                          " .36s cubic-bezier(.16,.84,.32,1) both";
    }
  });
  adim = no;

  const sorudayiz = no >= 1 && no <= SON_SORU + 1;
  ilerlemeSarma.classList.toggle("gizli", !sorudayiz);
  if (sorudayiz) {
    cubuk.style.width = Math.round((Math.min(no, SON_SORU + 1) / (SON_SORU + 1)) * 100) + "%";
    ilerlemeYazi.textContent = no > SON_SORU
      ? "Son adım: gözden geçir"
      : "Adım " + no + " / " + SON_SORU;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function adimGecerliMi(no) {
  const uyar = (mesaj, odakId) => {
    const alan = document.querySelector('.adim[data-adim="' + no + '"] .ipucu');
    if (alan) { alan.textContent = mesaj; alan.style.color = "var(--kirmizi)"; }
    if (odakId) document.getElementById(odakId).focus();
    const kart = document.querySelector('.adim[data-adim="' + no + '"] .kart');
    kart.style.animation = "titre .35s";
    setTimeout(() => kart.style.animation = "", 360);
    return false;
  };
  const secili = ad => !!document.querySelector('input[name="' + ad + '"]:checked');

  if (no === 1 && document.getElementById("takmaAd").value.trim().length < 3)
    return uyar("En az 3 harfli bir takma ad yaz.", "takmaAd");
  if (no === 2 && !(secili("sinif") && secili("cins")))
    return uyar("Her iki soruyu da işaretle.");
  if (no === 3 && !secili("rol"))  return uyar("Bir seçenek işaretle.");
  if (no === 4 && !secili("tur"))  return uyar("En az bir seçenek işaretle.");
  if (no === 5 && !secili("yer"))  return uyar("En az bir seçenek işaretle. Emin değilsen son seçeneği kullan.");
  if (no === 6 && !secili("kim"))  return uyar("En az bir seçenek işaretle. Bilmiyorsan son seçeneği kullan.");
  if (no === 7 && !(secili("sik") && secili("sur")))
    return uyar("Her iki soruyu da işaretle.");
  if (no === 8 && !secili("etk"))  return uyar("En az bir seçenek işaretle. Etkilenmediysen son seçeneği kullan.");

  if (no === 9) {
    if (!secili("bil")) return uyar("Bir seçenek işaretle.");
    const hayir = Number(document.querySelector('input[name="bil"]:checked').value) === 2;
    if (hayir && !secili("ned")) return uyar("Anlatmana engel olanı en az bir seçenekle işaretle.");
    if (!hayir && !secili("snc")) return uyar("Anlattıktan sonra ne olduğunu işaretle.");
  }

  if (no === 12) {
    const eksik = DEGERLENDIRME.filter(([ad]) => !secili("d_" + ad));
    if (eksik.length) {
      const ilk = document.querySelector('input[name="d_' + eksik[0][0] + '"]');
      if (ilk) ilk.closest("div").scrollIntoView({ behavior: "smooth", block: "center" });
      return uyar(eksik.length + " madde boş kaldı. Hepsini 1-5 arası puanla.");
    }
  }
  return true;
}

document.querySelectorAll("[data-ileri]").forEach(d => d.addEventListener("click", () => {
  if (!adimGecerliMi(adim)) return;
  if (adim === SON_SORU) ozetiYaz();
  adimGoster(adim + 1, "ileri");
}));
document.querySelectorAll("[data-geri]").forEach(d => d.addEventListener("click", () => {
  adimGoster(adim - 1, "geri");
}));

const onam1 = document.getElementById("onam1");
const onam2 = document.getElementById("onam2");
const basla = document.getElementById("basla");

function onamDurumu() {
  basla.disabled = !(onam1.checked && onam2.checked);
  document.getElementById("onamIpucu").textContent = basla.disabled
    ? "Devam etmek için iki kutuyu da işaretle." : "";
}
onam1.addEventListener("change", onamDurumu);
onam2.addEventListener("change", onamDurumu);
basla.addEventListener("click", () => adimGoster(1, "ileri"));

document.getElementById("bildirdiMi").addEventListener("change", e => {
  const hayir = Number(e.target.value) === 2;
  document.getElementById("nedenBolumu").classList.toggle("gizli", !hayir);
  document.getElementById("sonucBolumu").classList.toggle("gizli", hayir);
});

document.getElementById("acil").addEventListener("change", e => {
  document.getElementById("acilBilgi").classList.toggle("gizli", !e.target.checked);
});

document.getElementById("aciklama").addEventListener("input", e => {
  document.getElementById("sayac").textContent = e.target.value.length;
});

document.getElementById("takmaAd").addEventListener("input", e => {
  const deger = e.target.value.trim();
  const uyari = document.getElementById("takmaAdUyari");
  uyari.style.color = "";
  uyari.textContent = /^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+ [A-ZÇĞİÖŞÜ][a-zçğıöşü]+$/.test(deger)
    ? "Bu bir ad soyad gibi duruyor. Gerçek adını yazma." : "";
});

function ozetiYaz() {
  const satir = (baslik, deger) => deger && deger.length
    ? "<p><strong>" + baslik + ":</strong> " +
      (Array.isArray(deger) ? deger.join(", ") : deger) + "</p>" : "";
  const aciklama = document.getElementById("aciklama").value.trim();

  document.getElementById("ozetKutu").innerHTML =
    '<div class="onam-metni">' +
    satir("Takma adın", document.getElementById("takmaAd").value.trim()) +
    satir("Sınıf", tekSecim("sinif", SINIF)) +
    satir("Cinsiyet", tekSecim("cins", CINSIYET)) +
    satir("Durumla ilişkin", tekSecim("rol", ROL)) +
    satir("Yaşananlar", secilenler("tur", TURLER)) +
    satir("Nerede", secilenler("yer", YERLER)) +
    satir("Kim", secilenler("kim", KIMLER)) +
    satir("Sıklık", tekSecim("sik", SIKLIK)) +
    satir("Süre", tekSecim("sur", SURE)) +
    satir("Etkileri", secilenler("etk", ETKILER)) +
    satir("Daha önce anlattın mı", tekSecim("bil", BILDIRDI)) +
    satir("Engeller", secilenler("ned", NEDENLER)) +
    satir("Anlattıktan sonra", tekSecim("snc", SONUCLAR)) +
    (aciklama ? "<p><strong>Yazdıkların:</strong> " + aciklama + "</p>" : "") +
    (document.getElementById("acil").checked
      ? "<p><strong>Acil durum işaretlendi.</strong></p>" : "") +
    "</div>";
}

document.getElementById("anket").addEventListener("submit", async e => {
  e.preventDefault();
  const gonder = document.getElementById("gonder");
  const uyari = document.getElementById("gonderUyari");

  const degerlendirme = {};
  DEGERLENDIRME.forEach(([ad]) => {
    const s = document.querySelector('input[name="d_' + ad + '"]:checked');
    degerlendirme[ad] = s ? Number(s.value) : null;
  });

  gonder.disabled = true;
  uyari.style.color = "";
  uyari.textContent = "Gönderiliyor...";

  try {
    const kod = await Store.bildirimEkle({
      takmaAd:    document.getElementById("takmaAd").value.trim(),
      sinif:      tekSecim("sinif", SINIF),
      cinsiyet:   tekSecim("cins", CINSIYET),
      rol:        tekSecim("rol", ROL),
      turler:     secilenler("tur", TURLER),
      yerler:     secilenler("yer", YERLER),
      kimler:     secilenler("kim", KIMLER),
      siklik:     tekSecim("sik", SIKLIK),
      sure:       tekSecim("sur", SURE),
      etkiler:    secilenler("etk", ETKILER),
      bildirdiMi: tekSecim("bil", BILDIRDI),
      nedenler:   secilenler("ned", NEDENLER),
      sonuc:      tekSecim("snc", SONUCLAR),
      aciklama:   document.getElementById("aciklama").value.trim(),
      acil:       document.getElementById("acil").checked,
      degerlendirme: degerlendirme
    });

    const takmaAd = document.getElementById("takmaAd").value.trim();
    document.getElementById("kodAlani").textContent = kod;
    document.getElementById("takmaGoster").textContent = takmaAd;

    document.getElementById("kopyala").addEventListener("click", async () => {
      const metin = "Takma ad: " + takmaAd + "\nErişim kodu: " + kod;
      const durum = document.getElementById("kopyaDurum");
      try {
        await navigator.clipboard.writeText(metin);
        durum.textContent = "Kopyalandı. Yine de bir yere not etmen iyi olur.";
      } catch {
        durum.textContent = "Kopyalanamadı. Lütfen elle not al.";
      }
    });

    adimGoster(14, "ileri");
  } catch (hata) {
    uyari.style.color = "var(--kirmizi)";
    uyari.textContent = "Gönderilemedi: " + hata.message + " Yeniden dene.";
    gonder.disabled = false;
  }
});
