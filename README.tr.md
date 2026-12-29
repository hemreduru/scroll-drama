# Scroll Drama · Sinematik web tasarımı için ajan becerisi

**Bir kutu belirdi. Cannes arıyor.**

Scroll Drama, kodlama ajanına kaydırmayla yönetilen sahneler, üç boyutlu ürün anlatımları ve hareketli tipografi tasarlamayı öğreten, MIT lisanslı bir beceridir. Mevcut projenin programlama dilini ve teknolojisini korur.

[Canlı dene](https://hemreduru.github.io/scroll-drama/) · [ZIP indir](https://github.com/hemreduru/scroll-drama/releases/latest/download/scroll-drama.zip) · [English](README.md)

[![Orbit saatinin çerçevesi, kadranı ve mekanizması kaydırmayla birbirinden ayrılıyor ve tekrar birleşiyor](docs/orbit/preview.gif)](https://hemreduru.github.io/scroll-drama/orbit/)

**[Orbit’i parçalarına ayır ↗](https://hemreduru.github.io/scroll-drama/orbit/)** · [Saatin çizimi](docs/orbit/watch.mjs) · [Kaydırma kodu](docs/edition.mjs) · [Kurulum](#kurulum)

Yarıda dur. İki kez geri sar. Saniye kolu aynı çizgiyi bulmalı. Kaydırma çubuğu için biraz ağır bir iş görüşmesi.

<details>
<summary>Orbit · Örnek istek ve sahnenin nasıl kurulduğu</summary>

> $scroll-drama ile mekanik bir saat için konsept sayfası tasarla. Saatin merkezini sabit tut. Kasa, kadran ve çerçeve eğik bir eksende ayrılsın. Saniye kolu bir tur atarken parçalar birleşsin ve kadran tam karşıma gelsin. Klavyeyle kontrolü koru. Hareketi azaltanlara mekanizmayı açık göster.

| Sahne | Gözün izlediği ayrıntı | Uygulama |
| --- | --- | --- |
| 01 · Kasa | Koyu kadranın üzerindeki turuncu kol | Üç dokulu yüzeyi birer kez çiz. Saati eğerek çeliğin kalınlığını göster. |
| 02 · Mekanizma | Kadranın altında açılan boşluk | Parçaları aynı eksende ayır. İşaret çizgilerini kenarlara sabitle. |
| 03 · Kadran | Başladığı çizgiye dönen saniye kolu | Kadran izleyiciye dönmeden parçaları birleştir. Dönüş açısını kaydırma konumundan hesapla. |

Saat bu sahne için tasarlanmış kurgusal bir model. Fikri başka bir ürüne uyarlarken bir bağlantı noktasını sabit tut ve parçalar ayrıldığında ortaya çıkacak yüzeyleri çiz. [Sahne tarifi](skills/scroll-drama/references/shots.md#open-up-a-product)

</details>

## Kurulum

Proje dizininde şu komutu çalıştır ve kullandığın ajanı seç.

```sh
npx skills add hemreduru/scroll-drama
```

Alternatif olarak ZIP içindeki `scroll-drama` klasörünü Codex için `.agents/skills/` veya Claude Code için `.claude/skills/` altına kopyala. [Eklenti olarak da kurabilirsin.](README.md#install)

## Aynı beceriyle üç ayrı site

Orbit, Papaver ve Umbra bu beceriyle üretildi. GIF’ler çalışan sayfaların Chromium kayıtları. Canlı örnekleri kaydırarak, sürgüyü hareket ettirerek veya **Next** düğmesiyle inceleyebilirsin. Hareketi azaltma ayarı açıksa sahne sabit başlar ve kontroller kareyi doğrudan değiştirir.

### [Papaver · Botanik rehberi ↗](https://hemreduru.github.io/scroll-drama/poppy/)

[![Kırmızı gelinciğin taç yaprakları farklı zamanlarda açılıyor ve çiçeğin ortasından polenler dağılıyor](docs/poppy/preview.gif)](https://hemreduru.github.io/scroll-drama/poppy/)

> $scroll-drama ile bir botanik rehberi tasarla. Gelincik, Latince adının yanında açsın. Önce dıştaki taç yapraklar hareket etsin. Çiçeğin merkezine yaklaşırken telefonda tür adı okunabilsin.

Çiçekte on ayrı taç yaprak çizimi var. Birinin ucunu takip et, yanındaki biraz daha geç açılıyor. [Çiçek çizimi](docs/poppy/flower.mjs) · [Sayfa](docs/poppy/index.html)

### [Umbra · Hareketli film afişi ↗](https://hemreduru.github.io/scroll-drama/umbra/)

[![Ay Güneş’in önüne geçerken altı dağ sırası birbirinden ayrılıyor ve sudaki yansıma daralıyor](docs/umbra/preview.gif)](https://hemreduru.github.io/scroll-drama/umbra/)

> $scroll-drama ile bir güneş tutulması afişi yap. Ay Güneş’in önüne geçerken sudaki yansıma incelsin. Yakındaki dağlar ufuktakilerden daha hızlı hareket etsin.

Geri kaydırırken suyu izle. Tutulmayı da sudaki ışığı da aynı değer yönetiyor. Ay ile deniz, sonunda ortak bir takvim kullanıyor. [Manzara çizimi](docs/umbra/sky.mjs) · [Sayfa](docs/umbra/index.html)

## Dört hareket deneyi daha

[![Kaydırmayla şekil değiştiren 84 parçalı turuncu heykel](docs/reel.gif)](https://hemreduru.github.io/scroll-drama/)

[![Açılan pavyon ve hareketli yazı örnekleri](docs/studies.gif)](https://hemreduru.github.io/scroll-drama/#studies)

[Optik heykeli döndür](https://hemreduru.github.io/scroll-drama/) · [Çatıyı kaldır](https://hemreduru.github.io/scroll-drama/#structure) · [Yazıyı değiştir](https://hemreduru.github.io/scroll-drama/#type) · [Kırma’yı Python ile çalıştır](examples/pavilion)

## Kendi projen için örnek istekler

> $scroll-drama ile mevcut ürün sayfamı yenile. Kaydırdığımda objektifin halkası diyafram göstergesine dönüşsün. Satın alma bağlantısını koru. Telefon görünümünü ve geri kaydırmayı kontrol et.

> $scroll-drama ile Türkçe bir mimari portfolyo hazırla. Kâğıt üzerindeki turuncu kat çizgisi yapının çatı sırtına dönüşsün. Python şablonlarını koru. Hareketi azaltan ziyaretçiler başlangıç ve bitiş çizimlerini görebilsin.

> $scroll-drama ile bu rapora hareketli başlıklar tasarla. Yalnızca HTML ve CSS kullan. Kaydırma animasyonlarını desteklemeyen tarayıcılarda fotoğrafın tamamı görünsün.

## İçerik

- [Beş sahne tarifi](skills/scroll-drama/references/shots.md) görsel odağı, katmanları ve geçişleri tarif eder.
- [Teknoloji rehberi](skills/scroll-drama/references/runtime.md) mevcut yapıya göre CSS, SVG, Canvas, GSAP, Motion veya WebGL seçeneklerini ele alır.
- [Kontrol listesi](skills/scroll-drama/references/review.md) mobil görünümü, klavyeyi, ters kaydırmayı ve azaltılmış hareketi kapsar.
- [Kırma](examples/pavilion) bu beceriyle üretilen Türkçe bir Python ve SVG örneğidir. Klasörde `python app.py` komutunu çalıştırıp [yerel sayfayı aç](http://127.0.0.1:8000/).

Beceri için ücretli servis veya API anahtarı gerekmez. Kullandığın kodlama ajanının kendi kullanım koşulları geçerlidir.

[MIT](LICENSE) © 2026 hemreduru. Demo sayfasındaki Familjen Grotesk yazı tipi [SIL Open Font License](docs/OFL.txt) kapsamındadır.
