const girisKart = document.getElementById("girisKart");
const panel = document.getElementById("panel");
let bildirimler = [];

function kacirmadanYaz(metin) {

  const d = document.createElement("div");
  d.textContent = metin;
  return d.innerHTML;
}

document.getElementById("giris").addEventListener("click", async () => {
  const durum = document.getElementById("girisDurum");
  durum.textContent = "Kontrol ediliyor...";
  const basarili = await Store.girisYap(
    document.getElementById("eposta").value.trim(),
    document.getElementById("parola").value
  );
  if (basarili) { durum.textContent = ""; paneliAc(); }
  else { durum.textContent = "E-posta veya parola hatalı."; }
});

document.getElementById("cikis").addEventListener("click", () => {
  Store.cikisYap();
  location.reload();
});

async function paneliAc() {
  girisKart.classList.add("gizli");
  panel.classList.remove("gizli");
  document.getElementById("kDeger").textContent = CONFIG.enKucukGrup;
  try {
    bildirimler = await Store.bildirimleriGetir();
    listeyiCiz();
    iklimiCiz();
  } catch (hata) {
    if (hata.oturumBitti) {
      girisiGoster("Oturum süresi doldu. Bildirimler yerinde duruyor, yeniden giriş yap.");
    } else {
      document.getElementById("liste").innerHTML =
        '<div class="acil-kutu"><strong>Bildirimler yüklenemedi.</strong> ' +
        kacirmadanYaz(hata.message) +
        " Bu bir bağlantı sorunudur; veriler veri tabanında durmaya devam eder.</div>";
    }
  }
}

function girisiGoster(mesaj) {
  Store.cikisYap();
  panel.classList.add("gizli");
  girisKart.classList.remove("gizli");
  const durum = document.getElementById("girisDurum");
  durum.textContent = mesaj || "";
  durum.style.color = "var(--kirmizi)";
}

if (Store.girisVarMi()) paneliAc();

const sekmeB = document.getElementById("sekmeBildirim");
const sekmeI = document.getElementById("sekmeIklim");
sekmeB.addEventListener("click", () => sekmeDegistir(true));
sekmeI.addEventListener("click", () => sekmeDegistir(false));

function sekmeDegistir(bildirimAktif) {
  sekmeB.classList.toggle("etkin", bildirimAktif);
  sekmeB.classList.toggle("ikincil", !bildirimAktif);
  sekmeI.classList.toggle("etkin", !bildirimAktif);
  sekmeI.classList.toggle("ikincil", bildirimAktif);
  document.getElementById("bildirimSekmesi").classList.toggle("gizli", !bildirimAktif);
  document.getElementById("iklimSekmesi").classList.toggle("gizli", bildirimAktif);
}

