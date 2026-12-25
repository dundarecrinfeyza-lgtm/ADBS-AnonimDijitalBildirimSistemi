# ADBS — Anonim Dijital Bilgi Sistemi

Okulda zorbalık, tehdit veya dışlanma yaşayan öğrencilerin adını vermeden
bildirimde bulunabildiği ve okul rehberlik servisinden takma adı üzerinden
geri dönüş alabildiği web uygulaması.

TÜBİTAK 2204-A Lise Öğrencileri Araştırma Projeleri Yarışması kapsamında
geliştirilmiştir.

## Sayfalar

| Dosya | İşlev |
|---|---|
| `index.html` | Karşılama, katılım onamı, KVKK açık rıza metni ve adım adım anket |
| `oyunlar.html` | Üç oyun: Grup Sohbeti, Ne Yapardın?, Doğru mu Yanlış mı? |
| `yanitlarim.html` | Öğrencinin takma ad + erişim koduyla yanıtını okuması |
| `panel.html` | Rehber öğretmen paneli ve okul iklimi özeti |

## Tasarım kararı: nerede oyunlaştırma var, nerede yok

Oyunlar ve karşılama ekranı bilinçli olarak sıcak ve hareketlidir; amaç,
öğrencinin siteye hiçbir şey anlatmak zorunda kalmadan girebilmesidir.

Bildirim akışında ise puan, rozet, kutlama animasyonu veya ödül yoktur.
Zorbalık bildiren bir öğrencinin anlattığı şeyin bir oyun gibi
ödüllendirilmesi, deneyimini küçültür. Akışın sıkıcı olmaması oyunlaştırmayla
değil, uzun formun adım adım ilerleyen bir yapıya bölünmesiyle sağlanmıştır.

Oyunların içeriği de süs değildir: senaryolar, Latané ve Darley'in (1970)
seyirci müdahalesi karar modelinde öğrencilerin takıldığı aşamayı
(güvenli bir eylem yolu görememe) hedefler. Grup Sohbeti oyununda süre
dolduğunda sohbetin oyuncusuz devam etmesi bilinçli bir tasarım kararıdır:
seyirci etkisinde kararsız kalmak da bir karardır. Bu oyunun sonunda
kutlama animasyonu gösterilmez &mdash; ekranda zorbalığa uğrayan bir
öğrenci vardır.

## Çalıştırma

Yapı adımı (build) yoktur; saf HTML, CSS ve JavaScript kullanılmıştır.

**Yerel deneme:** proje klasöründe

    python3 -m http.server 8000

komutunu çalıştırıp `http://localhost:8000` adresini açın. `js/config.js`
içindeki `supabaseUrl` boş olduğu sürece veriler yalnızca tarayıcıda
(localStorage) tutulur; bu mod test ve sunum içindir.

**GitHub Pages:** depoyu yükleyip Settings > Pages bölümünden `main` dalını
seçmeniz yeterlidir. Statik barındırma olduğu için sunucu tarafında kod
çalışmaz; veri tabanı bu nedenle Supabase üzerindedir.

**Gerçek kullanım (Supabase):**
1. supabase.com üzerinde ücretsiz bir proje açın.
2. `sql/schema.sql` dosyasını SQL Editor'de çalıştırın.
3. Authentication bölümünden rehber öğretmen için bir kullanıcı oluşturun.
4. `js/config.js` içine proje URL'sini ve `anon public` anahtarını yazın.

## Mahremiyetin nasıl sağlandığı

- Bildirim kaydında ad, soyad, sınıf, şube, okul numarası, IP adresi veya
  oturum kimliği tutulmaz.
- Zaman bilgisi gün ve zaman dilimi (sabah / öğle arası / ders sonrası)
  çözünürlüğünde kaydedilir. Kesin saat, küçük bir okulda tek başına kimliği
  ele verebilir.
- Erişim kodu veri tabanına düz metin olarak yazılmaz; yalnızca SHA-256
  özeti saklanır (`js/store.js` içindeki `ozet` fonksiyonu). Kod
  kaybedilirse geri getirilemez.
- Okul iklimi özetinde bir kategorideki bildirim sayısı 5'in altındaysa sayı
  gösterilmez. Bu ilke alan yazında k-anonimlik olarak adlandırılır
  (Sweeney, 2002).
- Erişim denetimi arayüzde değil, veri tabanındaki satır düzeyi güvenlik
  kurallarında tanımlıdır (`sql/schema.sql`).
- Öğrencinin yazdığı metin panele düz metin olarak yerleştirilir; bildirim
  metni üzerinden panele kod enjekte edilemez.

## Sınırlar

Bu sistem bir soruşturma veya tanı aracı değildir, profesyonel psikolojik
danışmanlık hizmetinin yerine geçmez. Tek bir bildirim, bir öğrenci hakkında
işlem yapılması için tek başına dayanak sayılmaz; amaç erken fark etme ve
destektir. Acil durumlarda ALO 183 Sosyal Destek Hattı ve 112 Acil Çağrı
Merkezi yönlendirmesi arayüzde gösterilir.

## Yapay zekâ kullanım beyanı

Proje raporundaki beyanla tutarlı olmak üzere: bu depodaki kodun taslağı
oluşturulurken Claude (Anthropic) kullanılmıştır. Projenin fikri, araştırma
sorusu, anket maddeleri, sistemin işlevleri ve mahremiyet tasarımı kararları
proje ekibine aittir.
