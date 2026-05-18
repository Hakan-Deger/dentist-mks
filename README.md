# Özel MKS Ağız ve Diş Sağlığı Polikliniği — Web Sitesi (Statik Sürüm)

Ankara Keçiören Ovacık'ta hizmet veren **Özel MKS Ağız ve Diş Sağlığı Polikliniği** için tasarlanmış; modern, şık (Altın ve Bej tonlarında), SEO uyumlu, yüksek performanslı ve tam responsive 100% statik web sitesi projesi.

## 🦷 Özellikler

- **100% Statik & Yıldırım Hızında** — Herhangi bir sunucu veya veritabanı ihtiyacı duymadan, doğrudan en hızlı şekilde yüklenir. CDNs ve standart statik hosting (Netlify, Vercel, GitHub Pages, cPanel vb.) ile tamamen uyumludur.
- **Dinamik Veri Yönetimi (`js/data.js`)** — Blog yazıları ve vaka analizleri (öncesi/sonrası resimleri), sitenin `js/data.js` dosyasındaki lokal veri setinden JavaScript ile dinamik olarak çekilir ve client-side olarak render edilir.
- **Lüks Altın & Bej Tasarım** — Polikliniğin kurumsal kimliğine ve logosuna özel olarak uyarlanmış renk paleti.
- **Tam SEO Uyumluluğu** — Yapılandırılmış Schema.org JSON-LD verileri, robots.txt, sitemap.xml, canonical linkler ve Open Graph meta etiketleri.
- **Modern Arayüz Detayları** — Dönen kurumsal "MKS" rozeti, pürüzsüz animasyonlar (`IntersectionObserver` reveal) ve interaktif hover geçişleri.
- **WhatsApp Entegrasyonu** — Doğrudan randevu alımını kolaylaştıran hızlı yönlendirmeler ve WhatsApp üzerinden detaylı form iletimi.
- **Tamamen Responsive** — Mobil, tablet ve masaüstü cihazlar için piksel hassasiyetinde mobil uyum.

## 📁 Proje Yapısı

```
mks-dentist/
├── index.html            # Ana sayfa (Hero, Rozet, Vaka Analizleri sliderı, Randevu vb.)
├── hakkimizda.html       # Hakkımızda sayfası (Misyon, vizyon ve klinik yolculuğumuz)
├── tedaviler.html        # Tedaviler ve hizmetlerimiz sayfası (İmplant, Estetik Diş vb.)
├── ekibimiz.html         # Uzman hekim kadromuz sayfası
├── iletisim.html         # İletişim sayfası (Çalışma saatleri, interaktif harita ve form)
├── blog.html             # Blog listeleme sayfası (js/data.js'den dinamik beslenir)
├── blog-detay.html       # Blog detay okuma sayfası (Query parametresi slug'a göre dinamik yüklenir)
├── css/
│   └── style.css         # Tüm sitenin stil kuralları (Lüks bej-altın değişkenleri)
├── js/
│   ├── data.js           # Dinamik vaka analizleri ve blog içeriklerinin statik veri tabanı
│   └── main.js           # Mobil menü, animasyonlar, slider ve interaktif JavaScript kodları
├── assets/               # Statik görsel, ikon ve favicon kaynakları
├── uploads/              # Vaka analizleri (öncesi/sonrası) ve blog kapak görselleri
├── robots.txt            # SEO Arama motoru yönlendirmeleri
├── sitemap.xml           # SEO Site haritası
└── package.json          # Yerel geliştirme ortamı için hafif sunucu komutları
```

## 🏥 Klinik Bilgileri

| Bilgi | Detay |
|---|---|
| **Poliklinik Adı** | Özel MKS Ağız ve Diş Sağlığı Polikliniği |
| **Telefon** | 0 533 575 23 77 |
| **Adres** | Ovacık Mahallesi, 550.cadde, No:9/a Vip Tower Bulvar, Keçiören/Ankara |
| **Çalışma Saatleri** | Her Gün: 09:00 – 00:00 |
| **E-posta** | info@mkspoliklinik.com |
| **Sosyal Medya** | [Instagram @mkspoliklinik](https://www.instagram.com/mkspoliklinik/) |

## 🔧 Geliştirme ve Yerel Çalıştırma

Projenin statik yapısı sayesinde çalıştırmak son derece kolaydır:

### 1. Yerel Sunucuyu Başlatma (Tavsiye Edilen)
Dosya değişikliklerinde anlık izleme ve yerel testler için `npx serve` ile çalışan yerel sunucuyu başlatın:
```bash
npm start
```
Tarayıcınızda otomatik veya manuel olarak `http://localhost:3000` (veya serve çıktısındaki adres) adresini açarak siteyi inceleyebilirsiniz.

### 2. Doğrudan Tarayıcıda Açma
Herhangi bir kurulum yapmadan `index.html` dosyasına çift tıklayarak da doğrudan tarayıcınızda test edebilirsiniz. (Not: Tarayıcıların güvenlik politikaları nedeniyle yerel dosya sisteminde çalışırken URL parametreleri veya bazı modüller yerel sunucu kadar kararlı olmayabilir, geliştirme için `npm start` kullanılması önerilir).

---

*Özel MKS Ağız ve Diş Sağlığı Polikliniği © 2026 — Tüm Hakları Saklıdır.*
