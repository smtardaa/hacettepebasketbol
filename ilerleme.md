# İlerleme – Hacettepe Basketbol Kulübü Web Sitesi

_Son güncelleme: 27.11.2026_

Statik, tek sayfalık kulüp tanıtım sitesi (HTML + CSS + az miktarda JS). Framework veya build adımı yok.

## Çalıştırma

`index.html` dosyasını çift tıklayarak tarayıcıda açabilirsiniz. Yerel sunucu ile (önerilen):

```powershell
python -m http.server 8080
```

Ardından http://localhost:8080 adresini açın.

## Tamamlananlar

### Hatalar
- `İndex.html` → `index.html` (noktalı büyük **İ**, sunucuların varsayılan sayfa aramasında bulunamıyordu).
- Menü bağlantıları başlıkları sabit header'ın altına gizliyordu (JS `.header` sınıfını arıyordu, header'da bu sınıf yoktu). CSS `scroll-padding-top` ile çözüldü; boş `<span id>` çapaları kaldırıldı.
- `* { font-size: 10px }` kuralı ve `body` arka planı olmaması → koyu temalı tarayıcılarda metin okunamıyordu. Tüm renkler token'lara taşındı, açık/koyu tema desteği eklendi.
- Mobilde menü ve içerik ekrandan taşıyordu (%50 sabit genişlikler, sabit 500px görsel yükseklikleri). Responsive düzen yeniden yazıldı.
- "Takılarımız" yazım hatası, `lang="en"`, `hacettepebasketbol` sayfa başlığı düzeltildi.
- Antrenör kartlarında başka kulüplerin sitelerinden doğrudan bağlanmış (hotlink) **gerçek kişilere ait fotoğraflar** uydurma isimlerle kullanılıyordu. Kaldırıldı; yerine baş harf avatarları kondu.
- Eksik `alt` metinleri, başlıksız harita iframe'i, `rel="noopener"` eksikliği giderildi.
- Kullanılmayan Font Awesome (tek ikon için ~100 KB) ve Bungee fontu kaldırıldı; ikonlar satır içi SVG.
- Tarayıcı önbelleği eski CSS/JS'i gösteriyordu → bağlantılara `?v=2.0` sürüm parametresi eklendi (CSS/JS değiştiğinde artırın).

### Tasarım / UX
- Forma moru + Hacettepe kırmızısı üzerine kurulu tek tasarım sistemi (CSS değişkenleri, `assets/css/index.css`).
- Yeni bölümler: hero (slogan, iki eylem butonu, kısa bilgiler), değer kartları, "Takımımızda oynamak ister misin?" bandı.
- Yapışkan header, aktif bölüm vurgusu, mobil hamburger menü (Esc ve dışarı tıklayınca kapanır).
- Takım fotoğrafları için görüntüleyici (lightbox): ok tuşları, önceki/sonraki, Esc, odak yönetimi.
- Hafif kaydırma animasyonları; `prefers-reduced-motion` desteklenir.
- Erişilebilirlik: semantik HTML, "İçeriğe geç" bağlantısı, görünür odak halkası, ≥44px dokunma alanları, anlamlı alt metinler.

### Görseller
- Takım fotoğraflarındaki Instagram arayüz kalıntıları (kaydırma okları, sayfa noktaları, profil ikonu) kırpıldı.
- 2 boyutta (480px / ~800px) optimize JPEG, `srcset` + `width/height` ile düzen kayması önlendi; ASCII dosya adları (`assets/img/takim-N.jpg`).
- Logo için 1x/2x PNG, favicon ve apple-touch-icon üretildi.

### SEO
- Türkçe başlık, meta açıklama, Open Graph etiketleri, `theme-color`, düzgün başlık hiyerarşisi (tek H1).
- `robots.txt` eklendi. Alan adı bilinmediği için **canonical, sitemap ve og:image eklenmedi**.

## Doğrulama (yerel sunucu + uygulama içi tarayıcı)
- Masaüstü (1366px), tablet (768px), mobil (375px); açık ve koyu tema: düzen, taşma yok (`scrollWidth = innerWidth`).
- Tüm `#` bağlantıları geçerli; menü tıklamasında başlık header altında kalmıyor (bölüm üstü 80px, header 69px).
- Mobil menü aç/kapa, `aria-expanded` güncelleniyor, bağlantıya tıklayınca kapanıyor.
- Lightbox: aç, ←/→, döngü (1→6), Esc ile kapanma, odak geri dönüşü.
- Kırık görsel yok, `alt`'sız görsel yok, yinelenen id yok, isimsiz buton yok.
- Konsol hatası yok; başarısız ağ isteği yok.
- Lint/test/build aracı projede yok (statik site); HTML doğrulayıcı çalıştırılmadı.

## Kalan eksikler – kulüpten alınması gereken gerçek bilgiler
| Yer | Şu anki durum | Yapılacak |
|---|---|---|
| İletişim: telefon, e-posta, çalışma saatleri | "Eklenecek" + uyarı notu | `index.html` içindeki "İLETİŞİM BİLGİLERİ" yorumundaki adımları izleyin |
| İletişim: adres | Genel "Hacettepe Üniversitesi, Ankara" + harita | Kulübün gerçek salon/ofis adresi |
| Antrenörler (3 profil) | "Örnek" rozetli yer tutucu | Gerçek isim, görev, fotoğraf, deneyim |
| Takım adları | Fotoğraflardan çıkarıldı (Kız Takımı, Erkek Altyapı I/II, Erkek Genç, Erkek Küçükler) | Resmî kategori (U12, U14…) ve lig bilgisi; 3 ve 4 numaralı fotoğraflar aynı kadronun iki forması gibi görünüyor |
| Sosyal medya | Yok | Instagram/YouTube hesapları varsa footer'a eklenebilir |
| Alan adı | Bilinmiyor | Belirlenince canonical, `sitemap.xml`, `og:image` (mutlak URL) eklenmeli |
| İletişim formu | Yok (arka uç olmadığı için bilinçli olarak eklenmedi) | İstenirse Formspree/Netlify Forms gibi bir servis gerekir |

## Dosya notları
- `_orijinal-yedek/`: değişiklik öncesi `İndex.html`, CSS, JS ve orijinal görsellerin yedeği (proje git deposu değildi). Siteye dahil değildir; yayına çıkarken yüklemeyin.
- `Hacettepe Basketbol Kulübü. Youtube.mp4` (45 MB) eski sitenin ekran kaydıdır; siteye dahil değildir, yayına yüklemeyin.
- `.claude/launch.json`: yerel önizleme sunucusu ayarı.