function listeyiCiz() {
  const liste = document.getElementById("liste");
  const acilSayisi = bildirimler.filter(b => b.acil).length;
  const bekleyen = bildirimler.filter(b => b.durum !== "yanitlandi").length;

  document.getElementById("ozet").textContent =
    "Toplam " + bildirimler.length + " bildirim · " +
    acilSayisi + " acil · " + bekleyen + " yanıt bekliyor";

  if (bildirimler.length === 0) {
    liste.innerHTML = '<p class="ipucu">Henüz bildirim yok.</p>';
    return;
  }

  liste.innerHTML = bildirimler.map(b => {

    const durumRozeti =
      '<span class="rozet ' + (b.durum === "yanitlandi" ? "yanitlandi" : "yeni") + '">' +
      (b.durum === "yanitlandi" ? "Yanıtlandı" : "Yeni") + "</span>";
    const rozet = (b.acil ? '<span class="rozet acil">ACİL</span> ' : "") + durumRozeti;

    const puanlar = b.degerlendirme
      ? Object.entries(b.degerlendirme).filter(([, v]) => v !== null)
          .map(([k, v]) => k + ": " + v).join(" · ")
      : "";

    return '<div class="kart" style="background:#fbfcfd">' +
      "<p><strong>" + kacirmadanYaz(b.takma_ad) + "</strong> " + rozet + "<br>" +
      '<span class="ipucu">' + b.gun + " · " + b.zaman_dilimi + "</span></p>" +
      (b.acil ? '<div class="acil-kutu">Bu bildirimde zarar verme riski belirtilmiştir. ' +
                "Okul kriz protokolü uyarınca gecikmeksizin ele alınmalıdır.</div>" : "") +
      "<p><strong>Sınıf düzeyi:</strong> " + kacirmadanYaz(b.sinif || "belirtilmedi") + " · " +
      "<strong>Cinsiyet:</strong> " + kacirmadanYaz(b.cinsiyet || "belirtilmedi") + "<br>" +
      "<strong>Durumla ilişkisi:</strong> " + kacirmadanYaz(b.rol || "belirtilmedi") + "</p>" +
      "<p><strong>Tür:</strong> " + kacirmadanYaz(b.turler.join(", ")) + "<br>" +
      "<strong>Yer:</strong> " + kacirmadanYaz((b.yerler || []).join(", ") || "belirtilmedi") + "<br>" +
      "<strong>Kim:</strong> " + kacirmadanYaz((b.kimler || []).join(", ") || "belirtilmedi") + "<br>" +
      "<strong>Sıklık:</strong> " + kacirmadanYaz(b.siklik) + " · " +
      "<strong>Süre:</strong> " + kacirmadanYaz(b.sure || "belirtilmedi") + "<br>" +
      "<strong>Daha önce bildirdi mi:</strong> " + kacirmadanYaz(b.bildirdi_mi) +
      (b.bildirim_sonucu ? " → " + kacirmadanYaz(b.bildirim_sonucu) : "") + "</p>" +
      ((b.etkiler || []).length
        ? "<p><strong>Etkileri:</strong> " + kacirmadanYaz(b.etkiler.join(", ")) + "</p>" : "") +
      ((b.bildirmeme_nedenleri || []).length
        ? "<p><strong>Bildirmeme nedenleri:</strong> " +
          kacirmadanYaz(b.bildirmeme_nedenleri.join(", ")) + "</p>" : "") +
      (b.aciklama
        ? '<p><strong>Öğrencinin anlattıkları:</strong></p><div class="onam-metni">' +
          kacirmadanYaz(b.aciklama) + "</div>" : "") +
      (puanlar ? '<p class="ipucu">Değerlendirme &mdash; ' + puanlar + "</p>" : "") +
      "<h3>Yanıt</h3>" +
      (b.yanit ? '<div class="onam-metni">' + kacirmadanYaz(b.yanit) + "</div>" : "") +
      '<textarea data-id="' + b.id + '" placeholder="' +
        (b.yanit ? "Yanıtı güncelle" : "Takma ada yazılacak yanıt") + '"></textarea>' +
      '<p></p><div class="dugme-sirasi">' +
        '<button data-yanitla="' + b.id + '">Yanıtı Kaydet</button>' +
        '<button class="tehlike sag" data-sil="' + b.id + '">Bildirimi Sil</button>' +
      "</div>" +
      '<div class="silme-onay gizli" data-onay="' + b.id + '">' +
        "<strong>Bu bildirim kalıcı olarak silinecek.</strong> Geri alınamaz. " +
        "Öğrencinin erişim koduyla yanıt sorgulaması da artık çalışmayacak." +
        '<div class="dugme-sirasi">' +
          '<button class="tehlike" data-silonayla="' + b.id + '">Evet, sil</button>' +
          '<button class="ikincil" data-siliptal="' + b.id + '">Vazgeç</button>' +
        "</div>" +
      "</div>" +
      "</div>";
  }).join("");

  const onayKutusu = id => liste.querySelector('.silme-onay[data-onay="' + id + '"]');

  liste.querySelectorAll("button[data-sil]").forEach(dugme => {
    dugme.addEventListener("click", () => {
      liste.querySelectorAll(".silme-onay").forEach(k => k.classList.add("gizli"));
      onayKutusu(dugme.getAttribute("data-sil")).classList.remove("gizli");
    });
  });

  liste.querySelectorAll("button[data-siliptal]").forEach(dugme => {
    dugme.addEventListener("click", () =>
      onayKutusu(dugme.getAttribute("data-siliptal")).classList.add("gizli"));
  });

  liste.querySelectorAll("button[data-silonayla]").forEach(dugme => {
    dugme.addEventListener("click", async () => {
      dugme.disabled = true;
      dugme.textContent = "Siliniyor...";
      await Store.bildirimSil(dugme.getAttribute("data-silonayla"));
      bildirimler = await Store.bildirimleriGetir();
      listeyiCiz();
      iklimiCiz();
    });
  });

  liste.querySelectorAll("button[data-yanitla]").forEach(dugme => {
    dugme.addEventListener("click", async () => {
      const id = dugme.getAttribute("data-yanitla");
      const alan = liste.querySelector('textarea[data-id="' + id + '"]');
      const metin = alan.value.trim();
      if (metin.length < 5) { alan.focus(); return; }
      dugme.disabled = true;
      dugme.textContent = "Kaydediliyor...";
      try {
        await Store.yanitla(id, metin);
        bildirimler = await Store.bildirimleriGetir();
        listeyiCiz();
      } catch (hata) {
        if (hata.oturumBitti) { girisiGoster("Oturum süresi doldu. Yanıtın kaydedilmedi, yeniden giriş yapıp tekrar dene."); return; }
        dugme.disabled = false;
        dugme.textContent = "Yanıtı Kaydet";
        alan.insertAdjacentHTML("afterend",
          '<p class="ipucu" style="color:var(--kirmizi)">Kaydedilemedi: ' + kacirmadanYaz(hata.message) + "</p>");
      }
    });
  });
}

