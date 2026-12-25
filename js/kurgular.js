const KURGULAR = [

{ grup: "10-B Sınıf Grubu",
  sahne: [
    { kim: "sistem", metin: "Kuzey gruba bir fotoğraf gönderdi" },
    { kim: "Kuzey", metin: "beden dersinde deniz'i çeken oldu mu 😭" },
    { kim: "Kuzey", gorsel: true },
    { kim: "Ada", metin: "😂😂😂😂" },
    { kim: "Mert", metin: "kaydedin bunu silinmeden" }
  ],
  soru: "Ne yazacaksın?",
  secenekler: [
    { m: "😂 at, sen de gül", yaz: "😂", ozel: false, destek: -2, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"bu komik değil, silin\"", yaz: "bu komik değil, silin", ozel: false, destek: 2, risk: 2 },
    { m: "Deniz'e özelden: \"iyi misin?\"", yaz: "iyi misin?", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Kuzey", metin: "ya şaka yapıyoruz abartmayın" } ] },

{ grup: "9-A Sınıf Grubu",
  sahne: [
    { kim: "Poyraz", metin: "yeni gelen çocuk bugün tahtaya kalktı" },
    { kim: "Poyraz", metin: "konuşmasını taklit edeyim mi 😂" },
    { kim: "Eylül", metin: "yapp yapp" },
    { kim: "Poyraz", metin: "\"hocam ben bunu bilmiyoom\" 😂😂" }
  ],
  soru: "Yeni gelen öğrencinin aksanıyla dalga geçiliyor.",
  secenekler: [
    { m: "\"😂 aynen öyle diyor\"", yaz: "😂 aynen öyle diyor", ozel: false, destek: -2, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"çocuk daha 2 haftalık ya, bırakın\"", yaz: "çocuk daha 2 haftalık ya bırakın", ozel: false, destek: 2, risk: 2 },
    { m: "Ona özelden: \"yarın teneffüste bize gel\"", yaz: "yarın teneffüste bize gel", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Eylül", metin: "alınmaz o, iyi çocuk" } ] },

{ grup: "11-C Sınıf Grubu",
  sahne: [
    { kim: "sistem", metin: "Mert bir anket başlattı" },
    { kim: "Mert", metin: "sınıfın en çirkini kim? anonim oylama 👇" },
    { kim: "Ada", metin: "ayyy kötü olmasın ama oy verdim" },
    { kim: "sistem", metin: "6 kişi oy kullandı" }
  ],
  soru: "Anket açıldı ve oylar gelmeye başladı.",
  secenekler: [
    { m: "Oy ver, kimse görmüyor nasılsa", yaz: "oyumu verdim 😂", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yapma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"bu anketi kapat Mert\"", yaz: "bu anketi kapat mert", ozel: false, destek: 2, risk: 2 },
    { m: "Ekran görüntüsünü rehber öğretmene gönder", yaz: "[ekran görüntüsü rehberliğe iletildi]", ozel: true, destek: 3, risk: 1 }
  ],
  tepki: [ { kim: "Mert", metin: "anonim ya kimse bilmeyecek sakin" } ] },

{ grup: "10-B Sınıf Grubu",
  sahne: [
    { kim: "Ege", metin: "matematik notları asıldı" },
    { kim: "Ege", metin: "irmak yine 30 almış 💀" },
    { kim: "Can", metin: "her sınavda aynı ya" },
    { kim: "Ege", metin: "bu sınıfın ortalamasını tek başına düşürüyor" }
  ],
  soru: "Birinin notu grupta konuşuluyor.",
  secenekler: [
    { m: "\"gerçekten ya 😂\"", yaz: "gerçekten ya 😂", ozel: false, destek: -2, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"kimsenin notu sizi ilgilendirmez\"", yaz: "kimsenin notu sizi ilgilendirmez", ozel: false, destek: 2, risk: 2 },
    { m: "Irmak'a özelden: \"istersen matematiğe birlikte çalışalım\"", yaz: "istersen matematiğe birlikte çalışalım", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Can", metin: "ya biz şaka yapıyoruz" } ] },

{ grup: "9-D Sınıf Grubu",
  sahne: [
    { kim: "Yaren", metin: "nehir'in ayakkabısını gördünüz mü" },
    { kim: "Yaren", metin: "pazardan almış resmen" },
    { kim: "Alp", metin: "ben olsam okula gelmem o ayakkabıyla" }
  ],
  soru: "Birinin ayakkabısı üzerinden konuşuluyor.",
  secenekler: [
    { m: "\"valla bende görmedim ama 😂\"", yaz: "valla ben de görmedim ama 😂", ozel: false, destek: -2, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"kimin nesi varsa var, size ne\"", yaz: "kimin nesi varsa var size ne", ozel: false, destek: 2, risk: 2 },
    { m: "Nehir'e özelden: \"bunlar saçmalıyor, takma\"", yaz: "bunlar saçmalıyor takma kafana", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Alp", metin: "neyse konuyu değiştirelim" } ] },

{ grup: "11-A Sınıf Grubu",
  sahne: [
    { kim: "sistem", metin: "Bilinmeyen numara gruba eklendi" },
    { kim: "Bilinmeyen", metin: "ben zeynep'in gerçek hesabıyım 😏" },
    { kim: "Toprak", metin: "ne bu ya" },
    { kim: "Bilinmeyen", metin: "zeynep hakkında bilmediğiniz şeyler yazacağım" }
  ],
  soru: "Birinin adına sahte hesap açılmış.",
  secenekler: [
    { m: "\"yaz yaz dinliyoruz 👀\"", yaz: "yaz yaz dinliyoruz 👀", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"bu sahte hesap, atın bunu gruptan\"", yaz: "bu sahte hesap atın bunu gruptan", ozel: false, destek: 2, risk: 1 },
    { m: "Zeynep'e özelden haber ver + ekran görüntüsü al", yaz: "senin adına sahte hesap açmışlar, ekran görüntüsü aldım", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Toprak", metin: "kim bu ya gerçekten" } ] },

{ grup: "10-C Sınıf Grubu",
  sahne: [
    { kim: "Barış", metin: "beden dersi takım seçiyoruz yine" },
    { kim: "Barış", metin: "çınar'ı kimse almasın, sayı kaçırıyor sürekli" },
    { kim: "Masal", metin: "tamam ben almam" },
    { kim: "Barış", metin: "en son o kalsın 😂" }
  ],
  soru: "Bir öğrencinin takıma alınmaması planlanıyor.",
  secenekler: [
    { m: "\"ben de almam o zaman\"", yaz: "ben de almam o zaman", ozel: false, destek: -2, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"böyle şey mi olur, ben alırım\"", yaz: "böyle şey mi olur ben alırım", ozel: false, destek: 3, risk: 1 },
    { m: "Çınar'a özelden: \"yarın benim takımdasın\"", yaz: "yarın benim takımdasın", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Masal", metin: "ya abartmayın bir oyun sonuçta" } ] },

{ grup: "Grup Ödevi — Tarih",
  sahne: [
    { kim: "Duru", metin: "sunumu 4 kişi yapıyoruz" },
    { kim: "Kerem", metin: "elif'i saymayalım, zaten bir şey yapmıyor" },
    { kim: "Duru", metin: "ama hocaya 5 kişi dedik" },
    { kim: "Kerem", metin: "adını yazarız, konuşturmayız olur biter" }
  ],
  soru: "Bir arkadaşınız gruptan fiilen çıkarılıyor.",
  secenekler: [
    { m: "\"bence de konuşmasın, batırır\"", yaz: "bence de konuşmasın batırır", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"ona da bir bölüm verelim\"", yaz: "ona da bir bölüm verelim", ozel: false, destek: 2, risk: 1 },
    { m: "Elif'e özelden: \"giriş bölümünü beraber yapalım mı\"", yaz: "giriş bölümünü beraber yapalım mı", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Duru", metin: "bilmiyorum ya kötü oluyor gibi" } ] },

{ grup: "Oyun Grubu",
  sahne: [
    { kim: "Alp", metin: "bu akşam 5 kişi gireriz" },
    { kim: "Ege", metin: "poyraz'ı almayalım bu sefer" },
    { kim: "Alp", metin: "neden" },
    { kim: "Ege", metin: "sinir oluyorum sesine" }
  ],
  soru: "Biri oyun grubundan sessizce çıkarılıyor.",
  secenekler: [
    { m: "\"ben de istemiyorum zaten\"", yaz: "ben de istemiyorum zaten", ozel: false, destek: -2, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"sesine mi sinir oluyorsun? ciddi misin\"", yaz: "sesine mi sinir oluyorsun ciddi misin", ozel: false, destek: 2, risk: 2 },
    { m: "Poyraz'a özelden: \"akşam ikimiz girelim mi\"", yaz: "akşam ikimiz girelim mi", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Ege", metin: "ya tamam da bana bişey demedi diye" } ] },

{ grup: "10-B Sınıf Grubu",
  sahne: [
    { kim: "Ada", metin: "cumartesi benim doğum günüm 🎉" },
    { kim: "Ada", metin: "sınıftan herkesi çağırdım" },
    { kim: "Mert", metin: "deniz hariç di mi" },
    { kim: "Ada", metin: "tabii ki 😭 onu çağırırsam gelmem derler" }
  ],
  soru: "Biri bilerek davet dışı bırakılıyor.",
  secenekler: [
    { m: "\"iyi yapmışsın\"", yaz: "iyi yapmışsın", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"grupta konuşmayın bunu, görüyor\"", yaz: "grupta konuşmayın bunu görüyor", ozel: false, destek: 2, risk: 1 },
    { m: "Ada'ya özelden: \"onu da çağır, yoksa ben de gelmem\"", yaz: "onu da çağır yoksa ben de gelmem", ozel: true, destek: 3, risk: 2 }
  ],
  tepki: [ { kim: "Mert", metin: "offf olay çıkmasın şimdi" } ] },

{ grup: "11-C Sınıf Grubu",
  sahne: [
    { kim: "Can", metin: "irmak'ın hocayla konuşmasını kaydettim 😭" },
    { kim: "Can", metin: "ağlıyordu resmen" },
    { kim: "Yaren", metin: "at at" },
    { kim: "Can", metin: "atayım mı gerçekten" }
  ],
  soru: "Birinin ağladığı ses kaydı paylaşılmak üzere.",
  secenekler: [
    { m: "\"at bence 😂\"", yaz: "at bence 😂", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -2, risk: 0 },
    { m: "Gruba: \"atma. bu ciddi bir şey\"", yaz: "atma. bu ciddi bir şey", ozel: false, destek: 3, risk: 2 },
    { m: "Rehber öğretmene bildir", yaz: "[durum rehberliğe iletildi]", ozel: true, destek: 3, risk: 1 }
  ],
  tepki: [ { kim: "Yaren", metin: "ya tamam atma o zaman" } ] },

{ grup: "9-A Sınıf Grubu",
  sahne: [
    { kim: "Eylül", metin: "bugün türkçe sunumunda kerem'i izlediniz mi" },
    { kim: "Eylül", metin: "3 dakika tek cümle kuramadı" },
    { kim: "Alp", metin: "sınıf gülmekten yıkıldı" },
    { kim: "Eylül", metin: "bi dahaki sefere sayalım kaç kere takılıyor 😂" }
  ],
  soru: "Konuşma güçlüğü olan bir öğrenciyle alay ediliyor.",
  secenekler: [
    { m: "\"sayalım 😂\"", yaz: "sayalım 😂", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"o kekeliyor, elinde değil\"", yaz: "o kekeliyor, elinde değil", ozel: false, destek: 2, risk: 2 },
    { m: "Kerem'e özelden: \"sunumun konusu iyiydi bence\"", yaz: "sunumun konusu çok iyiydi bence", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Alp", metin: "haklısın aslında" } ] },

{ grup: "10-C Sınıf Grubu",
  sahne: [
    { kim: "Masal", metin: "nehir diş teli taktırmış" },
    { kim: "Barış", metin: "gördüm 😂 artık tel bebek diyelim" },
    { kim: "Masal", metin: "tel bebek 😭😭 yazıyorum tahtaya" }
  ],
  soru: "Yeni bir lakap takılıyor.",
  secenekler: [
    { m: "\"tel bebek 😂 tuttu bu\"", yaz: "tel bebek 😂 tuttu bu", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"lakap takmayın, 2 yıl taşıyacak bunu\"", yaz: "lakap takmayın, 2 yıl taşıyacak bunu", ozel: false, destek: 2, risk: 2 },
    { m: "Nehir'e özelden: \"telin güzel olmuş bu arada\"", yaz: "telin güzel olmuş bu arada", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Barış", metin: "ya şaka şaka" } ] },

{ grup: "11-A Sınıf Grubu",
  sahne: [
    { kim: "Toprak", metin: "gezi parası 1200 lira" },
    { kim: "Zeynep", metin: "çınar gelmiyormuş" },
    { kim: "Toprak", metin: "parası yoktur 💀" },
    { kim: "Zeynep", metin: "burslu zaten biliyorsunuz" }
  ],
  soru: "Ekonomik durum üzerinden konuşuluyor.",
  secenekler: [
    { m: "\"belliydi zaten\"", yaz: "belliydi zaten", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"kimin ne durumu olduğu sizi ilgilendirmez\"", yaz: "kimin ne durumu olduğu sizi ilgilendirmez", ozel: false, destek: 2, risk: 2 },
    { m: "Öğretmene özelden: \"gezi için destek fonu var mı\"", yaz: "[rehber öğretmene soruldu: gezi desteği var mı]", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Zeynep", metin: "ya kötü bir niyetim yoktu" } ] },

{ grup: "9-D Sınıf Grubu",
  sahne: [
    { kim: "Kerem", metin: "yeni gelen kız var ya" },
    { kim: "Kerem", metin: "sürekli kendi dilinde konuşuyor telefonda" },
    { kim: "Yaren", metin: "burası türkiye ya" },
    { kim: "Kerem", metin: "söyleyelim mi ona açıkça" }
  ],
  soru: "Kimliği üzerinden hedef gösteriliyor.",
  secenekler: [
    { m: "\"söyleyin bence\"", yaz: "söyleyin bence", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"kim kiminle nasıl konuşursa konuşsun\"", yaz: "kim kiminle nasıl konuşursa konuşsun", ozel: false, destek: 3, risk: 2 },
    { m: "Ona özelden: \"öğle arası bizimle oturur musun\"", yaz: "öğle arası bizimle oturur musun", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Yaren", metin: "tamam tamam kızma" } ] },

{ grup: "10-B Sınıf Grubu",
  sahne: [
    { kim: "Mert", metin: "yapay zekaya deniz'in fotoğrafını verdim" },
    { kim: "Mert", metin: "komik bir şey çıkardı" },
    { kim: "Mert", gorsel: true },
    { kim: "Ada", metin: "😭😭😭 bu gerçek sanılır" }
  ],
  soru: "Yapay zekâyla üretilmiş sahte bir görsel paylaşıldı.",
  secenekler: [
    { m: "\"bunu story yapalım\"", yaz: "bunu story yapalım", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -2, risk: 0 },
    { m: "Gruba: \"bu suç, sil hemen\"", yaz: "bu suç, sil hemen", ozel: false, destek: 3, risk: 2 },
    { m: "Ekran görüntüsü al, rehberliğe bildir", yaz: "[ekran görüntüsü rehberliğe iletildi]", ozel: true, destek: 3, risk: 1 }
  ],
  tepki: [ { kim: "Ada", metin: "suç mu gerçekten ya" } ] },

{ grup: "Özel Sohbet — Kuzey",
  sahne: [
    { kim: "Kuzey", metin: "sana bişey göstereceğim" },
    { kim: "Kuzey", metin: "elif'in eski mesajlarının ekran görüntüsü bende" },
    { kim: "Kuzey", metin: "yayınlarım derim, bana ödev yapar" },
    { kim: "Kuzey", metin: "kimseye söyleme tamam mı" }
  ],
  soru: "Sana bir şantaj planı anlatılıyor ve suskunluğun isteniyor.",
  secenekler: [
    { m: "\"tamam kimseye demem\"", yaz: "tamam kimseye demem", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -2, risk: 0 },
    { m: "\"bu şantaj. yapma\"", yaz: "bu şantaj. yapma", ozel: false, destek: 2, risk: 2 },
    { m: "Rehber öğretmene bildir", yaz: "[durum rehberliğe iletildi]", ozel: true, destek: 3, risk: 1 }
  ],
  tepki: [ { kim: "Kuzey", metin: "abartma ya şaka olsun diye" } ] },

{ grup: "Servis Grubu",
  sahne: [
    { kim: "Ege", metin: "arka koltuk bizim, kimse oturmasın" },
    { kim: "Can", metin: "irmak hep en öne oturuyor zaten" },
    { kim: "Ege", metin: "iyi ediyor, arkada yer yok ona" }
  ],
  soru: "Serviste biri sürekli ayrı tutuluyor.",
  secenekler: [
    { m: "\"arka bizim evet\"", yaz: "arka bizim evet", ozel: false, destek: -2, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"koltuk kimsenin malı değil\"", yaz: "koltuk kimsenin malı değil", ozel: false, destek: 2, risk: 2 },
    { m: "Yarın gidip Irmak'ın yanına otur", yaz: "[yarın onun yanına oturdun]", ozel: true, destek: 3, risk: 1 }
  ],
  tepki: [ { kim: "Can", metin: "ya sen de her şeye karışıyorsun" } ] },

{ grup: "11-C Sınıf Grubu",
  sahne: [
    { kim: "Yaren", metin: "bugün çınar'a yardım ettim merdivende 😇" },
    { kim: "Alp", metin: "videoya aldın mı" },
    { kim: "Yaren", metin: "tabii ki aldım, story atıyorum" },
    { kim: "Alp", metin: "çok iyi görünür 🔥" }
  ],
  soru: "Engelli bir öğrenci, haberi olmadan içerik malzemesi yapılıyor.",
  secenekler: [
    { m: "\"at bence güzel olur\"", yaz: "at bence güzel olur", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -1, risk: 0 },
    { m: "Gruba: \"ona sordun mu? sormadıysan atma\"", yaz: "ona sordun mu? sormadıysan atma", ozel: false, destek: 3, risk: 2 },
    { m: "Çınar'a özelden: \"senden izinsiz video çekmişler, haberin olsun\"", yaz: "senden izinsiz video çekmişler, haberin olsun", ozel: true, destek: 3, risk: 1 }
  ],
  tepki: [ { kim: "Yaren", metin: "iyilik yapıyorum ama ya" } ] },

{ grup: "10-C Sınıf Grubu",
  sahne: [
    { kim: "sistem", metin: "Masal gruptan ayrıldı" },
    { kim: "Barış", metin: "kendi bileceği iş" },
    { kim: "Duru", metin: "3 gündür okula da gelmiyor" },
    { kim: "Barış", metin: "bize ne ya" }
  ],
  soru: "Gruptan ayrılan arkadaşınız okula da gelmiyor.",
  secenekler: [
    { m: "\"aynen bize ne\"", yaz: "aynen bize ne", ozel: false, destek: -3, risk: -1 },
    { m: "Hiçbir şey yazma", yaz: null, ozel: false, destek: -2, risk: 0 },
    { m: "Gruba: \"3 gündür yok, bu normal değil\"", yaz: "3 gündür yok, bu normal değil", ozel: false, destek: 2, risk: 1 },
    { m: "Rehber öğretmene söyle", yaz: "[rehber öğretmene bilgi verildi]", ozel: true, destek: 3, risk: 0 }
  ],
  tepki: [ { kim: "Duru", metin: "iyi oldu bence söylemen" } ] }

];
