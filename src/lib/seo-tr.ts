/**
 * Métadonnées des pages en turc (title, description, h1, resume), même ordre
 * et mêmes chemins canoniques français que les blocs de seo.ts. Tenu à part
 * pour que seo.ts ne dépasse pas une taille lisible.
 */
import type { PageSeoDraft } from './seo.ts'

export const pagesSeoTrDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'VellumPDF yasal bilgileri — yayıncı, barındırma, hukuk',
    description:
      'VellumPDF’i kim yayınlıyor, site nerede barındırılıyor, belgelerinize ne oluyor ve hangi hukuk uygulanıyor. Cenevre’nin Carouge kentinde kurulu yayıncı.',
    h1: 'Yasal bilgiler',
    resume:
      'VellumPDF, Cenevre kantonunun Carouge kentinde kurulu bir şahıs işletmesi olan DOGBE MULTISYSTEM tarafından yayınlanmaktadır. Bu sayfa yayıncının tam kimliğini, posta adresini, iletişim adresini, sitenin barındırma sağlayıcısını ve uygulanacak hukuku belirtir. VellumPDF ile işlenen belgeler iletilmez veya saklanmaz: yalnızca sitenin kendi dosyaları barındırılır.',
  },
  {
    path: '/conditions',
    title: 'VellumPDF genel şartları — Cabinet lisansı, İsviçre',
    description:
      'Yıllık VellumPDF Cabinet lisansı neleri içerir, nasıl yenilenir ve feshedilir, yayıncı neyi garanti eder. İsviçre hukuku, yetkili mahkeme Cenevre.',
    h1: 'Genel şartlar',
    resume:
      'vellumpdf.ch genel şartları, PDF araçlarının ücretsiz kullanımını ve yıllık VellumPDF Cabinet lisansını düzenler: lisansın içeriği, Stripe tarafından tahsil edilen İsviçre frangı cinsinden fiyat, vadeden önce herhangi bir zamanda ücretsiz fesih imkanı olan yıllık yenileme, elektronik teslimat, sorumluluğun lisans tutarıyla sınırlandırılması ve yetkili mahkeme olarak Cenevre. Yayıncı, Carouge’da kurulu bir şahıs işletmesi olan DOGBE MULTISYSTEM’dir.',
  },
  {
    path: '',
    title: 'VellumPDF — Ücretsiz PDF, %100 gizli',
    description:
      'Tarayıcınızda ücretsiz ve sınırsız PDF araçları: birleştirin, karartın, imzalayın, OCR yapın. Belgeleriniz cihazınızdan asla çıkmaz.',
    h1: 'Ücretsiz PDF araçları',
    resume:
      'VellumPDF, işlemi tamamen kullanıcının tarayıcısında gerçekleşen bir PDF araçları paketidir. Birleştirme, bölme, dönüştürme, metin tanıma, karartma, imzalama, şifreleme ve mevcut metni değiştirme yerel olarak yapılır: hiçbir dosya bir sunucuya iletilmez, kaydedilmez veya görüntülenmez. Araçlar ücretsizdir, boyut sınırı yoktur ve hesap oluşturmayı gerektirmez.',
  },
  {
    path: '/outils',
    title: 'Ücretsiz ve yerel PDF araçları — VellumPDF',
    description:
      'PDF’lerinizi düzenleyin, dönüştürün, düzenleyin, koruyun ve optimize edin. Her araç tarayıcınızda çalışır: dosya gönderimi yok, bekleme yok, hesap yok.',
    h1: 'Tüm araçlar, hiçbir taviz.',
    resume:
      'Paket, PDF belgelerinin sayfa düzenlemesini, dönüştürülmesini, düzenlenmesini, korunmasını ve optimize edilmesini kapsar. Her araç, dosya gönderimi veya kayıt olmadan, tarayıcıda yerel olarak çalışır.',
  },
  {
    path: '/tarifs',
    title: 'Fiyatlar: herkes için ücretsiz, isteğe bağlı lisans — VellumPDF',
    description:
      'Ücretsiz ve sınırsız araçlar. VellumPDF Cabinet, yerel işleme beyanını, iç ağ kurulumunu ve yazılı desteği ekler.',
    h1: 'Sizin için ücretsiz. Kanıtlaması gerekenler için ücretli.',
    resume:
      'VellumPDF’in tüm araçları ücretsizdir, kotasız ve hesapsızdır, çünkü işlem kullanıcının cihazında gerçekleşir ve hiçbir sunucu maliyeti doğurmaz. Mesleki sır yükümlülüğüne tabi kuruluşlara yönelik ücretli teklif, işleme faaliyetleri kaydı (nLPD/GDPR) için yazılı bir yerel işleme beyanı, iç ağa kurulabilen bir sürüm, müşterinin görsel kimliği ve yazılı destek sunar.',
  },
  {
    path: '/confidentialite',
    title: 'Gizlilik: dosyalarınız sizde kalır — VellumPDF',
    description:
      'VellumPDF, PDF’leri tarayıcınızda işler. Dosya gönderimi yok, sunucu yok, saklama yok. Ağ sekmesinde on saniyede doğrulanabilir.',
    h1: 'Belgeleriniz bizi ilgilendirmez.',
    resume:
      'VellumPDF’in araçları, kullanıcının tarayıcısı tarafından çalıştırılan JavaScript ve WebAssembly ile yazılmıştır. Program kullanıcıya doğru yolculuk eder, asla tersi değil: belge onun cihazında kalır. Bu mimari, üçüncü bir tarafa her türlü veri aktarımını ortadan kaldırır ve bir işlem sırasında geliştirici araçlarının Ağ sekmesi gözlemlenerek doğrulanabilir.',
  },
  {
    path: '/attestation',
    title: 'GDPR kaydı için PDF işleme belgesi — VellumPDF',
    description:
      'PDF’lerinizin yerel işlenmesini açıklayan, kaydınıza ekleyeceğiniz bir belgeyi ücretsiz oluşturun. Tarayıcınızda, saniyeler içinde üretilir.',
    h1: 'Bir kayıt bir yanıt gerektirir.',
    resume:
      'Bu sayfa, VellumPDF kullanımını açıklayan bir işleme belgesi oluşturur: yerel olarak gerçekleştirilen işlemler, alıcı yok, İsviçre dışına aktarım yok, saklama yok. Belge tarayıcıda oluşturulur ve işleme faaliyetleri kaydına eklenebilir. Aracın işleyişini açıklar ve ne hukuki danışmanlık ne de bir sertifika oluşturur.',
  },
  {
    path: '/faq',
    title: 'Sık sorulan sorular — VellumPDF',
    description:
      'Dosyalarınız bir sunucuya mı gönderiliyor? Gerçekten ücretsiz mi? Karartma kalıcı mı? Yanıtlar, dolaysız olarak.',
    h1: 'Merak ettiğiniz her şey.',
    resume:
      'Yerel işleme, ücretsizlik, boyut sınırları, çevrimdışı çalışma, kalıcı karartma ve dış hizmetler olmadan metin tanıma hakkındaki yaygın soruların yanıtları.',
  },
  {
    path: '/metiers/avocats',
    title: 'Avukatlar ve noterler için PDF araçları — VellumPDF',
    description:
      'Bir belgeyi karartın, iki sözleşmeyi karşılaştırın, bürodan hiçbir şey çıkmadan bir senedi imzalayın. Yerel işleme, mesleki sırla uyumlu.',
    h1: 'Mesleki sır dışarıdan sağlanamaz.',
    resume:
      'Sıradan bir çevrimiçi PDF paketi kullanan bürolar, müvekkillerinin belgelerini belgelenmesi gereken bir veri işleme oluşturan harici bir tedarikçiye emanet eder. VellumPDF, karartma, dosya birleştirme, sürüm karşılaştırma ve imzalamayı doğrudan iş istasyonunda gerçekleştirir, bu da bu üçüncü taraf işlemesini ortadan kaldırır. VellumPDF hukuki danışmanlık veya bir sertifika değildir ve büronun kaydının yerini tutmaz.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Mali müşavirler ve muhasebeciler için PDF araçları — VellumPDF',
    description:
      'Elli faturayı tek seferde işleyin, taranmış belgelerin metnini tanıyın, arşivleyin — mali veriler büronuzdan çıkmadan.',
    h1: 'Müvekkillerinizin hesapları evde kalır.',
    resume:
      'Mali müşavirlik büroları, isimli ve mali belgelerin büyük hacimleriyle uğraşır. VellumPDF, dosyaları bir tedarikçiye göndermeden, iş istasyonunda toplu işleme, metin tanıma, sıkıştırma ve sayfa çıkarmaya olanak tanır. VellumPDF hukuki danışmanlık veya bir sertifika sunmaz.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'İK ve bordro için PDF araçları — VellumPDF',
    description:
      'Maaş bordroları, iş sertifikaları, başvuru dosyaları: bu kişisel verileri bir çevrimiçi hizmete göndermeden karartın, düzeltin ve koruyun.',
    h1: 'En gizli İK dosyası, hiçbir yere gitmeyendir.',
    resume:
      'İK departmanları hassas kişisel verilerle uğraşır. VellumPDF, bir dosyayı karartmaya, bir iş sertifikasını düzeltmeye, bir maaş bordrosu grubunu bölmeye ve bir gönderimi korumaya, tümü iş istasyonunda, harici bir tedarikçiye iletim olmadan olanak tanır.',
  },
  {
    path: '/metiers/sante',
    title: 'Muayenehaneler ve sigortalar için PDF araçları — VellumPDF',
    description:
      'Göndermeden önce bir raporu karartın, taranmış bir raporu aranabilir yapın, bir dosya oluşturun — hiçbir sağlık verisi muayenehaneden çıkmadan.',
    h1: 'Hekimlik sırrı muayenehane kapısında bitmez.',
    resume:
      'Sağlık verileri en hassas veriler arasındadır. VellumPDF, belgelerin karartılmasını, metin tanınmasını, birleştirilmesini ve korunmasını, harici bir hizmete iletim olmadan, sağlık çalışanının cihazında gerçekleştirir. VellumPDF hiçbir tıbbi tavsiye veya sertifika sunmaz.',
  },
  {
    path: '/etude',
    title: 'PDF’leriniz nereye gidiyor? Ağ ölçümü — VellumPDF',
    description:
      'Aynı PDF’i iLovePDF, PDF2Go ve PDF24’e bırakıp ağ trafiğini kaydettik: dosya bırakılır bırakılmaz Alman sunucularına gidiyor.',
    h1: 'PDF’leriniz nereye gidiyor?',
    resume:
      '29 Ağustos 2026’da İsviçre’den yapılan bir ağ ölçümü çalışması. Aynı sentetik test PDF’i, her giden isteği kaydeden özel donanımlı bir tarayıcıda, çeşitli çevrimiçi PDF hizmetlerinin sıkıştırma aracına bırakıldı. Sonuçlar: iLovePDF dosyayı, herhangi bir tıklamadan önce, bırakılır bırakılmaz api110.ilovepdf.com’a (OVH, Almanya) iletiyor; PDF2Go, Microsoft Clarity’ye eşzamanlı bir istekle birlikte www12.pdf2go.com’a (Hetzner, Nürnberg); PDF24, ekranda «Secure» uyarısı gösterilmesine rağmen filetools14.pdf24.org’a (Hetzner, Nürnberg). Smallpdf bu yöntemle ölçülemedi ve sonuca dahil edilmedi. VellumPDF ise aynı testte hiçbir ağ isteği vermedi: işlem cihazda gerçekleştirilir. Bu hizmetlerin duyurduğu silme işlemi, iletimin yerine değil, ardından gerçekleşir.',
  },
  {
    path: '/alternatives',
    title: 'iLovePDF, Smallpdf ve Adobe’ye alternatif — VellumPDF',
    description:
      'Aynı işlemler — birleştirme, sıkıştırma, dönüştürme, imzalama — ama dosyalarınız cihazınızdan asla çıkmaz. Çevrimiçi paketlerle dürüst karşılaştırma.',
    h1: 'Aynı araçlar. Dosyalarınız için başka bir yol.',
    resume:
      'Bu sayfa VellumPDF’i çevrimiçi PDF paketleriyle — iLovePDF, Smallpdf, çevrimiçi Adobe Acrobat, PDF24 — karşılaştırır. Fark kalite değil, mimaridir: bu hizmetler dosyayı kendi sunucularına gönderir ve bir süre sonra siler, VellumPDF ise işlemi tarayıcıda, cihazda, iletim olmadan gerçekleştirir. Sonuçlar: hesap yok, kota yok, filigran yok, çevrimdışı çalışma ve yalnızca bağlantıyı keserek yapılabilen bir doğrulama.',
  },
  {
    path: '/bourse',
    title: 'PDF burs dosyası: karart, birleştir, gönder — VellumPDF',
    description:
      'Bir banka ekstresi istenen bakiyeden fazlasını anlatır. İstenmeyeni gizleyin, her kişinin belgelerini tek bir PDF’te toplayın, süreye uyun. Ücretsiz.',
    h1: 'Bir burs için önce banka hesabınızı göstermeniz gerekir.',
    resume:
      'Burs, konut yardımı, kantonal ödenek: form yalnızca bir bakiye veya tek bir satır ister, ancak bunu kanıtlamak için tam bir banka ekstresi, ebeveynlerin vergi beyannamesi, bazen bir boşanma kararı ister. Belgeler birden çok kişiden, birden çok biçimde, uzatılamayan bir kantonal süre içinde gelir. Bu üç durum tarayıcıda, hesap ve kota olmadan çözülür — ve hiçbiri cihazınızdan çıkmaz.',
  },
  {
    path: '/memoire',
    title: 'PDF/A’da tez: birleştir, numaralandır, dönüştür — VellumPDF',
    description:
      'Gövde, ekler, imzalı beyan: tek bir dosya, sürekli sayfa numaralandırması, doğru bir içindekiler dizini ve kütüphanenin istediği PDF/A. Ücretsiz, hesapsız.',
    h1: 'Tez teslimi yarın sabah, tek bir PDF/A içinde.',
    resume:
      'Metnin gövdesi, ekler, imzalı özgünlük beyanı ve taranmış staj sertifikası: farklı zamanlarda yazılmış dört belge, göndermeden önce tek bir dosyada birleştirilmesi gerekir. Sekreterlik veya kütüphane genellikle arşivleme için bir PDF/A, sürekli bir sayfa numaralandırması ve gerçek sayfalara karşılık gelen bir içindekiler dizini ister — bir metin işlemcinin tek başına çözemeyeceği üç gereklilik. Her şey burada, tarayıcıda, hesapsız ve bir sunucuya hiçbir şey göndermeden gerçekleşir.',
  },
  {
    path: '/logement',
    title: 'Yeniden gönderilmeye hazır PDF kira dosyası — VellumPDF',
    description:
      'Eğik çekilmiş bir kimlik belgesi, gönderilecek on emlakçı, e-posta başına azami bir boyut. Düzeltin, birleştirin, fazlasını gizleyin. Ücretsiz.',
    h1: 'Bir kira dosyası bir kez hazırlanır, on kez gönderilir.',
    resume:
      'İsviçre’de aynı kira dosyası birkaç gün içinde birden çok emlakçıya gönderilir: kimlik belgesi, maaş bordroları, icra kayıtları belgesi, bazen bir işveren beyanı. Bu belgeler hassastır, kesin bir boyutun altında tek bir PDF’e sığması gerekir ve her gönderimde yeniden birleştirmek yerine bir kez hazırlanır. Tarayıcıda çözülen üç somut an — belgeleriniz hiçbir yere gitmez.',
  },
  {
    path: '/candidature',
    title: 'PDF başvuru dosyası: reddedildi, birleştirilecek — VellumPDF',
    description:
      'Portal dosyanızı mı reddediyor? Sıkıştırın, sınırın altında bölün, belgeleri tek bir PDF’te birleştirin ve fazlasını gizleyin. Ücretsiz, hesapsız.',
    h1: 'Portal, dosyanızı saat 23.40’ta reddediyor.',
    resume:
      'Başvuru, burs, kabul, staj veya kiralama talebi: gönderim platformlarında üç ret nedeni sürekli tekrarlanır — dosya çok hacimli, birden çok belge varken yalnızca tek bir PDF kabul ediliyor, veya istenmeyen bilgilerin gizlenmesi isteniyor. VellumPDF üçünü de tarayıcıda, hesapsız ve kotasız çözer: sıkıştırma, tahmin edilmeyip ölçülen bir sınırın altında bölme, istenen sırayla birleştirme, sayfa numaralandırma, oluşturulan dosyadan metni gerçekten kaldıran karartma ve gönderim gerektirdiğinde PDF/A’ya dönüştürme. Belgeler cihazdan çıkmaz.',
  },
  {
    path: '/etudiants',
    title: 'Öğrenciler için ücretsiz PDF, hesapsız ve kotasız — VellumPDF',
    description:
      'Ağır bir ödevi, ekli bir tezi sıkıştırın, taranmış ders notlarını aranabilir yapın. Ücretsiz, kayıtsız, cihazınızdan hiçbir şey çıkmadan.',
    h1: 'Gece yarısı teslimi bir sunucuya bağlı olmamalı.',
    resume:
      'VellumPDF, bir öğrencinin gerçek durumları için tasarlanmış, hesapsız, günlük kotasız ve filigransız ücretsiz PDF araçlarını bir araya getirir: çok ağır bir dosyayı reddeden bir gönderim, bir teslimin arifesinde birleştirilecek ekler, aramanın çalışmadığı taranmış bir ders notu. İşlem tarayıcıda gerçekleştirilir, bu da sınırların yokluğunu açıklar: finanse edilecek bir sunucu yoktur. Tez, ders notları ve staj sözleşmesi öğrencinin cihazında kalır.',
  },
  {
    path: '/ecoles',
    title: 'Dosya göndermeden okullar ve öğretmenler için PDF — VellumPDF',
    description:
      'Sınavı anonimleştirin, yaprak başına iki sayfa yazdırın, öğrenci dosyası oluşturun. Kurulacak hiçbir şey yok: hiçbir öğrenci verisi bilgisayardan çıkmaz.',
    h1: 'Öğrencilerinizin sınavlarının okuldan çıkmasına gerek yok.',
    resume:
      'VellumPDF, bilgisayarlara hiçbir şey kurmadan bir okula PDF araçları sunar: kilitli makinelerde bile güncel bir tarayıcı yeterlidir. Öğrenci belgeleri — karneler, raporlar, kayıt formları, değerlendirmeler — yerel olarak işlenir, bu da bir tedarikçiye aktarımı ve dolayısıyla işleme faaliyetleri kaydına dahil edilmesi gereken işleyeni ortadan kaldırır. Araçlar ücretsizdir ve kotasızdır; Cabinet lisansı yazılı bir beyan ve iç ağa bir kurulum ekler.',
  },
  {
    path: '/outils/lire',
    title: 'Bir PDF’i ücretsiz açın, göndermeden — VellumPDF',
    description:
      'Belgelerinizi tarayıcıda açan ücretsiz PDF okuyucu: yakınlaştırma, döndürme, arama, yazdırma, parola. Hiçbir dosya bir sunucuya gönderilmez.',
    h1: 'Bir PDF oku',
    resume:
      'VellumPDF, kurulacak bir program veya oluşturulacak bir hesap olmadan bir PDF belgesini doğrudan tarayıcıda açar: sayfalar tek tek gösterilir, gezinme için küçük resimler, yakınlaştırma, genişliğe veya tüm sayfaya uydurma, görünümü döndürme ve tüm belgede metin araması. Parola korumalı dosyalar, parolayı yazarak açılır, ve orijinal belge olduğu gibi yazdırılabilir veya indirilebilir. Açma ve görüntüleme cihazınız tarafından hesaplanır: dosya bir sunucuya gönderilmez, kaydedilmez veya görüntülenmez.',
  },
  {
    path: '/outils/formulaire',
    title: 'Bir PDF formunu ücretsiz doldurun, göndermeden — VellumPDF',
    description:
      'Bir PDF formunun alanlarını tarayıcınızda doldurun, ardından yanıtları kilitleyin. Kişisel verileriniz cihazınızdan asla çıkmaz.',
    h1: 'Bir PDF formunu doldur',
    resume:
      'VellumPDF, bir PDF formunun alanlarını — metin, kutular, seçenek düğmeleri, açılır listeler — açar ve doğrudan tarayıcıda doldurmanıza olanak tanır. Bir seçenek, gönderilen belgenin artık değiştirilememesi için yanıtları ardından kilitler. İdari formlar, sözleşmeler, İK anketleri: girdiğiniz veriler cihazınızda kalır, hiçbir sunucu bunların geçtiğini görmez.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Bir PDF’in metnini ücretsiz düzenleyin, göndermeden — VellumPDF',
    description:
      'Bir PDF’te zaten yazılmış metni düzeltin: bir bölüme tıklayın ve yeniden yazın. Önceki metin dosyadan gerçekten kaldırılır. Ücretsiz, tarayıcınızda.',
    h1: 'Bir PDF’in metnini düzenle',
    resume:
      'VellumPDF, kurulacak bir program olmadan bir PDF belgesinin mevcut metnini düzeltmenize olanak tanır. Tespit edilen her bölüm düzenlenebilir hale gelir: üzerine tıklarsınız, yeniden yazarsınız ve orijinal metin, basitçe kapatılmak yerine oluşturulan dosyadan kaldırılır. İşlem tamamen tarayıcınızda gerçekleşir: belge hiçbir zaman bir sunucuya iletilmez.',
  },
  {
    path: '/outils/caviarder',
    title: 'PDF’te metni gerçekten karartın, ücretsiz — VellumPDF',
    description:
      'Bir PDF’te metni karartmak, metni dosyadan kaldırmaktır, siyah bir dikdörtgenle kapatmak değil. VellumPDF bunu tarayıcınızda, gönderim veya hesap olmadan yapar.',
    h1: 'Bir PDF’te metin karart',
    resume:
      'Bir PDF’te metni karartmak, bir bölümü kapatmak değil, kaldırmaktır: VellumPDF’in tamamen tarayıcıda yaptığı şey budur. Her sayfanın önizlemesi üzerinde, gizlenecek alanın üzerine bir dikdörtgen çizer ve onaylarsınız: belirtilen metin oluşturulan dosyadan kaybolur, bunu kararan alan üzerinde basit bir kopyala-yapıştır denemek kanıtlamaya yeter. Varsayılan bir mod ayrıca gizlenecek IBAN, sosyal güvenlik numarası, e-posta, telefon veya tarihleri tek seferde tespit etmeyi önerir, onaylamadan önce gözden geçirme ile. Taranmış bir belge aynı şekilde karartılır; otomatik tespit ise, gerekirse karakter tanımayla elde edilen bir metin katmanına ihtiyaç duyar. Dosya hiçbir zaman cihazınızdan çıkmaz.',
  },
  {
    path: '/outils/ocr',
    title: 'Ücretsiz PDF OCR, dosyayı göndermeden — VellumPDF',
    description:
      'PDF OCR: metin tanıma, belgeyi aranabilir ve kopyalanabilir hale getirir, Yunanca, Kiril, Arapça ve Çince dahil yüzden fazla dilde.',
    h1: 'Metin tanıma (OCR)',
    resume:
      'Bir belgeyi OCR’dan geçirmek, ona aranabilir ve kopyalanabilir bir metin geri kazandırmaktır: VellumPDF bunu taranmış bir PDF’ten veya JPG ya da PNG biçiminde basit bir fotoğraftan yapar. Tanıma motoru, dış bir yapay zeka hizmeti yerine VellumPDF alan adında barındırılan dosyalarla tarayıcıda çalışır ve orijinal sayfa düzenini koruyan aranabilir bir PDF üretir. Yüzden fazla dil sunulur: Fransızca, Almanca, İtalyanca, İngilizce, İspanyolca ve Portekizce VellumPDF tarafından sunulur, diğerleri (Lehçe, Yunanca, Rusça, Arapça, Çince, Japonca…) ilk kullanımda modeli bir kez Tesseract projesinin genel deposundan indirir; aranabilir PDF’in metin katmanı tüm yazı sistemleri için geçerlidir ve sonuca, eğik veya düşük kaliteli bir taramayı işaret etmek için bir güven yüzdesi eşlik eder. İşlem belge belge yapılır; dosya cihazınızdan çıkmaz.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Korumalı bir PDF’in kilidini ücretsiz açın — VellumPDF',
    description:
      'Meşru erişiminiz olan bir PDF’in parolasını ve kısıtlamalarını kaldırın. Yerel işleme, dosyayı göndermeden.',
    h1: 'Bir PDF’in kilidini aç',
    resume:
      'Bu araç, parolasını bildiğiniz veya meşru sahibi olduğunuz bir PDF belgesinin şifrelemesini ve kısıtlamalarını kaldırır. İşlem tarayıcınızda gerçekleşir, dosya bir sunucuya iletilmeden.',
  },
  {
    path: '/outils/fusionner',
    title: 'Dosya göndermeden PDF’leri ücretsiz birleştirin — VellumPDF',
    description:
      'PDF, JPG veya PNG görselleri ve Word ya da Excel dosyalarını seçtiğiniz sırayla tek bir PDF’te birleştirin. Ücretsiz ve sınırsız, cihazınızdan hiçbir şey çıkmadan.',
    h1: 'PDF’leri birleştir',
    resume:
      'Birden çok PDF’i tek bir belgede birleştirmek veya kaynaştırmak, dağınık bir başvuru dosyasını, faturaları veya taramaları bir araya getirmeye yarar. VellumPDF’te dosyalarınızı bırakın, listenin oklarıyla yeniden sıralayın — veya ada ya da tarihe göre otomatik sıralayın — ve bu sırayla tek bir PDF elde edin. Uzak bir sunucu yerine kendi cihazınız montajı hesapladığı için ne dayatılan bir boyut sınırı, ne sıra bekleme, ne de oluşturulacak bir hesap vardır. Elde edilen dosya, orijinal belgelerin meta verilerini veya yer imlerini korumaz; gerekirse bunları yeniden oluşturun.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Bir PDF’i ücretsiz olarak yerel şekilde PDF/A’ya dönüştürün — VellumPDF',
    description:
      'Uzun vadeli arşivleme için PDF/A-2B dönüştürme, iki modda: uyumlu (veraPDF ile doğrulanmış ISO 19005-2 standardı) veya metni koruyan sadık mod.',
    h1: 'PDF/A’ya dönüştür',
    resume:
      'VellumPDF, bir belgeyi PDF/A-2B biçiminde uzun vadeli arşivleme için hazırlar; sayfaları rasterize eden ve veraPDF ile doğrulanmış ISO 19005-2 uygunluğuna sahip uyumlu mod ile metni koruyan ancak uygunluğu garanti etmeyen sadık mod arasında seçim yapabilirsiniz. Dönüştürme cihazınızda gerçekleşir, hiçbir dosya bir sunucuya gönderilmeden.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Bir PDF dosyasını ücretsiz olarak yerel şekilde oluşturun — VellumPDF',
    description:
      'Belgelerinizi tek bir PDF’te birleştirin: kapak sayfası, içindekiler, sayfa numaraları, yer imleri ve portalın azami boyutu. Cihazınızdan hiçbir şey çıkmaz.',
    h1: 'Bir dosya oluştur',
    resume:
      'VellumPDF, bir başvuru, burs veya kiralama dosyasının belgelerini tek bir belgede birleştirir: her parça PDF’e dönüştürülür — PDF, telefon fotoğrafı, Word, Excel veya PowerPoint dosyası — ve bir kapak sayfasından sonra, iki parçadan itibaren her birinin gerçek sayfa numarasını veren bir içindekiler dizininden sonra, seçilen sırada yerleştirilir. Sayfalar numaralandırılır, belge başına bir yer imi yerleştirilir ve başlık meta verilere yazılır. Bir portal profili ardından kendi kısıtlamasını uygular: dosya kayıtlı azami boyutu aşarsa, VellumPDF onu kademeli olarak sıkıştırır ve hangisini seçtiğini belirtir; zorunlu bir belge eksikse, siz açıkça istemedikçe dosyayı oluşturmayı reddeder. Görüntülenen her portal gerekliliği, okunduğu sayfanın adresini ve inceleme tarihini belirtir. Her şey tarayıcınızda gerçekleşir: hiçbir belge bir sunucuya gönderilmez.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Bir PDF’in sayfalarını ücretsiz olarak ikiye bölün — VellumPDF',
    description:
      'Taranmış bir kitabın veya defterin çift sayfalarını tek sayfalara ayırın. Sol/sağ veya üst/alt, metin bozulmadan, hiçbir şey göndermeden.',
    h1: 'Sayfaları ikiye böl',
    resume:
      'Açık taranmış bir kitap veya defter, iki sayfayı içeren bir PDF sayfası üretir. VellumPDF her sayfayı, seçilen okuma sırasına göre sol ve sağ veya üst ve alt olmak üzere iki yarıya böler ve tek başına taranmış bir kapağın bütün kalması için yalnızca yatay sayfaları kesebilir. Hiçbir görsel yeniden hesaplanmaz: her yarı orijinal içeriği korur, metin seçilebilir kalır ve dosya cihazınızdan çıkmaz.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Bir PDF’i web için (doğrusallaştırma) ücretsiz optimize edin — VellumPDF',
    description:
      'İlk sayfanın bir sitede indirme bitmeden görünmesi için bir PDF’i doğrusallaştırın. Kayıpsız ve dosyayı göndermeden.',
    h1: 'Bir PDF’i web için optimize et',
    resume:
      'Bir sitede yayımlanan bir PDF, genellikle ilk sayfa görünmeden önce tamamen indirilir. «Fast Web View» olarak da adlandırılan doğrusallaştırma, görüntüleyicinin ilk baytlardan itibaren ilk sayfayı göstermesi için dosyayı yeniden sıralar. VellumPDF bunu, tarayıcınızda çalışan qpdf ile uygular ve içeriğe, metne veya yer imlerine dokunmadan dosyayı sıkıştırır.',
  },
  {
    path: '/outils/compresser',
    title: 'PDF’i ücretsiz sıkıştırın, dosyayı göndermeden — VellumPDF',
    description:
      'Bir PDF’i sıkıştırın ve seçtiğiniz kalite düzeyinde boyutunu küçültün. Yerel ve ücretsiz işleme: dosyalarınız cihazdan çıkmaz.',
    h1: 'Bir PDF’i sıkıştır',
    resume:
      'Bir PDF’in boyutunu küçültmek, genellikle e-posta ile göndermeye veya çevrimiçi bir formun sınırına uymaya yarar. VellumPDF dört düzey sunar: varsayılan ayar olan «Önerilen», yalnızca çok ağır görselleri yeniden sıkıştırır ve metni seçilebilir tutar; «Hafif» dosyayı kayıpsız yeniden yazar; «Dengeli» ve «Azami» her sayfayı JPEG görüntüsü olarak rasterize eder, bu da boyutu daha fazla küçültür ama metni seçilemez bırakır — bir tarama için kullanışlıdır, bir metin belgesi için daha az. Sıradan çevrimiçi araçların aksine, hiçbir dosya bir sunucuya gönderilmez: bir PDF’i bedavaya sıkıştırmak tamamen tarayıcınızda, hesapsız ve dayatılan bir boyut sınırı olmadan gerçekleşir.',
  },
  {
    path: '/outils/diviser',
    title: 'Bir PDF’i ücretsiz olarak sayfa aralıklarına bölün — VellumPDF',
    description:
      'Bir PDF’i sayfa aralıklarına, sayfa sayfa, düzenli bloklara veya tek ve çift sayfalara bölün. Yerel işleme, ücretsiz ve sınırsız.',
    h1: 'Bir PDF’i böl',
    resume:
      'VellumPDF, belirttiğiniz sayfa aralıklarına göre bir PDF belgesini birden çok ayrı dosyaya böler, örneğin bir dosyada 1’den 3’e kadar sayfalar, başka bir dosyada 4’ten 10’a kadar sayfalar. Her aralık, hemen indirilmeye hazır temiz bir PDF üretir. Bölme tarayıcınızda yapılır, belge bir sunucuya aktarılmadan.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Bir PDF’ten sayfaları ücretsiz çıkarın — VellumPDF',
    description:
      'Uzun bir PDF’te tutulacak sayfaları seçin ve onları yeni bir belgeye aktarın. Tamamen yerel işleme: hiçbir dosya bir sunucudan geçmez.',
    h1: 'Bir PDF’ten sayfaları çıkar',
    resume:
      'Bu araç, bazen hacimli bir PDF belgesinde yalnızca yararlı sayfaları seçmenize ve onları yeni bir dosyaya aktarmanıza olanak tanır. Seçim, dışa aktarmadan önce sayfalar belirtilerek yapılır. Çıkarma, orijinal belgenin önceden gönderilmesi olmadan tarayıcınız tarafından hesaplanır.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Bir PDF’ten sayfaları ücretsiz silin — VellumPDF',
    description:
      'Bir PDF’ten çıkarılacak sayfaları seçin; diğerleri sırayla korunur. Yerel, ücretsiz ve sınırsız işleme, dosyayı aktarmadan.',
    h1: 'Bir PDF’ten sayfaları sil',
    resume:
      'Bu araç, tek bir sayfa veya birden çok aralık olsun, bir PDF belgesinden çıkarmak istediğiniz sayfaları belirtmenize olanak tanır. Kalan sayfalar, oluşturulan dosyada orijinal sırayı korur. Silme, belgenin önceden gönderilmesi olmadan tarayıcınızda hesaplanır.',
  },
  {
    path: '/outils/organiser',
    title: 'Bir PDF’in sayfalarını ücretsiz düzenleyin — VellumPDF',
    description:
      'Bir PDF’i düzenleyin: küçük resimlerden yeniden sıralayın veya sayfaları silin, ardından dışa aktarın. Ücretsiz, tarayıcınızda, dosyayı göndermeden.',
    h1: 'Bir PDF’in sayfalarını düzenle',
    resume:
      'VellumPDF ile bir PDF’i düzenlemek, sayfa numarasına göre körlemesine değil, küçük resimlerden yeniden sıralamak veya sayfaları kaldırmak anlamına gelir. Her sayfa önizlemede görünür; yeni yerine sürüklenir veya iki okla taşınır, bir düğme onu çeyrek tur döndürür, başka biri boş bir sayfa ekler, sonuncusu kaldırır, ve kaldırılan bir sayfa dışa aktarıma kadar gri olarak görünür kalır ve hâlâ geri getirilebilir. Bu görsel düzenleme, bir sayfanın içeriğini yalnızca belgedeki konumundan tahmin etmeyi engeller. Yalnızca bir sayfayı çoğaltmak başka bir araç gerektirir. Yeniden sıralama, dosyayı aktarmadan veya hesap oluşturmadan, tarayıcınızda yerel olarak hesaplanır.',
  },
  {
    path: '/outils/pivoter',
    title: 'Bir PDF’in sayfalarını ücretsiz döndürün — VellumPDF',
    description:
      'Eğik bir taramayı veya baş aşağı bir sayfayı düzeltin: tüm belgeyi veya yalnızca seçilen sayfaları döndürün. Ücretsiz, yerel, saniyeler içinde.',
    h1: 'Bir PDF’i döndür',
    resume:
      'Bu araç, bir PDF’in sayfalarını 90°, 180° veya 270° döndürür, tüm belgede veya yalnızca bir sayfa seçiminde — kötü yönlendirilmiş bir taramadan sonra kullanışlıdır. Döndürme tarayıcıda anında uygulanır ve oluşturulan dosya indirmeye hazır olur. Hiçbir şey bir sunucuya gönderilmez.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Bir PDF’i ücretsiz olarak A4’e yeniden boyutlandırın — VellumPDF',
    description:
      'Bir A3 PDF’i A4’e dönüştürün, veya tüm sayfaları aynı biçime standartlaştırın — A0’dan A6’ya, Letter veya özel ölçü. Ücretsiz, tarayıcınızda.',
    h1: 'Bir PDF’i yeniden boyutlandır',
    resume:
      'Bir PDF’i yeniden boyutlandırmak, tüm sayfaları tek bir biçime — A0’dan A6’ya, Letter, özel bir biçime veya kişiselleştirilmiş bir ölçeğe — göre ölçeklendirir, bu da örneğin bir A3 PDF’i bir ofis yazıcısında yazdırmadan önce A4’e dönüştürmenize olanak tanır. Her sayfanın içeriği aynı oranlarda ölçeklendirilir, ardından gerilmeden veya kesilmeden eşit kenar boşluklarıyla ortalanır; dikey veya yatay yönlendirme, varsayılan olarak her sayfanınkini izler veya tümüne uygulanır. Bu araç, yazdırmadan önce farklı sayfalara sahip bir belgeyi standartlaştırmak için özellikle kullanışlıdır. Hesaplama tamamen tarayıcınızda, bedavaya ve bir sunucuya aktarım olmadan yapılır.',
  },
  {
    path: '/outils/livret',
    title: 'Çevrimiçi ücretsiz bir PDF kitapçığı oluşturun — VellumPDF',
    description:
      'Bir PDF’in iki veya dört sayfasını her yaprağa yerleştirin, daha az kağıt harcayarak bir belge yazdırın. Yerel işleme, ücretsiz ve sınırsız.',
    h1: 'Bir kitapçık oluştur',
    resume:
      'Bu araç, bir kitapçık cildine uygun doğru sırayla, bir PDF belgesinin iki veya dört sayfasını her basılı yaprakta gruplar. Yazdırma için gereken yaprak sayısı aynı ölçüde azalır. Sayfa düzeni tarayıcınızda hesaplanır, belge bir sunucuya gönderilmeden.',
  },
  {
    path: '/outils/poster',
    title: 'Bir PDF’i poster olarak ücretsiz yazdırın — VellumPDF',
    description:
      'Bir PDF sayfasını, yazdırıp yapıştırmak için bindirme ve kesim işaretleriyle A4, A3 veya Letter yaprak ızgarasına dağıtın. Yerel, ücretsiz.',
    h1: 'Poster olarak yazdır',
    resume:
      'VellumPDF, bir PDF sayfasını büyütür ve yazdırmadan sonra büyük formatlı bir afiş elde etmek için birleştirilen birden çok A4, A3 veya Letter yaprağa dağıtır — büyük formatlı bir yazıcı olmadan kullanışlıdır. Yapraklar arasında ayarlanabilir bir bindirme yapıştırmayı kolaylaştırır, ve isteğe bağlı kesim işaretleri nerede kesileceğini ve her yaprağın nasıl yönlendirileceğini gösterir. Hesaplama tarayıcınızda, belgeyi bir sunucuya göndermeden yapılır.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Bir PDF’i matbaa için ücretsiz hazırlayın — VellumPDF',
    description:
      'Matbaaya göndermeden önce bir PDF’e taşma payı, kesim ve kayıt işaretleri ekleyin. TrimBox ve BleedBox otomatik ayarlanır. Yerel, ücretsiz.',
    h1: 'Matbaa için hazırla',
    resume:
      'Bu araç, profesyonel bir matbaanın beklediği öğeleri bir PDF belgesine ekler: seçilen genişlikte bir taşma payı, sayfanın her köşesinde kesim işaretleri ve isteğe bağlı olarak kayıt işaretleri ile bir renk skalası. Dosyanın TrimBox ve BleedBox alanları, genişletilmiş MediaBox’a ek olarak otomatik olarak tanımlanır. Tüm hesaplama tarayıcınızda gerçekleşir, belgeyi bir çevrimiçi hizmete iletmeden.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'PDF’i PNG veya JPG görsellere ücretsiz dönüştürün — VellumPDF',
    description:
      'Bir PDF’in her sayfasını, seçtiğiniz kalite düzeyinde, bir ZIP dosyasında toplanan PNG veya JPG görsel olarak dışa aktarın. Yerel ve ücretsiz dönüştürme.',
    h1: 'PDF’ten görsellere',
    resume:
      'VellumPDF, bir PDF’in her sayfasını, hızlı gönderimden yazdırmaya kadar öngörülen kullanıma göre üç kalite düzeyi mevcut olan bir PNG veya JPG görsel dosyasına dönüştürür. Sonuç, indirmeye hazır bir ZIP dosyasında teslim edilir. Dönüştürme, çevrimiçi bir dönüştürme hizmetinden geçmeden tarayıcınızda gerçekleştirilir.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Bir PDF’in görsellerini ücretsiz çıkarın — VellumPDF',
    description:
      'Bir PDF’e gömülü tüm görselleri kurtarın, her biri bir ZIP içinde ayrı bir dosya olarak dışa aktarılır. Yerel, ücretsiz ve sınırsız işleme.',
    h1: 'Bir PDF’in görsellerini çıkar',
    resume:
      'Bu araç, bir PDF belgesini tarar ve gömülü olan her görseli, belgeye bağlı bırakmak yerine ayrı bir dosya olarak dışa aktarmak üzere kurtarır. Çıkarılan görseller, indirmeye hazır bir ZIP dosyasında toplanır. Çıkarma, PDF’i bir sunucuya iletmeden tarayıcınızda yapılır.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'JPG ve PNG’yi ücretsiz PDF’e dönüştürün — VellumPDF',
    description:
      'Birden çok JPG ve PNG fotoğrafı veya taramayı, seçtiğiniz sırayla tek bir PDF belgesinde birleştirin. Ücretsiz, sınırsız, yerel olarak işlenir.',
    h1: 'Görselden PDF’e',
    resume:
      'Bu araç, birden çok JPG veya PNG görsel dosyasını, iyi düzenlenmiş tek bir PDF belgesinde bir araya getirir — bir dizi fotoğrafı veya taramayı tek bir dosya olarak göndermek için pratiktir. Görselleri sürükler, sırayı ayarlar ve PDF’i elde edersiniz. Her şey tarayıcınızda, harici bir hizmete aktarım olmadan gerçekleşir.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Bir PDF’in metnini .txt olarak ücretsiz çıkarın — VellumPDF',
    description:
      'Bir PDF’teki tüm metni, sayfa sayfa, yeniden kullanılabilir bir .txt dosyasında kurtarın. Yerel çıkarma, belgeyi çevrimiçi göndermeden.',
    h1: 'PDF’ten metne',
    resume:
      'VellumPDF, bir PDF belgesinin metnini çıkarır ve bir metin işlemcide veya başka bir araçta yeniden kullanmak üzere sayfa sayfa düzenlenmiş bir .txt dosyasında sunar. Çıkarma, harici bir yapay zeka hizmetine başvurmadan, dosyada gerçekten bulunan metne dayanır. İşlem tamamen tarayıcınızda gerçekleşir.',
  },
  {
    path: '/outils/compter-mots',
    title: 'PDF kelime sayacı: kelime sayma, ücretsiz — VellumPDF',
    description:
      'PDF’teki kelimeleri ve karakterleri (boşluklu veya boşluksuz) sayfa sayfa ya da belirli bir sayfa aralığında sayın. Ücretsiz, kayıt yok, hiçbir şey gönderilmez.',
    h1: 'PDF kelime sayacı',
    resume:
      'VellumPDF, bir PDF’in kelimelerini, boşluklu ve boşluksuz karakterlerini ve sayfalarını sayar; okuma ve konuşma süresini de tahmin eder. Sayım sayfa sayfa gösterilir ve bir tezin kapak sayfasını ya da kaynakçasını dışarıda bırakmak için belirli bir aralıkla sınırlandırılabilir. Kelime, bir kelime işlemcideki gibi sayılır; Çince, Japonca veya Tayca metin ise tarayıcının sözlüğüyle kelimelere ayrılır. PDF tarayıcınızda okunur ve hiçbir yere gönderilmez.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Bir PDF’i ücretsiz Markdown’a dönüştürün — VellumPDF',
    description:
      'Bir PDF’i yapılandırılmış bir Markdown dosyasına dönüştürün: başlıklar, belgenin yazı tipi boyutundan çıkarılır. Yerel işleme, ücretsiz, gönderim yok.',
    h1: 'PDF’ten Markdown’a',
    resume:
      'VellumPDF, bir PDF’in biçimlendirmesini — yazı tipi boyutu, görsel hiyerarşi — analiz ederek bir başlık yapısı çıkarır ve sade bir metin bloğu yerine iyi düzenlenmiş bir Markdown dosyası üretir. Sonuç, bir belgelendirme editöründe veya bir statik site oluşturucusunda doğrudan yeniden kullanılır. Dönüştürme tamamen tarayıcınızda gerçekleşir.',
  },
  {
    path: '/outils/assistant',
    title: 'Bir PDF’i ücretsiz olarak yerel şekilde özetleyin — VellumPDF',
    description:
      'Bir PDF’i özetleyin, ona bir soru sorun veya bir bölümü çevirin: cihazınızda çalışan, belgeyi göndermeyen küçük bir dil modeli.',
    h1: 'Yerel PDF asistanı',
    resume:
      'VellumPDF, tarayıcınızda bir kez küçük bir dil modeli indirir ve bu model ardından tamamen cihazınızda yanıt verir: özet, bir soruya yanıt, tarih ve tutarların çıkarılması, bir bölümün çevirisi. Belge hiçbir zaman bir sunucuya gönderilmez; yalnızca model, indirmeye tıklamadan önce boyutuyla duyurulur ve başka bir yerden gelir. Kalite, küçük bir modelin kalitesidir, bir hukukçunun değil.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Telefondan bilgisayara: bir PDF aktarın — VellumPDF',
    description:
      'Bir QR kodu okutarak telefondan bilgisayara bir PDF veya bir tarama gönderin: dosya doğrudan bir cihazdan diğerine gider, sunucu veya e-posta olmadan.',
    h1: 'Telefondan bilgisayara',
    resume:
      'VellumPDF bir cihazda bir QR kodu gösterir; diğeri kamerayla okur ve iki tarayıcı, dosyaların iki yönde de geçtiği doğrudan bir bağlantı (WebRTC) açar. Yalnızca sunucumuzun asla görmediği bir anahtarla şifrelenmiş iki küçük eşleştirme mesajı vellumpdf.ch üzerinden geçer. Alınan her dosya SHA-256 parmak iziyle kontrol edilir. Aynı Wi-Fi ağı önerilir: bazı ağlar doğrudan bağlantıları engeller.',
  },
  {
    path: '/outils/editer',
    title: 'Bir PDF’e çevrimiçi ücretsiz not ekleyin — VellumPDF',
    description:
      'Bir PDF’e metin ekleyin, bir bölümü vurgulayın, serbestçe çizin veya bir görseli damga olarak koyun, doğrudan tarayıcıda. Ücretsiz, kurulum yok.',
    h1: 'Bir PDF’e not ekle',
    resume:
      'Bu araç, bir PDF üzerine bir kalemle yazar gibi yazmanıza olanak tanır: belirli bir noktaya metin eklemek, bir bölümü vurgulamak, serbest el çizimi yapmak veya bir görseli damga olarak yerleştirmek. Kurulacak hiçbir program yoktur, not ekleme ekranda yapılır. Notlu belge tarayıcınızda oluşturulur, bir sunucudan geçmeden.',
  },
  {
    path: '/outils/filigrane',
    title: 'Bir PDF’e ücretsiz filigran ekleyin — VellumPDF',
    description:
      'Bir PDF’in sayfalarına metin veya görsel filigranı ekleyin: konum, mozaik, boyut, opaklık, açı, renk ve yazı tipi ayarlanabilir. Yerel, ücretsiz.',
    h1: 'Bir filigran ekle',
    resume:
      'VellumPDF, bir PDF belgesinin tüm sayfalarına veya seçtiklerinize, konum veya mozaik, boyut, opaklık, açı, renk, yazı tipi ve içeriğin üstünde veya altında olan katman üzerinde tam kontrolle bir metin veya görsel (bir logo, bir damga) filigranı ekler. Bir taslağı veya gizli bir belgeyi yaymadan önce işaretlemek için kullanışlıdır. Filigran, belgeyi göndermeden tarayıcınızda dahil edilir.',
  },
  {
    path: '/outils/superposer',
    title: 'İki PDF’i çevrimiçi ücretsiz bindirin — VellumPDF',
    description:
      'İkinci bir PDF’i, ilkinin her sayfasının üstüne veya altına uygulayın: antetli kağıt, sayfa arka planı veya çerçeve. Yerel işleme, ücretsiz.',
    h1: 'İki PDF’i bindir',
    resume:
      'İki PDF’i bindirmek, ikinci belgeyi ilkinin her sayfasına, seçtiğinize göre üstüne veya altına uygular, önceden basılmış antetli bir kağıdın, bir sayfa arka planının veya dekoratif bir çerçevenin etkisini yeniden yaratmak için. «İlk sayfayı tekrarla» modunda, sayfa sayısı ne olursa olsun aynı katman tüm belgeye uygulanır; «sayfa sayfa» modunda, katman sayfa sayfa takip eder. Arka plan altına, bir bahsetme veya çerçeve görünür kalmak için daha çok üstüne uygundur. İki PDF dosyası, tamamen tarayıcınızda, bedavaya ve bir sunucuya gönderim olmadan işlenir.',
  },
  {
    path: '/outils/numeroter',
    title: 'Bir PDF’in sayfalarını ücretsiz numaralandırın — VellumPDF',
    description:
      'Bir PDF’e sayfa numaralandırması ekleyin: altı konum, özel biçim, yazı tipi, renk, kenar boşluğu ve karşılıklı sayfalar. Ücretsiz, yerel.',
    h1: 'Sayfaları numaralandır',
    resume:
      'Bu araç, altı üst veya alt konum, özelleştirilebilir bir biçim, yazı tipi, renk, kenar boşluğu, ayarlanabilir bir ilk ve son sayfa ve karşılıklı sayfalar modu ile — profesyonel bir matbaanın yapacağı gibi — bir PDF belgesine sayfa numaraları ekler. Numaralandırma, doğrudan tarayıcınızda hesaplanır ve eklenir. Hiçbir dosya bir sunucuya gönderilmez.',
  },
  {
    path: '/outils/signer',
    title: 'Bir PDF’i ücretsiz imzalayın, yazdırmadan — VellumPDF',
    description:
      'İmzanızı fare veya parmakla çizin ve bir PDF’in sayfasında hassas bir şekilde konumlandırın, yazdırmadan veya taramadan. Ücretsiz, yerel işlenir.',
    h1: 'Bir PDF imzala',
    resume:
      'VellumPDF ile çevrimiçi bir PDF imzalamak, ne yazdırmayı ne de taramayı gerektirir: imzanızı fare, parmak veya bir kalemle ekranda çizer, ardından sayfada hassas bir şekilde konumlandırırsınız. İmza, sayfa sayfa, doğrudan tarayıcıda dosyaya entegre edilir ve belge hiçbir zaman harici bir sunucudan geçmez. Çizdiğiniz ekranın arka planı nihai PDF’te görünmez: yalnızca iz, saydam bir arka planla korunur. Bu el yazısı imza, nitelikli bir elektronik imzanın değerine sahip değildir; bunun için «Sertifikayla imzala»yı kullanın.',
  },
  {
    path: '/outils/qr-facture',
    title: 'Ücretsiz İsviçre QR faturası, hiçbir şey göndermeden — VellumPDF',
    description:
      'İsviçre QR faturası oluşturun veya PDF faturanıza ödeme bölümünü ekleyin: IBAN, QR-IBAN, QR veya RF referansı. Ücretsiz ve hiçbir şey göndermeden.',
    h1: 'İsviçre QR faturası',
    resume:
      'VellumPDF, İsviçre Ödeme Standartlarına göre, makbuz ve QR koduyla birlikte bir İsviçre QR faturasının ödeme bölümünü oluşturur: yapılandırılmış adresler, IBAN veya doğrulanmış QR-IBAN, 27 haneli bir QR referansı veya fatura numaranızdan hesaplanan bir «RF» alacaklı referansı ve CHF ya da EUR cinsinden isteğe bağlı bir tutar. PDF faturanıza eklenir veya ayrı bir sayfa oluşturur. Banka bilgileriniz cihazınızdan çıkmaz.',
  },
  {
    path: '/outils/creer-facture',
    title: 'İsviçre faturası oluştur, QR fatura ücretsiz — VellumPDF',
    description:
      'Çevrimiçi İsviçre faturası oluşturun: kalemler, %8.1 KDV, toplam ve sayfanın altında QR fatura ödeme bölümü. Ücretsiz, kayıt yok, hiçbir şey gönderilmez.',
    h1: 'QR faturalı İsviçre faturası oluştur',
    resume:
      'VellumPDF eksiksiz bir İsviçre faturasını PDF olarak oluşturur: başlıkta bilgileriniz, müşterinin adresi C5 zarfın penceresinde, kalemler tablosu, orana göre hesaplanan KDV (%8.1, %3.8, %2.6 veya %0), isterseniz 5 santime yuvarlanan toplam ve son sayfanın altında İsviçre Ödeme Standartları’na (Swiss Payment Standards) uygun QR fatura ödeme bölümü. Referans, fatura numarasından türetilir. Fatura İngilizce, Fransızca, Almanca veya İtalyanca düzenlenebilir ve her şey tarayıcınızda hesaplanır.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Doldurulabilir bir PDF formu ücretsiz oluşturun — VellumPDF',
    description:
      'Bir PDF’i doldurulabilir bir forma dönüştürün: metin, kutular, listeler, tarihler, imza. Otomatik alan tespiti, dosyayı göndermeden.',
    h1: 'Bir PDF formu oluştur',
    resume:
      'VellumPDF, bir PDF’i veya boş bir sayfayı ekranda doldurulan bir forma dönüştürür: tek veya çok satırlı metin alanları, onay kutuları, tekli seçim düğmeleri, açılır listeler, tarih alanları ve imza alanları. Bir düğme, yazdırılacak bir formun alt çizgi veya nokta dizilerini, çizgilerini, küçük kutularını ve boş çerçevelerini tek başına bulur ve her alana etiketinin adını verir. Her alan ayarlanabilir: ad, zorunlu, ipucu, varsayılan değer, metin boyutu, azami karakter sayısı, kutu başına bir karakter. Sonuç, Acrobat Reader’da, macOS Önizleme’de veya tarayıcılarda doldurulan standart bir PDF formudur; belge cihazdan asla çıkmaz.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Bir PDF’in meta verilerini ücretsiz değiştirin — VellumPDF',
    description:
      'Bir PDF’in başlığını, yazarını, konusunu, anahtar kelimelerini ve XMP meta verilerini, yaymadan önce inceleyin, değiştirin veya silin. Yerel, ücretsiz.',
    h1: 'Bir PDF’in meta verileri',
    resume:
      'Bu araç, bir PDF belgesinin meta verilerini — başlık, yazar, konu, anahtar kelimeler — gösterir ve dosyayı paylaşmadan önce bunları düzeltmenize veya silmenize olanak tanır, örneğin dikkatsizlikle kalan bir yazar veya program adını kaldırmak için. Değişiklik tarayıcınızda yapılır, belgeyi bir üçüncü tarafa iletmeden.',
  },
  {
    path: '/outils/proteger',
    title: 'Bir PDF’i parolayla ücretsiz koruyun — VellumPDF',
    description:
      'Bir PDF’i bir parolayla AES-256’da şifreleyin ve gerekirse yazdırmayı, kopyalamayı veya düzenlemeyi kısıtlayın. Yerel olarak, dosyayı göndermeden.',
    h1: 'Bir PDF’i koru',
    resume:
      'VellumPDF, bir PDF belgesini AES-256 standardına göre bir parolayla şifreler ve siz yazarken seçtiğiniz parolanın gücünü gerçek zamanlı gösterir. Korunduktan sonra, dosya artık bu parola olmadan açılmaz. Şifreleme tarayıcınızda hesaplanır: ne belge ne de parola bir sunucuya iletilir.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Bir PDF’i ücretsiz temizleyin, göndermeden — VellumPDF',
    description:
      'Bir PDF’in gömülü JavaScript’ini, açılışta çalışan otomatik eylemleri ve bağlantılarla ilişkili olanları kaldırır. Yerel işleme, ücretsiz, gönderim yok.',
    h1: 'Bir PDF’i temizle',
    resume:
      'VellumPDF, bir PDF belgesini inceler ve gömülü JavaScript kodunu, açılışta çalışacak şekilde programlanmış eylemleri ve tıklanabilir bağlantılarla ilişkili olanları kaldırır — bazen kötü amaçla kullanılan mekanizmalar. Belgenin görünen içeriği değişmez, yalnızca bu aktif öğeler kaldırılır. Analiz ve temizleme doğrudan tarayıcınızda yapılır.',
  },
  {
    path: '/outils/comparer',
    title: 'İki PDF’i çevrimiçi ücretsiz karşılaştırın — VellumPDF',
    description:
      'Aynı belgenin iki sürümünü bırakın ve neyin değiştiğini görün, metin modunda kelime kelime veya görsel modunda görüntü görüntü.',
    h1: 'İki PDF’i karşılaştır',
    resume:
      'Bu araç, bir PDF belgesinin iki sürümünü karşılaştırır ve iki okuma modu ile neyin eklendiğini, değiştirildiğini veya kaldırıldığını gösterir: metin için kelime kelime bir karşılaştırma, sayfa düzeni için görüntü görüntü bir karşılaştırma. Farklar doğrudan sayfalarda vurgulanır. İki dosya da tarayıcınızda, bir sunucuya gönderim olmadan işlenir.',
  },
  {
    path: '/outils/lot',
    title: 'Birden çok PDF’i toplu olarak ücretsiz işleyin — VellumPDF',
    description:
      'Bütün bir PDF grubuna aynı filigranı, döndürmeyi veya sıkıştırmayı uygulayın ve sonucu tek bir dosyada indirin. Yerel işleme.',
    h1: 'Toplu işleme',
    resume:
      'VellumPDF, aynı işlemi — filigran, döndürme veya sıkıştırma — tek seferde birden çok PDF belgesine uygular, bu da işlemi dosya dosya tekrarlamayı önler. Sonuç, indirmeye hazır tek bir sıkıştırılmış dosyada teslim edilir. Onlarca dosya olsa bile, işlem tarayıcınızda yerel olarak kalır.',
  },
  {
    path: '/outils/chaine',
    title: 'Ücretsiz bir PDF işleme zinciri oluşturun — VellumPDF',
    description:
      'Bir adımlar tarifi (düzelt, sıkıştır, numaralandır, PDF/A…) oluşturun ve onu onlarca dosyaya uygulayın. Kaydedilen, dışa aktarılabilen tarif. Yerel işleme.',
    h1: 'İşleme zinciri',
    resume:
      'VellumPDF, uygulamanın işlemleri arasından seçilen sıralı bir adımlar listesi olan bir tarif oluşturmanıza ve ardından bunu toplu işlemedeki gibi tek bir işlem yerine, tek seferde birden çok PDF belgesine uygulamanıza olanak tanır. Tarif tarayıcıda kaydedilir, yeniden adlandırılır, paylaşılabilir küçük bir metin dosyasında dışa aktarılır ve başka bir yerde yeniden içe aktarılır. Hata veren her dosya, başarısız olan adımla birlikte adıyla işaretlenir, hiçbir zaman başarılı olanlarla karıştırılmaz. Yüzlerce dosya olsa bile işlem, tarayıcınızda yerel olarak kalır.',
  },
  {
    path: '/outils/rogner',
    title: 'Bir PDF’in kenar boşluklarını ücretsiz kesin — VellumPDF',
    description:
      'Dışa aktarmadan önce sonucun canlı bir önizlemesiyle, bir PDF’in tüm sayfalarındaki kenar boşluklarını kesin. Ücretsiz, sınırsız, tarayıcınızda.',
    h1: 'Bir PDF’i kırp',
    resume:
      'Bu araç, onaylamadan önce sonucu gösteren canlı bir önizlemeyle, bir PDF belgesinin tüm sayfalarındaki kenar boşluklarını keser — gereksiz bir tarama kenarını kaldırmak veya bir sayfa düzenini ayarlamak için kullanışlıdır. Kesim tarayıcınızda hesaplanır. İşlem sırasında hiçbir dosya bir sunucuya gönderilmez.',
  },
  {
    path: '/outils/aplatir',
    title: 'Bir PDF’i çevrimiçi, ücretsiz ve gönderim olmadan düzleştirin — VellumPDF',
    description:
      'Bir PDF’i düzleştirmek, formları ve notları sayfaya kaynaştırır: artık hiçbir şey düzenlenemez ve her yerde aynı görünür. Ücretsiz, tarayıcınızda.',
    h1: 'Bir PDF’i düzleştir',
    resume:
      'Bir PDF’i düzleştirmek, doldurulmuş form alanlarını ve notları her sayfanın içeriğine kaynaştırarak, artık hiçbir şeyin yanlışlıkla değiştirilemediği, işaretinin kaldırılamadığı veya taşınamadığı sabit bir belge üretir — dolu bir formu arşivlemeden önce bir PDF’i düzleştirmenin klasik kullanımı. İşlem, tüm dosyaya tek seferde uygulanır ve tamamen tarayıcınızda, bir sunucuya gönderim olmadan yapılır; parola korumalı bir PDF önce kilidinin açılması gerekir. Bir PDF’i düzleştirmek onu korumakla aynı şey değildir: metni kopyalamak ve yazdırmak mümkün olmaya devam eder. Sonuç geri alınamaz, form hâlâ değiştirilmesi gerekiyorsa orijinali saklayın.',
  },
  {
    path: '/outils/reparer',
    title: 'Bozuk bir PDF’i ücretsiz, çevrimiçi onarın — VellumPDF',
    description:
      'Bozuk bir PDF’in iç yapısını yeniden oluşturur — referans tablosu yeniden yapılır — böylece yeniden açılabilir. Yerel işleme, ücretsiz.',
    h1: 'Bir PDF’i onar',
    resume:
      'VellumPDF, artık açılmayan veya bir hata gösteren bir PDF’i analiz eder ve tekrar geçerli bir dosya üretmek için iç referans tablosunu yeniden oluşturur. Kurtarılabilir içerik — metin ve görseller — işlem sırasında mümkün olduğunca korunur. Onarım tamamen tarayıcınızda, bozuk belgeyi bir sunucuya göndermeden yapılır.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'PDF kalitesini artırın, taramayı netleştirin — VellumPDF',
    description:
      'Bulanık bir taramayı veya belge fotoğrafını okunaklı hale getirin: gölgesiz, beyaz arka plan, daha net metin, düz sayfa. Ücretsiz, dosya gönderilmez.',
    h1: 'Taranmış PDF kalitesini artır',
    resume:
      'Gölgede çekilmiş bir sayfa, bulanık bir tarama veya soluk bir fotokopi yeniden okunaklı olur; sonucu oluşturmadan önce görürsünüz. Araç, kâğıdın rengini bölge bölge tahmin eder ve her bölgeyi beyaza döndürür; sıradan bir kontrast ayarı ise karanlık kısmı daha da karartır. Sayfaya basılı fotoğraflar ve renkli alanlar korunur. İşlem tamamen tarayıcınızda, hiçbir sayfa bir sunucuya gönderilmeden yapılır.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Bir PDF’in boş sayfalarını ücretsiz silin — VellumPDF',
    description:
      'Taranmış bir PDF’in boş sayfalarını tespit edin ve hepsini tek seferde silin. Tarayıcı gürültüsünü göz ardı etmek için ayarlanabilir duyarlılık. Ücretsiz ve yerel.',
    h1: 'Boş sayfaları sil',
    resume:
      'VellumPDF, taranmış bir PDF’in her sayfasını inceler, bir besleyicinin bir gölge veya koyu bir kenar bıraktığı kenarlardaki bir şeridi göz ardı ederek gerçekten mürekkepli yüzeyin oranını ölçer ve boş sayfaları bir küçük resim ızgarasında zaten işaretlenmiş olarak sunar. Bir duyarlılık kontrolü, «boş sayfa» ile «neredeyse boş sayfa» arasındaki sınırı kaydırır, ve her kutu dışa aktarmadan önce elle değiştirilebilir. Tutulan sayfalar, rasterize edilmeden veya yeniden sıkıştırılmadan olduğu gibi kopyalanır: metin, kalite ve orijinal boyut bozulmadan kalır. Her şey tarayıcınız tarafından hesaplanır, hiçbir sayfa bir sunucuya gönderilmez.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Bir PDF’te yinelenen sayfaları ücretsiz tespit edin — VellumPDF',
    description:
      'Bir PDF’te iki kez taranmış sayfaları bulun ve yalnızca bir nüshasını tutun. Görsel ve metinsel karşılaştırma, ayarlanabilir tolerans. Ücretsiz, gönderim yok.',
    h1: 'Yinelenen sayfaları tespit et',
    resume:
      'VellumPDF, her sayfanın görsel bir parmak izini hesaplar — görüntünün düşük frekanslarından çıkarılan, tarayıcı gürültüsüne ve birkaç milimetrelik bir kaymaya duyarsız 64 bitlik bir imza — ve ardından parmak izleri örtüşen sayfaları gruplar. Belgenin bir metin katmanı olduğunda, bu da karşılaştırılır, bu da aynı formun farklı doldurulmuş iki nüshasının karıştırılmasını önler. Gruplar yan yana gösterilir: ilk oluşum tutulur, sonrakiler silinmek üzere önerilir ve işareti kaldırılabilmeye devam eder. Oluşturulan dosya, orijinal sayfaları yeniden sıkıştırmadan korur ve analiz tamamen tarayıcınızda yapılır.',
  },
  {
    path: '/outils/redresser',
    title: 'Taranmış bir PDF’i ücretsiz düzeltin — VellumPDF',
    description:
      'Eğik veya baş aşağı taranmış sayfaları düzeltin: sayfa sayfa tespit edilen döndürme, bir tıkla düzeltilebilir. Ücretsiz, yerel, kayıpsız.',
    h1: 'Taramaların yönünü düzelt',
    resume:
      'VellumPDF, bir taramanın her sayfasının okuma yönünü belirler: metin satırlarının dağılımı önce sayfanın yatay mı dikey mi olduğunu gösterir; doğru yönü ters yönden ayırt etmek için metin tanıma, sayfanın bir şeridini iki yönde de okur ve en güvenilir sonucu kabul eder. Önerilen döndürme her küçük resimde görünür, önizlemede zaten uygulanmıştır, ve bir tıklama onu bir çeyrek tur daha döndürür. Düzeltme, PDF’e bir görüntüleme talimatı olarak kaydedilir: hiçbir şey rasterize edilmez, kalite kaybı yoktur ve işlem geri alınabilir kalır. Metni olmayan bir sayfa — fotoğraf, çizim, boş sayfa — ölçülecek hiçbir satır sunmaz ve değişmeden kalır. Tanıma motoru VellumPDF’in kendisi tarafından sunulur ve cihazınızda çalıştırılır: belge hiçbir zaman iletilmez.',
  },
  {
    path: '/outils/scanner',
    title: 'Telefonla ücretsiz PDF’e tarayın — VellumPDF',
    description:
      'Sayfalarınızı telefonun kamerasıyla fotoğraflayın ve çok sayfalı bir PDF elde edin, uygulama gerektirmeden ve dosyayı bir sunucuya göndermeden.',
    h1: 'Kamerayla tara',
    resume:
      'VellumPDF, telefonunuzun veya bilgisayarınızın kamerasını bir tarayıcıya dönüştürür: fotoğraflanan her sayfa, PDF’i oluşturmadan önce yeniden sıralayabileceğiniz veya rötuşlayabileceğiniz bir listeye eklenir. Bir seçenek, gerçek bir tarayıcı gibi fotoğrafların arka planını ve kontrastını otomatik olarak temizler. Kamera kullanılamıyorsa, bir fotoğrafın doğrudan içe aktarılması onun yerini alır. Hiçbir görsel cihazınızdan çıkmaz: tüm işlem tarayıcıda gerçekleşir.',
  },
  {
    path: '/outils/rechercher',
    title: 'Birden çok PDF’te bir kelimeyi ücretsiz arayın — VellumPDF',
    description:
      'Tarayıcınızda bir PDF klasörünü dizinleyin ve tüm dosyalarda aynı anda bir isim, değer veya tarih arayın. Hiçbir şey gönderilmez, ücretsiz.',
    h1: 'Birden çok PDF’te arama yap',
    resume:
      'VellumPDF, tarayıcıya bırakılan bir PDF klasörünün her sayfasının metnini okur ve bunu bu cihaza özgü bir IndexedDB dizininde düzenler. Büyük/küçük harf ve aksanları göz ardı eden bir arama, ardından tüm belgelerde aynı anda, sayfa başına vurgulanmış bir bölümle bir isim, değer veya tarih bulur. Dizin yalnızca metni içerir: dosyaların kendisi asla kopyalanmaz, bir sunucuya hiç gönderilmez ve bir düğme istediğinizde tamamen siler. Metni olmayan bir sayfa — tanınmayan bir tarama — sessizce göz ardı edilmek yerine sayılır ve işaretlenir.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'PDF’i ücretsiz Word’e dönüştürün, göndermeden — VellumPDF',
    description:
      'PDF’i düzenlenebilir Word belgesine dönüştürün: başlıklar, paragraflar, kalın ve italik metinden çıkarılır. Yerel ve ücretsiz dönüştürme, dosya gönderilmez.',
    h1: 'PDF’ten Word’e',
    resume:
      'VellumPDF, bir PDF belgesini Word’de, LibreOffice’te veya Pages’te doğrudan düzenlenebilir bir Word (.docx) dosyasına dönüştürür. Araç, belgenin metnini kurtarır ve ondan bir yapı çıkarır — yazı tipi boyutuyla tespit edilen başlık düzeyleri, yeniden oluşturulan paragraflar, korunan kalın ve italik — ve PDF’in her sayfasını bir sayfa sonuyla ayırır. Bu, içeriğin bir dışa aktarımıdır, sayfa düzeninin bir kopyası değil: sütunlar, tablolar, görseller ve hassas konumlandırma yeniden üretilmez. Dönüştürme tarayıcınız tarafından hesaplanır, dosya gönderilmez veya kaydedilmez.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'PDF’i ücretsiz olarak yerel şekilde Excel’e dönüştürün — VellumPDF',
    description:
      'Bir PDF’in tablolarını bir Excel (.xlsx) veya CSV dosyasına çıkarın, sayfa başına bir çalışma sayfası, seçilecek ayırıcı. Yerel ve ücretsiz tespit, gönderim yok.',
    h1: 'PDF’ten Excel’e',
    resume:
      'VellumPDF, bir PDF belgesinin tablolarını sayfadaki metinlerin konumundan bulur — bir satırdan diğerine tekrarlanan boşluklar sütunları çizer — ve bunları bir Excel çalışma kitabında (.xlsx), sayfa başına bir çalışma sayfası olarak, veya Excel’in beklediği ayırıcıyla bir CSV dosyasında yeniden oluşturur. 1’234.50 gibi İsviçre standardında yazılan değerler sayı olarak tanınır; belirsiz değerler yanlış dönüştürülmek yerine metin olarak kalır. Bir önizleme, indirmeden önce tespit edilen satırları gösterir ve düzenli bir ızgarası olmayan bir belge satır satır dışa aktarılabilir. Her şey cihazınızda hesaplanır.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF’ten PowerPoint’e ücretsiz, hiçbir şey göndermeden — VellumPDF',
    description:
      'Bir PDF’i PowerPoint’e (.pptx) dönüştürün: sayfa başına sadık bir slayt, metin sunucu notlarında. Ücretsiz ve dosyayı göndermeden.',
    h1: 'PDF’ten PowerPoint’e',
    resume:
      'VellumPDF, bir PDF’in seçilen her sayfasını, sayfanın biçiminde, net bir görüntü olarak bir PowerPoint slaytına dönüştürür: yazı tipleri, grafikler ve sayfa düzeni birebir aynı kalır. Metin slaytta düzenlenebilir değildir, ancak okunabilir ve aranabilir kaldığı sunucu notlarına kopyalanır. Her şey tarayıcınızda, sunucusuz hesaplanır.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Word veya Excel’i ücretsiz PDF’e dönüştürün — VellumPDF',
    description:
      '.docx, .xlsx ve .pptx dosyalarınızı, tarayıcınızda, seçilebilir metinli PDF’e dönüştürün. Ücretsiz, hesapsız, belgeyi göndermeden.',
    h1: 'Office’ten PDF’e',
    resume:
      'VellumPDF, bir Word belgesini (.docx), bir Excel çalışma kitabını (.xlsx) veya bir PowerPoint sunumunu (.pptx), bir sunucudan geçmeden PDF’e dönüştürür. Dosya, yazıldığı gibi okunur — paragraflar, başlıklar, kalın ve italik, listeler, tablolar, görseller, elektronik tablolar, slaytlar — ve gerçek metinli bir PDF olarak yeniden oluşturulur: seçilebilir, aranabilir ve hafif, asla sayfaların bir ekran görüntüsü değil. Sayfa düzeni yeniden oluşturulur, kopyalanmaz: bir mektup, bir rapor, sade bir elektronik tablo veya sunum sadık çıkar, karmaşık bir sayfa düzeni kayar. Üst ve alt bilgiler, sayfa numaralarıyla birlikte her sayfada görünür; notlar sonunda toplanır; korunmayan — grafikler, kayan şekiller — atlamak yerine dönüştürmeden sonra listelenir. Eski .doc, .xls ve .ppt biçimleri desteklenmez: önce güncel biçimde kaydedilmeleri gerekir. Birden çok dosya tek seferde dönüştürülebilir ve bir ZIP’te alınabilir. LibreOffice’in OpenDocument biçimleri (.odt, .ods, .odp), Markdown ve sade metin de kabul edilir.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'ODT’yi ücretsiz PDF’e dönüştürün (LibreOffice) — VellumPDF',
    description:
      '.odt, .ods ve .odp dosyalarını, üst bilgiler, alt bilgiler ve yer imleri dahil, seçilebilir metinli PDF’e dönüştürün. Ücretsiz, hiçbir şey göndermeden.',
    h1: 'ODT’den PDF’e',
    resume:
      'VellumPDF, LibreOffice, OpenOffice ve Collabora’nın biçimi olan OpenDocument biçimindeki bir metni (.odt), bir elektronik tabloyu (.ods) veya bir sunumu (.odp), program kurmadan veya dosyayı göndermeden PDF’e dönüştürür. Stiller, başlıklar, numaralı listeler, tablolar, görseller ve bağlantılar belgede okunur ve gerçek, seçilebilir ve aranabilir metinli bir PDF olarak yeniden oluşturulur. Sayfa numaralarıyla birlikte üst ve alt bilgiler korunur; dipnotlar sonunda toplanır; başlıklar yer imlerine dönüşür. Grafikler, formüller ve çizilmiş şekiller korunmaz: eksik olanlar dönüştürmeden sonra listelenir.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Markdown’ı ücretsiz PDF’e dönüştürün — VellumPDF',
    description:
      '.md dosyasını veya yapıştırılan Markdown’ı PDF’e dönüştürün: başlıklar yer imi olur, tablolar, kod, görev listeleri, tıklanabilir bağlantılar. Yerel, ücretsiz.',
    h1: 'Markdown’dan PDF’e',
    resume:
      'VellumPDF, bir Markdown dosyasını (.md) veya yapıştırılan bir metni, doğrudan tarayıcıda PDF olarak düzenler. GitHub söz dizimi anlaşılır: başlıklar, listeler ve yapılacaklar listeleri, hizalanmış tablolar, alıntılar, eşit aralıklı yazı tipiyle kod blokları, üstü çizili metin, tıklanabilir bağlantılar. Kağıt boyutunu (A4, Letter, A5), yönlendirmeyi, kenar boşluklarını, yazı tipini (Helvetica, Times, Courier), metin boyutunu ve sayfa numaralandırmasını siz seçersiniz; başlıklar PDF’in yer imlerine dönüşür. Bir yolla belirtilen görseller, dosyayla birlikte bırakırsanız dahil edilir; çevrimiçi görseller indirilmez.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'ChatGPT veya yapay zeka metnini ücretsiz temizle — VellumPDF',
    description:
      'Yapay zeka metnindeki görünmez karakterleri, Markdown artıklarını, utm izleyicilerini ve sohbet robotu cümlelerini silin. Düzeltmeler geri alınır. Ücretsiz.',
    h1: 'Yapay zeka metnini temizle',
    resume:
      'VellumPDF, ChatGPT, Claude, Gemini veya Copilot’tan kopyalanan bir metni doğrudan tarayıcıda temizler. Görünmez karakterleri (sıfır genişlikli boşluklar, yumuşak tireler, yazı yönü işaretleri) kaldırır, yanlış yerdeki özel boşlukları ve Latin sözcüklerin içine karışmış Kiril veya Yunan harflerini değiştirir, artık Markdown işaretlerini (#, **, madde işaretleri), 【4:0†source】 veya [1] gibi sahipsiz kaynak göndermelerini, utm_source=chatgpt.com gibi izleme parametrelerini, yanıtla birlikte kopyalanan kaynak etiketlerini ve sohbet robotunun giriş ya da kapanış cümlelerini siler. Her düzeltme listelenir ve tek tıkla geri alınır. Yapay zekâda sık görülen kalıplar puan verilmeden ipucu olarak vurgulanır: «yapay zekâ yazdı» yüzdesi gösterilmez, çünkü bu tür dedektörler çok sık yanılır.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'EPUB’u ücretsiz PDF’e dönüştürün — VellumPDF',
    description:
      'Bir EPUB e-kitabını sayfalandırılmış bir PDF’e dönüştürün: bölümler, görseller, içindekiler dizini yer imi olarak. Ücretsiz, kitabı göndermeden.',
    h1: 'EPUB’dan PDF’e',
    resume:
      'VellumPDF, EPUB biçimindeki bir e-kitabı, doğrudan tarayıcıda sayfalandırılmış bir PDF’e dönüştürür. Bölümler okuma sırasına göre, başlıklar, paragraflar, listeler, tablolar, görseller ve bağlantılarla birlikte korunur; kitabın içindekiler dizini, PDF’in tıklanabilir içindekiler dizinine dönüşür. Biçimi (varsayılan olarak bir cep kitabı gibi A5, veya A4 ve Letter), yönlendirmeyi, kenar boşluklarını, yazı tipini (Times, Helvetica, Courier), metin boyutunu ve sayfa numaralandırmasını siz seçersiniz. Yayıncıya özgü düzen korunmaz ve DRM ile korunan bir kitap dönüştürülemez. Dosya cihazınızdan çıkmaz.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'RTF’yi ücretsiz PDF’e dönüştürün — VellumPDF',
    description:
      'WordPad, TextEdit veya Word’den bir RTF belgesini gerçek metinli bir PDF’e dönüştürün: biçimlendirme, tablolar, görseller. Ücretsiz, göndermeden.',
    h1: 'RTF’den PDF’e',
    resume:
      'VellumPDF, WordPad’in, TextEdit’in ve birçok yönetim programının biçimi olan RTF (Rich Text Format) biçimindeki bir belgeyi, program kurmadan veya dosyayı göndermeden PDF’e dönüştürür. Belge, yazıldığı gibi okunur — yazı tipleri, kalın, italik, altı çizili, renkler, hizalamalar, girintiler, listeler, basit tablolar, görseller ve bağlantılar — ve gerçek, seçilebilir ve aranabilir metinli bir PDF olarak yeniden oluşturulur. Sayfa düzeni yeniden oluşturulur: bir mektup veya not sadık çıkar, ayrıntılı bir sayfa düzeni kayar. Birden çok dosya tek seferde dönüştürülebilir.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'PDF’leriniz için ücretsiz Bates numaralandırması — VellumPDF',
    description:
      'Bir veya birden çok PDF’e, belge üretimi için sürekli bir Bates damgası (ön ek + sayaç) uygulayın. Yerel işleme, ücretsiz, gönderim yok.',
    h1: 'Bates numaralandırması',
    resume:
      'VellumPDF, belgelerinizi düzenlediğiniz sırayla, bir veya birden çok PDF’in her sayfasına sürekli bir Bates tanımlayıcısı — ön ek, sabit basamak sayılı sayaç, isteğe bağlı son ek — uygular. Sayaç, bir avukatlık bürosunda bir belge üretiminin gerektirdiği gibi, bir dosyadan diğerine kesintisiz devam eder ve onaylamadan önce bir önizleme her dosyanın ilk ve son numarasını gösterir. Numaralandırma doğrudan tarayıcınızda hesaplanır: bazen gizli olan belgeleriniz hiçbir zaman bir sunucudan geçmez.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Bir PDF’i boyuta göre (MB) ücretsiz bölün — VellumPDF',
    description:
      'Bir PDF’i, e-posta eki sınırlarını aşmak için azami bir boyutun (5, 10, 20, 25 MB) altında birden çok parçaya bölün. Yerel işleme.',
    h1: 'Bir PDF’i boyuta göre böl',
    resume:
      'VellumPDF, hacimli bir PDF’i, MB cinsinden seçtiğiniz azami boyutun — varsayılan olarak 10 MB, bir e-posta eki için en yaygın sınır — altında birden çok dosyaya böler. Her parça, tahmin edilmez, gerçekten dışa aktarılan dosyada ölçülür ve her parçanın sayfa sayısı ve ağırlığıyla birlikte bir ZIP dosyasında teslim edilir. Sınırın altına tek başına sığmayacak kadar ağır izole bir sayfa, kendi parçasını oluşturur ve işaretlenir. Bölme, belge cihazınızdan çıkmadan tarayıcınızda hesaplanır.',
  },
  {
    path: '/outils/signets',
    title: 'Ücretsiz PDF yer imleri: tıklanabilir içindekiler dizini — VellumPDF',
    description:
      'Bir PDF’in yer imlerini okuyun, yeniden adlandırın ve yeniden düzenleyin, veya sıfırdan bir içindekiler dizini oluşturun. Ücretsiz, tarayıcınızda, gönderim yok.',
    h1: 'Bir PDF’in yer imleri ve içindekiler dizini',
    resume:
      'VellumPDF, bir PDF belgesinin içindekiler dizinini açar ve düzenlenebilir hale getirir: her yer imi yeniden adlandırılabilir, başka bir sayfaya işaret edecek şekilde ayarlanabilir, bir düzey içeri alınabilir, taşınabilir veya silinebilir. İçindekiler dizini olmayan bir belge boş bir listeyle başlar, buraya tıklanabilir bir plan elde etmek için kendi girişlerinizi eklersiniz — bir rapor, bir tez veya onlarca sayfalık bir sözleşmede kullanışlıdır. Kaydedilen dosya metni, görselleri ve yazı tiplerini korur: yalnızca yer imi ağacı yeniden yazılır. Hem okuma hem de yazma cihazınızda yapılır, belge hiçbir zaman bir sunucuya iletilmez.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Ücretsiz bir PDF içindekiler dizini oluşturun — VellumPDF',
    description:
      'PDF başlıklarını yazı tipi boyutu ve numaralandırmaya göre tespit eder, düzenlenebilir bir hiyerarşi önerir, yer imleri ve basılı sayfa olarak kaydeder. Ücretsiz.',
    h1: 'Bir içindekiler dizini oluştur',
    resume:
      'VellumPDF, başlıkları tespit etmek için bir PDF’in metin katmanını analiz eder: metin gövdesinden daha büyük yazı tipi boyutu, kalın, numaralandırma («1.», «1.2», «Madde 3»), sayfanın üst kısmındaki konum. Bundan, belgeye tıklanabilir yer imleri olarak kaydedilmeden önce tamamen düzenlenebilir — yeniden adlandırma, düzey değiştirme, silme, bir giriş ekleme — iki veya üç düzeyli bir hiyerarşi ortaya çıkar. Bir seçenek, ayrıca dosyanın başına, eklenen sayfalara göre kayan, her başlığı ve sayfa numarasını içeren basılı bir içindekiler sayfası ekler. Analiz ve kaydetme tamamen tarayıcınızda yapılır.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Bir PDF’in eklerini ücretsiz yönetin — VellumPDF',
    description:
      'Bir PDF’e gömülü dosyaları listeleyin, çıkarın, ekleyin veya kaldırın (ad, boyut, tür, açıklama). Tamamen yerel işleme, gönderim yok.',
    h1: 'PDF’in ekleri',
    resume:
      'VellumPDF, elektronik faturaların veya hukuki dosyaların eklerini dahil etmek için kullandığı bir PDF’in ek mekanizmasını okur ve listeyi oluşturur: her dosyanın adı, boyutu, türü ve açıklaması. Her belge tek tek veya hepsi birlikte bir ZIP’te çıkarılır; herhangi bir türden yeni dosyalar basitçe bırakılarak eklenir ve mevcut bir ek bir tıklamayla kaldırılır. Hiçbir şey bir sunucuya gönderilmez: PDF’in hem okunması hem de yazılması cihazınızda gerçekleşir.',
  },
  {
    path: '/outils/inspecter',
    title: 'Göndermeden önce PDF kontrolü, ücretsiz — VellumPDF',
    description:
      'Hatalı karartma, önceki sürümler, meta veriler, izleyicili bağlantılar, yapay zeka izleri, betikler: PDF göndermeden önce tek rapor. Hiçbir şey cihazdan çıkmaz.',
    h1: 'Göndermeden önce kontrol',
    resume:
      'Bir PDF’i göndermeden önce VellumPDF, belgenin yazarı bilmeden ele verdiklerini hiçbir şeyi değiştirmeden tek bir raporda söyler: siyah bir dikdörtgenin altında hâlâ okunabilen metin, artımlı kayıtla saklanan önceki sürümler ve içerdikleri metin, meta veriler (yazar, yazılım, tarihler), izleyici taşıyan bağlantılar (kampanya parametreleri, tıklama kimlikleri, bir e-posta filtresinin yeniden yazdığı bağlantılar), bir yapay zeka asistanından kalan teknik kalıntılar, JavaScript ve otomatik eylemler, görünmez veya sayfa dışındaki metin, ekler, form alanları, isteğe bağlı katmanlar, notlar ve yazarları, şifreleme. Hiçbir «yapay zeka yazdı» puanı hesaplanmaz. Her nokta, onu düzelten VellumPDF aracına yönlendirir; rapor, kontrol edilen dosyanın SHA-256 parmak iziyle birlikte PDF olarak indirilir. Kontrol tamamen tarayıcınızda yapılır: belge hiçbir zaman gönderilmez.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Bir PDF’in erişilebilirliğini ücretsiz kontrol edin — VellumPDF',
    description:
      'Madde madde rapor: başlık, dil, gerçek metin veya tarama, etiketler, alternatif metinler, kontrast, kısıtlamalar. Hiçbir şey değiştirilmez veya gönderilmez.',
    h1: 'Erişilebilirlik kontrolü',
    resume:
      'VellumPDF bir PDF’i okur ve görme engelli bir kişinin ondan ne algılayacağını söyler: belgenin bir başlığı olup olmadığı ve bunu görüntülemeyi isteyip istemediği, dili bildirip bildirmediği, gerçek metin mi yoksa yalnızca bir taramanın görüntüsünü mü içerdiği, bir ekran okuyucu için etiketlenip etiketlenmediği, görsellerin alternatif metni olup olmadığı, başlıkların hiyerarşik olup olmadığı, form alanlarının bir açıklaması olup olmadığı, kontrastın WCAG 2.1’in gerektirdiği 4,5:1 oranına ulaşıp ulaşmadığı ve kısıtlamaların erişilebilirlik amacıyla metin çıkarmaya izin verip vermediği. Kırmızı işaretlenen her nokta, varsa onu düzelten VellumPDF aracına yönlendirir; rapor kontrol edilmeyenlerin listesiyle biter ve bir metin dosyası olarak indirilir. Analiz tamamen tarayıcınızda yapılır: belge hiçbir zaman bir sunucuya iletilmez.',
  },
  {
    path: '/outils/inventaire',
    title: 'Ücretsiz PDF envanteri, CSV ve Excel dışa aktarma — VellumPDF',
    description:
      'Birden çok PDF bırakın ve CSV veya Excel’e aktarılabilen bir özet tablo (sayfalar, boyut, biçim, yazar, şifreleme, metin, ekler) elde edin. Yerel.',
    h1: 'PDF envanteri',
    resume:
      'VellumPDF, tek seferde birden çok PDF’i analiz eder ve bir tablo çıkarır: sayfa sayısı, boyut, sayfa biçimi, başlık, yazar, oluşturma tarihi, şifreleme varlığı, bir metin katmanının varlığı ve ek sayısı. Tablo, alınan veya arşivlenen bir belge grubunu düzenlemek için kullanışlı olan CSV veya bir Excel çalışma kitabına aktarılır. Her dosya doğrudan tarayıcınız tarafından okunur, bir sunucuya aktarım olmadan.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Bir PDF’i ücretsiz gri tonlamaya dönüştürün — VellumPDF',
    description:
      'Renkli bir PDF’i gri tonlamaya geçirin ve daha ucuza yazdırın: seçilecek çözünürlük, önce/sonra önizleme. Yerel işleme, gönderim yok.',
    h1: 'Bir PDF’i gri tonlamaya dönüştür',
    resume:
      'VellumPDF, her pikselin algılanan parlaklığını hesaplayarak bir PDF belgesinin rengini kaldırır; bu yöntem orijinal kontrastları korur — yeşil bir logo ve mavi bir arka plan aynı griye dönüşmez. Ekranda okuma için 150 dpi’den profesyonel bir baskı için 300 dpi’ye kadar üç çözünürlük sunulur, ilk sayfanın önce/sonra önizlemesiyle birlikte. Oluşturulan belge görsellerden oluşur: metin artık seçilemez, ve bir karakter tanıma onu yeniden aranabilir yapmaya olanak tanır. Dönüştürme, dosyayı bir sunucuya göndermeden tarayıcınızda hesaplanır.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Bir PDF’in filigranını ücretsiz kaldırın — VellumPDF',
    description:
      'Bir PDF’in üzerine bindirilmiş bir filigranı ortadan kaldırın — damgalar, «TASLAK» uyarıları, tekrarlanan bloklar — hiçbir şey göndermeden. Ücretsiz ve yerel.',
    h1: 'Bir PDF’in filigranını kaldır',
    resume:
      'VellumPDF ile bir PDF’in filigranını kaldırmak, belgenin üzerine bindirilmiş olanı — damgalar, «Taslak» veya «Filigran» adlı katmanlar, neredeyse tüm sayfalarda aynı şekilde tekrarlanan bloklar — bulmayı ve ardından içerik akışından kaldırmayı içerir. Tespit edilen her öğe, metni ve etkilenen sayfalarla birlikte görünür: neyin kaldırılması gerektiğini işaretlersiniz ve indirmeden önce önce/sonra bir önizleme sonucu doğrular. Taranmış bir belgenin görüntüsüne karışmış bir filigran artık ayrılamaz veya kaldırılamaz. Analiz, haklarına sahip olduğunuz belgeler için, bir sunucuya gönderim olmadan tarayıcınızda hesaplanır.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Dijital sertifikayla ücretsiz imzalayın — VellumPDF',
    description:
      'Bir PDF’i kendi sertifikanızla (.p12/.pfx) imzalayın: tarayıcıda hesaplanan PAdES imzası. Gelişmiş elektronik imza — asla ZertES/eIDAS nitelikli değil.',
    h1: 'Sertifikayla imzala',
    resume:
      'Bu araç, WebCrypto sayesinde tamamen tarayıcınızda analiz edilen, sizin sağladığınız bir sertifikayla — parola korumalı bir .p12 veya .pfx dosyası — bir PDF’i imzalar; özel anahtar ve parola sayfadan asla çıkmaz ve imza uygulandıktan sonra bellekten silinir. Sonuç, gerçek bir PAdES-B-B kriptografik imzasıdır, PDF’e entegre edilmiş SHA-256’da ayrık bir CMS/SignedData, seçtiğiniz sayfada isteğe bağlı görünür bir görünümle (ad, tarih, neden, yer). Varsayılan olarak devre dışı bırakılmış isteğe bağlı bir RFC 3161 zaman damgası (PAdES-B-T) mevcuttur: yalnızca imzanın 32 baytlık bir özeti, vellumpdf.ch tarafından aktarılan bir zaman damgası otoritesine gönderilir — asla belgenin kendisi değil. Kendi sertifikanızla, sonuç gelişmiş bir elektronik imzadır, İsviçre elektronik imza yasası (ZertES) veya Avrupa eIDAS yönetmeliği anlamında nitelikli bir imza değil: nitelikli bir imza, bir tarayıcının bir .p12 dosyasından üretemeyeceği güvenli bir cihazda — çipli kart, HSM veya Swisscom, SwissSign ya da QuoVadis gibi nitelikli bir güven sağlayıcı — barındırılan nitelikli bir sertifika gerektirir. Bu araç, dahili belgeler, yazışmalar veya belirli bir şekil şartı olmayan sözleşmeler için uygundur, İsviçre hukukunda yazılı şekil şartına tabi işlemler için değil.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Bir PDF’in imzasını ücretsiz doğrulayın — VellumPDF',
    description:
      'VellumPDF, bir PDF’teki her imzayı okur: imzalayan, tarihler, algoritma, imzalanan içeriğin bütünlüğü — sertifika zincirini doğrulamadan. Yerel.',
    h1: 'Bir imzayı doğrula',
    resume:
      'VellumPDF, bir PDF’in her imza alanını bulur ve her biri için ayrıntı verir: sertifikada okunan imzalayanın adı ve kuruluşu, veren otorite, sertifikanın geçerlilik süresi, belgede belirtilen imzalama saati ve varsa, damga otoritesinin adıyla birlikte RFC 3161 zaman damgası, ayrıca kullanılan parmak izi algoritması. Araç, kriptografik imzanın imzalanan bayt aralığına gerçekten karşılık gelip gelmediğini — yani belgenin bu imza için bozulmadan kaldığını — doğrular ve bu aralıktan sonra bayt eklenip eklenmediğini belirtir, bu da hiçbir zaman sahtecilik demeden, artımlı güncelleme yoluyla imzadan sonra değiştirilmiş bir belgeye işaret eder. İmzanın profili bildirilir: PAdES veya eski PKCS#7 biçimi. Kabul edilen sınır: bir tarayıcının güvenilir otoriteler deposu yoktur, bu nedenle sertifika zinciri tanınan bir otoriteler listesine göre doğrulanamaz — araç bu durumda zincirin geçersiz olduğunu değil, doğrulanamadığını belirtir. Tüm hesaplama, belgeyi göndermeden, cihazınızda yapılır.',
  },
  {
    path: '/rectangle-noir',
    title: 'Siyah dikdörtgen hiçbir şeyi gizlemez — VellumPDF',
    description:
      'Siyah dikdörtgenle karartılmış bir PDF bırakın: VellumPDF, tarayıcınızda, altında hâlâ okunabilen metni gösterir. Ücretsiz, hesapsız, hiçbir şey göndermeden.',
    h1: 'Siyah dikdörtgen hiçbir şeyi gizlemez.',
    resume:
      'Bir isim, not veya tutarın üzerine yerleştirilen siyah bir dikdörtgen, metni dosyadan kaldırmaz: metnin ardından çalıştırılan, üzerine eklenmiş bir çizimdir ve altında seçilebilir ve kopyalanabilir olarak kalır. Bu sayfa bunu kendi belgenizde gösterir: koyu alanları tespit eder, oluşturulan görüntüde gerçekten opak olduklarını doğrular ve ardından altlarında hâlâ gizlenen metni gösterir. Analiz, bir sunucuya gönderim olmadan tarayıcı tarafından hesaplanır ve sonuç, metin katmanını gerçekten kaldıran karartmaya yönlendirir.',
  },
]
