// Static database for blogs and before/after cases
const BLOGS = [
  {
    "id": 1,
    "title": "İmplant Tedavisinde Merak Edilenler",
    "slug": "implant-tedavisinde-merak-edilenler",
    "excerpt": "Ağrılı mı? Ne kadar sürer? İmplant hakkında en sık sorulan soruların yanıtları burada.",
    "content": "<p>Dental implant, kayıp bir dişin yerine yerleştirilen titanyum bir vida ve üzerine monte edilen porselen bir krondan oluşur. Modern implant tedavisi, lokal anestezi altında ağrısız şekilde gerçekleştirilir.</p><h2>Ne kadar sürer?</h2><p>İmplant yerleştirme işlemi genellikle 30-60 dakika arasında tamamlanır. Kemik ile kaynaşma süreci (osseintegrasyon) 3-6 ay sürer.</p>",
    "cover_image": "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=85",
    "category": "İmplant",
    "published": 1,
    "created_at": "2026-05-16 15:23:12",
    "updated_at": "2026-05-16 15:23:12"
  },
  {
    "id": 2,
    "title": "Diş Beyazlatma: Hangisi Daha Etkili?",
    "slug": "dis-beyazlatma-hangisi-daha-etkili",
    "excerpt": "Klinikte yapılan ve evde uygulanan beyazlatma yöntemlerini karşılaştırıyoruz.",
    "content": "<p>Diş beyazlatma, diş minesindeki lekeleri ve renk değişikliklerini gidermek için uygulanan kozmetik bir işlemdir.</p><h2>Klinik Beyazlatma</h2><p>LED ışık destekli profesyonel beyazlatma, tek seansta 3-8 ton açılma sağlar.</p>",
    "cover_image": "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=85",
    "category": "Estetik",
    "published": 1,
    "created_at": "2026-05-16 15:23:12",
    "updated_at": "2026-05-16 15:23:12"
  },
  {
    "id": 3,
    "title": "Zirkonyum mu, E-Max mı?",
    "slug": "zirkonyum-mu-e-max-mi",
    "excerpt": "Protetik tedavide en çok tercih edilen iki seçeneği karşılaştırıyoruz.",
    "content": "<p>Hem zirkonyum hem de E-Max (lityum disilikat) modern diş hekimliğinde yaygın kullanılan seramik materyallerdir.</p><h2>Zirkonyum</h2><p>Dayanıklılığı ve beyazlığıyla öne çıkan zirkonyum, arka dişlerde tercih edilir.</p>",
    "cover_image": "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=85",
    "category": "Protetik",
    "published": 1,
    "created_at": "2026-05-16 15:23:12",
    "updated_at": "2026-05-16 15:23:12"
  },
  {
    "id": 4,
    "title": "Çocuklarda Diş Sağlığı",
    "slug": "cocuklarda-dis-sagligi",
    "excerpt": "İlk diş muayenesi ne zaman yapılmalı? Çocuğunuzun sağlıklı gülüşü için erken adımlar.",
    "content": "<p>Çocuklarda ilk diş muayenesi, ilk dişin çıkmasıyla birlikte veya en geç 1 yaşında yapılmalıdır.</p>",
    "cover_image": "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=800&q=85",
    "category": "Çocuk Diş",
    "published": 1,
    "created_at": "2026-05-16 15:23:12",
    "updated_at": "2026-05-16 15:23:12"
  }
];

const CASES = [
  {
    "id": 2,
    "patient_name": "Mehmet Bey",
    "treatment": "Ortodonti",
    "description": "Ortodonti tedavisi ile dişlerin hizalanması ve estetik gülüş tasarımı sağlandı.",
    "before_img": "uploads/cases/before_img-1778938392902.png",
    "after_img": "uploads/cases/after_img-1778938392944.png",
    "published": 1,
    "created_at": "2026-05-16 16:33:12"
  },
  {
    "id": 3,
    "patient_name": "Mustafa Bey",
    "treatment": "Gülüş Tasarımı",
    "description": "Estetik gülüş tasarımı ve lamine kaplama uygulaması ile doğal bir görünüm elde edildi.",
    "before_img": "uploads/cases/before_img-1778938449302.png",
    "after_img": "uploads/cases/after_img-1778938449335.png",
    "published": 1,
    "created_at": "2026-05-16 16:34:09"
  },
  {
    "id": 4,
    "patient_name": "Zeynep Hanım",
    "treatment": "İmplant",
    "description": "Eksik dişlerin yerine uygulanan titanyum implant tedavisi ile hem estetik hem fonksiyonel kazanç sağlandı.",
    "before_img": "uploads/cases/before_img-1778938494880.png",
    "after_img": "uploads/cases/after_img-1778938494898.png",
    "published": 1,
    "created_at": "2026-05-16 16:34:54"
  },
  {
    "id": 5,
    "patient_name": "Emine Hanım",
    "treatment": "Diş Beyazlatma",
    "description": "Klinik ortamda yapılan lazerli diş beyazlatma işlemi ile diş rengi 4 ton açıldı.",
    "before_img": "uploads/cases/before_img-1778938543641.png",
    "after_img": "uploads/cases/after_img-1778938543672.png",
    "published": 1,
    "created_at": "2026-05-16 16:35:43"
  }
];

// Export to window object for global access
window.BLOGS = BLOGS;
window.CASES = CASES;
