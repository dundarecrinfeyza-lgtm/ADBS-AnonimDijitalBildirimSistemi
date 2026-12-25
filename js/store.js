const Store = (function () {
  const sunucuModu = CONFIG.supabaseUrl !== "" && CONFIG.supabaseAnonKey !== "";
  const ANAHTAR = "gs_bildirimler";

  async function ozet(metin) {
    const veri = new TextEncoder().encode(metin);
    const tampon = await crypto.subtle.digest("SHA-256", veri);
    return Array.from(new Uint8Array(tampon))
      .map(b => b.toString(16).padStart(2, "0")).join("");
  }

  function zamanDilimi(d) {
    const saat = d.getHours() + d.getMinutes() / 60;
    if (saat < 11) return "sabah";
    if (saat < 13.5) return "öğle arası";
    return "ders sonrası";
  }

  const KELIMELER = [
    "mavi", "yesil", "sari", "mor", "turuncu", "beyaz", "lacivert", "pembe",
    "deniz", "orman", "bulut", "yildiz", "ruzgar", "yagmur", "gunes", "kar",
    "dag", "nehir", "ada", "bahce", "kopru", "kule", "liman", "vadi",
    "kalem", "defter", "kitap", "canta", "pencere", "kapi", "masa", "anahtar",
    "kedi", "balik", "kelebek", "ceylan", "sahin", "kirpi", "tilki", "baykus",
    "sabah", "gece", "bahar", "umut", "yol", "pusula", "fener", "ayna"
  ];

  function kodUret() {
    const bayt = crypto.getRandomValues(new Uint8Array(4));
    const kelimeler = [0, 1, 2].map(i => KELIMELER[bayt[i] % KELIMELER.length]);
    return kelimeler.join("-") + "-" + (10 + (bayt[3] % 90));
  }

  function kodDuzelt(kod) {
    return kod.trim().toLowerCase().replace(/\s+/g, "-").replace(/-+/g, "-");
  }

  function adDuzelt(ad) {
    return ad.trim().toLowerCase();
  }

  function yerelOku() {
    try { return JSON.parse(localStorage.getItem(ANAHTAR)) || []; }
    catch { return []; }
  }
  function yerelYaz(liste) {
    localStorage.setItem(ANAHTAR, JSON.stringify(liste));
  }

  async function istek(yol, secenekler = {}) {
    const yanit = await fetch(CONFIG.supabaseUrl + "/rest/v1/" + yol, {
      ...secenekler,
      headers: {
        "apikey": CONFIG.supabaseAnonKey,
        "Authorization": "Bearer " + (sessionStorage.getItem("gs_token") || CONFIG.supabaseAnonKey),
        "Content-Type": "application/json",
        ...(secenekler.headers || {})
      }
    });
    if (yanit.status === 401 || yanit.status === 403) {
      if (sessionStorage.getItem("gs_token")) {
        sessionStorage.removeItem("gs_token");
        sessionStorage.removeItem("gs_giris");
        const hata = new Error("Oturum süresi doldu");
        hata.oturumBitti = true;
        throw hata;
      }
    }
    if (!yanit.ok) throw new Error("Sunucu hatası: " + yanit.status);
    const govde = await yanit.text();
    return govde ? JSON.parse(govde) : null;
  }

  return {
    sunucuModu,
    kodUret,
    kodDuzelt,
    ozet,

    async bildirimEkle(bildirim) {
      const kod = kodUret();
      const simdi = new Date();
      const kayit = {
        id: crypto.randomUUID(),
        takma_ad: bildirim.takmaAd,
        kod_ozeti: await ozet(adDuzelt(bildirim.takmaAd) + ":" + kodDuzelt(kod)),

        sinif: bildirim.sinif,
        cinsiyet: bildirim.cinsiyet,
        rol: bildirim.rol,
        turler: bildirim.turler,
        yerler: bildirim.yerler,
        kimler: bildirim.kimler,
        siklik: bildirim.siklik,
        sure: bildirim.sure,
        etkiler: bildirim.etkiler,
        bildirdi_mi: bildirim.bildirdiMi,
        bildirmeme_nedenleri: bildirim.nedenler,
        bildirim_sonucu: bildirim.sonuc || null,
        aciklama: bildirim.aciklama || null,
        acil: bildirim.acil,
        degerlendirme: bildirim.degerlendirme,
        gun: simdi.toISOString().slice(0, 10),
        zaman_dilimi: zamanDilimi(simdi),
        durum: "yeni",
        yanit: null
      };

      if (sunucuModu) {
        await istek("bildirimler", {
          method: "POST",
          body: JSON.stringify(kayit),
          headers: { "Prefer": "return=minimal" }
        });
      } else {
        const liste = yerelOku();
        liste.push(kayit);
        yerelYaz(liste);
      }
      return kod;
    },

    async bildirimSorgula(takmaAd, kod) {
      const aranan = await ozet(adDuzelt(takmaAd) + ":" + kodDuzelt(kod));
      if (sunucuModu) {

        const sonuc = await istek("rpc/bildirim_sorgula", {
          method: "POST",
          body: JSON.stringify({ p_kod_ozeti: aranan })
        });
        return (sonuc && sonuc[0]) || null;
      }
      return yerelOku().find(b => b.kod_ozeti === aranan) || null;
    },

    async bildirimleriGetir() {
      if (sunucuModu) {
        return istek("bildirimler?select=*&order=acil.desc,gun.desc");
      }
      return yerelOku().sort((a, b) =>
        (b.acil - a.acil) || b.gun.localeCompare(a.gun));
    },

    async yanitla(id, metin) {
      if (sunucuModu) {
        await istek("bildirimler?id=eq." + id, {
          method: "PATCH",
          body: JSON.stringify({ yanit: metin, durum: "yanitlandi" }),
          headers: { "Prefer": "return=minimal" }
        });
      } else {
        const liste = yerelOku();
        const k = liste.find(b => b.id === id);
        if (k) { k.yanit = metin; k.durum = "yanitlandi"; yerelYaz(liste); }
      }
    },

    async bildirimSil(id) {
      if (sunucuModu) {
        await istek("bildirimler?id=eq." + id, { method: "DELETE" });
      } else {
        yerelYaz(yerelOku().filter(b => b.id !== id));
      }
    },

    async girisYap(eposta, parola) {
      if (!sunucuModu) {
        if (parola === CONFIG.demoPanelParolasi) {
          sessionStorage.setItem("gs_giris", "1");
          return true;
        }
        return false;
      }
      const yanit = await fetch(
        CONFIG.supabaseUrl + "/auth/v1/token?grant_type=password", {
          method: "POST",
          headers: { "apikey": CONFIG.supabaseAnonKey, "Content-Type": "application/json" },
          body: JSON.stringify({ email: eposta, password: parola })
        });
      if (!yanit.ok) return false;
      const veri = await yanit.json();
      sessionStorage.setItem("gs_token", veri.access_token);
      sessionStorage.setItem("gs_giris", "1");
      return true;
    },

    girisVarMi() { return sessionStorage.getItem("gs_giris") === "1"; },
    cikisYap() { sessionStorage.removeItem("gs_giris"); sessionStorage.removeItem("gs_token"); }
  };
})();