function bastir(sayi) {
  if (sayi === 0) return "0";
  return sayi < CONFIG.enKucukGrup ? "&lt;" + CONFIG.enKucukGrup : String(sayi);
}

function tabloCiz(hedefId, baslik, sayimlar) {
  const satirlar = Object.entries(sayimlar)
    .sort((a, b) => b[1] - a[1])
    .map(([ad, n]) =>
      "<tr><td>" + kacirmadanYaz(ad) + '</td><td class="sayi">' + bastir(n) + "</td></tr>")
    .join("");
  document.getElementById(hedefId).innerHTML = satirlar
    ? "<table><tr><th>" + baslik + '</th><th class="sayi">Bildirim sayısı</th></tr>' +
      satirlar + "</table>"
    : '<p class="ipucu">Veri yok.</p>';
}

function sayimYap(alanAdi) {
  const sayim = {};
  bildirimler.forEach(b => {
    const deger = b[alanAdi];
    (Array.isArray(deger) ? deger : [deger]).forEach(d => {
      if (d) sayim[d] = (sayim[d] || 0) + 1;
    });
  });
  return sayim;
}

function iklimiCiz() {
  tabloCiz("iklimTur",   "Zorbalık türü",      sayimYap("turler"));
  tabloCiz("iklimYer",   "Yer",                sayimYap("yerler"));
  tabloCiz("iklimSinif", "Sınıf düzeyi",       sayimYap("sinif"));
  tabloCiz("iklimSure",  "Ne zamandır sürüyor", sayimYap("sure"));
  tabloCiz("iklimEtki",  "Bildirilen etki",    sayimYap("etkiler"));
  tabloCiz("iklimZaman", "Zaman dilimi",       sayimYap("zaman_dilimi"));
  tabloCiz("iklimNeden", "Bildirmeme nedeni",  sayimYap("bildirmeme_nedenleri"));

  const toplam = {}, adet = {};
  bildirimler.forEach(b => {
    Object.entries(b.degerlendirme || {}).forEach(([k, v]) => {
      if (v !== null && v !== undefined) {
        toplam[k] = (toplam[k] || 0) + v;
        adet[k] = (adet[k] || 0) + 1;
      }
    });
  });
  const adlar = {
    guven: "Bu uygulama bana güven verdi",
    kimlik: "Kimliğimin korunduğuna inanıyorum",
    kolaylik: "Uygulamayı kullanmak kolaydı",
    anlasilir: "Sorular anlaşılırdı",
    tekrar: "Gerekirse yeniden kullanırım",
    yuzyuze: "Yüz yüzeye göre bu yolu tercih ederim",
    tavsiye: "Bir arkadaşıma önerirdim",
    rahat: "Anlatırken kendimi rahat hissettim"
  };
  const satirlar = Object.keys(adlar).map(k => {
    const n = adet[k] || 0;
    const ort = n >= CONFIG.enKucukGrup ? (toplam[k] / n).toFixed(2) : "&lt;" + CONFIG.enKucukGrup + " yanıt";
    return "<tr><td>" + adlar[k] + '</td><td class="sayi">' + ort +
           '</td><td class="sayi">' + bastir(n) + "</td></tr>";
  }).join("");
  document.getElementById("iklimPuan").innerHTML =
    '<table><tr><th>Madde</th><th class="sayi">Ortalama (1-5)</th><th class="sayi">n</th></tr>' +
    satirlar + "</table>";
}
