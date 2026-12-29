# Scroll Drama · Sinematik web tasarımı için ajan becerisi

**Bir kutu belirdi. Cannes arıyor.**

Scroll Drama, kodlama ajanına kaydırmayla yönetilen sahneler, üç boyutlu ürün anlatımları ve hareketli tipografi tasarlamayı öğreten, MIT lisanslı bir beceridir. Mevcut projenin programlama dilini ve teknolojisini korur.

[Canlı dene](https://hemreduru.github.io/scroll-drama/) · [ZIP indir](https://github.com/hemreduru/scroll-drama/releases/latest/download/scroll-drama.zip) · [English](README.md)

[![Kaydırmayla şekil değiştiren 84 parçalı turuncu heykel](docs/reel.gif)](https://hemreduru.github.io/scroll-drama/)

## Kurulum

Proje dizininde şu komutu çalıştır ve kullandığın ajanı seç.

```sh
npx skills add hemreduru/scroll-drama
```

Alternatif olarak ZIP içindeki `scroll-drama` klasörünü Codex için `.agents/skills/` veya Claude Code için `.claude/skills/` altına kopyala. [Eklenti olarak da kurabilirsin.](README.md#install)

## Örnek istekler

> $scroll-drama ile mevcut ürün sayfamı yenile. Kaydırdığımda objektifin halkası diyafram göstergesine dönüşsün. Satın alma bağlantısını koru. Telefon görünümünü ve geri kaydırmayı kontrol et.

> $scroll-drama ile Türkçe bir mimari portfolyo hazırla. Kâğıt üzerindeki turuncu kat çizgisi yapının çatı sırtına dönüşsün. Python şablonlarını koru. Hareketi azaltan ziyaretçiler başlangıç ve bitiş çizimlerini görebilsin.

> $scroll-drama ile bu rapora hareketli başlıklar tasarla. Yalnızca HTML ve CSS kullan. Kaydırma animasyonlarını desteklemeyen tarayıcılarda fotoğrafın tamamı görünsün.

## İçerik

- [Beş sahne tarifi](skills/scroll-drama/references/shots.md) görsel odağı, katmanları ve geçişleri tarif eder.
- [Teknoloji rehberi](skills/scroll-drama/references/runtime.md) mevcut yapıya göre CSS, SVG, Canvas, GSAP, Motion veya WebGL seçeneklerini ele alır.
- [Kontrol listesi](skills/scroll-drama/references/review.md) mobil görünümü, klavyeyi, ters kaydırmayı ve azaltılmış hareketi kapsar.
- [Kırma](examples/pavilion) bu beceriyle üretilen Türkçe bir Python ve SVG örneğidir. Klasörde `python app.py` komutunu çalıştırıp [yerel sayfayı aç](http://127.0.0.1:8000/).

[![Açılan pavyon ve hareketli yazı örnekleri](docs/studies.gif)](https://hemreduru.github.io/scroll-drama/#studies)

Beceri için ücretli servis veya API anahtarı gerekmez. Kullandığın kodlama ajanının kendi kullanım koşulları geçerlidir.

[MIT](LICENSE) © 2026 hemreduru. Demo sayfasındaki Familjen Grotesk yazı tipi [SIL Open Font License](docs/OFL.txt) kapsamındadır.
