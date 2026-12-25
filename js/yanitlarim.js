const durum = document.getElementById("durum");

document.getElementById("sorgula").addEventListener("click", async () => {
  const takmaAd = document.getElementById("takmaAd").value.trim();
  const kod = Store.kodDuzelt(document.getElementById("kod").value);

  if (!takmaAd || !kod) {
    durum.textContent = "Takma adını ve erişim kodunu gir.";
    return;
  }

  durum.textContent = "Sorgulanıyor...";
  try {
    const kayit = await Store.bildirimSorgula(takmaAd, kod);

    if (!kayit) {

      durum.textContent = "Bu takma ad ve kod ile bir kayıt bulunamadı. " +
        "Kelimeleri ve aradaki tireleri kontrol edip yeniden dene.";
      document.getElementById("sonucKart").classList.add("gizli");
      return;
    }

    durum.textContent = "";
    document.getElementById("sTakma").textContent = kayit.takma_ad;
    document.getElementById("sGun").textContent = kayit.gun;
    document.getElementById("sDurum").textContent =
      kayit.durum === "yanitlandi" ? "Yanıtlandı" : "Rehberlik servisine iletildi, henüz yanıtlanmadı";

    const yanitAlani = document.getElementById("sYanit");
    if (kayit.yanit) {
      yanitAlani.className = "onam-metni";
      yanitAlani.textContent = kayit.yanit;
    } else {
      yanitAlani.className = "uyari";
      yanitAlani.textContent = "Henüz bir yanıt yazılmadı. Birkaç gün sonra yeniden bakabilirsin. " +
        "Durumun acilse okul rehberlik servisine doğrudan başvur ya da ALO 183 Sosyal Destek Hattı'nı ara.";
    }
    document.getElementById("sonucKart").classList.remove("gizli");
  } catch (hata) {
    durum.textContent = "Sorgulanamadı: " + hata.message;
  }
});
