# MSKÜ DTCS Lab web sitesi

İki dilli (TR/EN) laboratuvar sitesi. GitHub Pages'in kendi Jekyll derleyicisiyle çalışır;
bilgisayarınıza bir şey kurmanız gerekmez. Dosyayı GitHub'da düzenleyip kaydettiğinizde
site bir iki dakika içinde kendiliğinden güncellenir.

Adres: <https://eniskaraarslan.github.io/dtcslab>

## Yayına alma (bir kez)

1. GitHub'da `eniskaraarslan` hesabında **`dtcslab`** adında yeni, herkese açık bir depo açın.
2. Bu klasörün **içindeki** her şeyi (`_config.yml`, `_data`, `assets` … ) deponun köküne yükleyin.
3. Depoda **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*,
   Branch = `main` / `(root)` seçip kaydedin.

Depoya başka bir ad verirseniz `_config.yml` içindeki `baseurl` satırını ona göre değiştirin.
Siteyi kişisel sitenizin deposunda bir alt klasör olarak değil, ayrı depo olarak tutun.

## Hangi içerik nerede?

| Ne eklemek istiyorum? | Düzenlenecek yer |
|---|---|
| Ekip üyesi (hoca / öğrenci) | `_data/people.yml` |
| Eski öğrenci / mezun | `_data/alumni.yml` |
| "Bize katılın" çağrıları | `_data/join.yml` |
| Çalışma grubu sayfaları | `_data/research.yml` içinde `groups` |
| Arama motoru açıklamaları | `_data/seo.yml` |
| Seçilmiş yayın | `_data/publications.yml` |
| Başarı / ödül | `_data/achievements.yml` |
| Etkinlik (yıllara göre) | `_data/events.yml` |
| Sunum | `_data/talks.yml` + dosya `assets/presentations/` |
| Galeri fotoğrafı | dosyayı `assets/galery/` klasörüne atın |
| Galeri alt yazısı (isteğe bağlı) | `_data/gallery.yml` |
| Araştırma alanı, çalışma grubu, proje, altyapı, iş birliği alanı | `_data/research.yml` |
| Menü | `_data/nav.yml` |
| E-posta, LinkedIn, GitHub bağlantısı | `_config.yml` |
| Sayfalardaki sabit metinler | `_includes/pages/*.html` |
| Renkler, yazı tipleri | `assets/css/style.css` (en üstteki değişkenler) |

Her veri dosyasının başında, kopyalayıp doldurabileceğiniz bir örnek blok vardır.
İki dilli alanlar `{ tr: "...", en: "..." }` biçimindedir.

### Galeri

`assets/galery/` klasörüne koyduğunuz bütün fotoğraflar **dosya adına göre sıralanıp**
otomatik gösterilir; başka bir yere yazmanız gerekmez. Sırayı siz belirlemek isterseniz
adları numaralandırın (`01-...jpg`, `02-...jpg`). İlk üç fotoğraf ana sayfada da görünür.

- `.jpg`, `.png` ya da `.webp` kullanın (`.jfif` dosyalarını `.jpg` olarak kaydedin).
- Bu klasöre yalnızca fotoğraf koyun; uzun kenarı 1600 piksel civarı yeterlidir.

### Etkinlik, sunum, yayın, başarı

Bu dört dosya yıllara göre gruplanmıştır. En yeni yıl en üstte durur:

```yaml
- year: 2027
  list:
    - when:  { tr: "12 Mart 2027", en: "12 March 2027" }
      type:  { tr: "Seminer", en: "Seminar" }
      title: { tr: "Etkinlik adı", en: "Event title" }
```

Sunum dosyasını `assets/presentations/` klasörüne koyup adını `file:` alanına yazın.

### Kişi fotoğrafı

Fotoğrafı `assets/people/` klasörüne koyup `people.yml` içinde `photo: "dosya.jpg"` yazın.
Fotoğraf yoksa ad-soyadın baş harfleri gösterilir.

## YAML yazarken dikkat

- Girintiler **boşlukla** yapılır (sekme değil) ve hizalı olmalıdır.
- Metinleri çift tırnak içine alın: `title: "Başlık: alt başlık"`.
- Kullanmadığınız alanı boş bırakmak yerine satırı silin.
- Derleme hata verirse GitHub size e-posta gönderir; deponun **Actions** sekmesinde
  hatanın hangi dosya ve satırda olduğu yazar. Çoğu zaman sebep bir girinti ya da tırnak hatasıdır.

## Yeni sayfa eklemek

Bir sayfa iki küçük dosyadan (TR: kökte, EN: `en/` içinde) ve ortak bir içerik dosyasından
(`_includes/pages/`) oluşur. Var olan bir üçlüyü (ör. `sunumlar.html`, `en/talks.html`,
`_includes/pages/talks.html`) kopyalayıp `ref`, `permalink` ve `alt` alanlarını değiştirin,
sonra `_data/nav.yml` dosyasına bir satır ekleyin.
