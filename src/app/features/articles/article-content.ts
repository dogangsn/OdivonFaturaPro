// Türkçe rehber yazılarının gövdeleri. Başlık ve açıklama core/constants/articles.constant.ts içindedir.
// Blok: düz metin = paragraf, { ul } = madde listesi, { ol } = numaralı liste.

export type ArticleBlock = string | { ul: string[] } | { ol: string[] };

export interface ArticleBody {
    intro: string[];
    sections: { h: string; blocks: ArticleBlock[] }[];
    faq: { q: string; a: string }[];
}

export const ARTICLE_BODIES: Record<string, ArticleBody> = {
    'fatura-nasil-kesilir': {
        intro: [
            'Fatura, sattığınız mal veya verdiğiniz hizmetin karşılığında alıcıya verdiğiniz ve tutarı gösteren resmi ticari belgedir. Hem sizin hem de müşterinizin vergi hesabı bu belgeye dayanır; bu yüzden doğru bilgilerle ve zamanında düzenlenmesi gerekir.',
            'Bu rehberde ilk kez fatura kesecek bir işletmenin bilmesi gerekenleri sırasıyla anlatıyoruz: hangi bilgileri hazırlamanız gerektiği, faturanın hangi biçimde düzenleneceği, süreler ve en sık yapılan hatalar.',
        ],
        sections: [
            {
                h: '1. Fatura kesmeden önce hazırlamanız gereken bilgiler',
                blocks: [
                    'Faturayı doldurmaya başlamadan önce iki tarafın bilgilerini eksiksiz toplayın. Eksik ya da yanlış bilgi, faturanın sonradan iptal edilmesine veya alıcının gider yazamamasına yol açar.',
                    { ul: [
                        'Kendi bilgileriniz: ad soyad veya ticaret unvanı, iş adresi, bağlı olduğunuz vergi dairesi ve vergi kimlik numarası (şahıslarda T.C. kimlik numarası).',
                        'Alıcının bilgileri: adı veya unvanı, adresi, vergi dairesi ve vergi kimlik numarası. Alıcı bir tüketiciyse ad soyad ve adres yeterlidir; e-Arşiv faturada T.C. kimlik numarası da istenebilir.',
                        'Satılan mal veya hizmetin tanımı, miktarı, birimi ve birim fiyatı.',
                        'Uygulanacak KDV oranı ve varsa iskonto.',
                    ] },
                ],
            },
            {
                h: '2. Faturanın biçimine karar verin: kağıt, e-Fatura veya e-Arşiv',
                blocks: [
                    'Türkiye\'de faturanın hangi biçimde düzenleneceği sizin ve alıcınızın durumuna bağlıdır.',
                    { ul: [
                        'e-Fatura: Hem siz hem alıcınız e-Fatura sistemine kayıtlıysanız fatura Gelir İdaresi Başkanlığı (GİB) üzerinden elektronik olarak düzenlenip iletilir.',
                        'e-Arşiv fatura: Siz e-Fatura sistemine kayıtlı olduğunuz hâlde alıcınız kayıtlı değilse (örneğin bir tüketici), faturayı e-Arşiv olarak düzenler ve e-posta ya da çıktı olarak verirsiniz.',
                        'Kağıt fatura: Elektronik sisteme geçme zorunluluğu olmayan mükellefler, anlaşmalı matbaada bastırılmış seri ve sıra numaralı fatura kullanabilir.',
                    ] },
                    'Hangi gruba girdiğinizden emin değilseniz mali müşavirinize veya GİB\'in e-Fatura kayıtlı kullanıcılar listesine bakın. Ayrıntılar için e-Fatura ve e-Arşiv farkını anlattığımız rehbere göz atabilirsiniz.',
                ],
            },
            {
                h: '3. Faturayı adım adım doldurun',
                blocks: [
                    { ol: [
                        'Fatura tarihini ve numarasını yazın. Numaralar sıralı ve tekrarsız olmalıdır.',
                        'Satıcı (siz) ve alıcı bilgilerini girin.',
                        'Her mal veya hizmet için ayrı satır açın: açıklama, miktar, birim fiyat ve satır tutarı.',
                        'KDV oranını seçin ve KDV tutarını ayrı bir satırda gösterin. Türkiye\'de genel oran %20, indirimli oranlar %10 ve %1\'dir.',
                        'Ara toplamı, KDV\'yi ve genel toplamı yazın. Uygulamada genel toplamın yazıyla da belirtilmesi yaygındır.',
                        'Gerekiyorsa ödeme koşullarını ve banka (IBAN) bilgilerinizi ekleyin.',
                        'Faturayı alıcıya iletin ve bir nüshasını saklayın.',
                    ] },
                    'Odivon FaturaPro\'da bu adımların tamamı tek bir formda yapılır: ülkeyi Türkiye seçtiğinizde KDV oranları ve TL hazır gelir, toplamlar otomatik hesaplanır ve faturayı PDF olarak indirebilirsiniz.',
                ],
            },
            {
                h: '4. Süreye dikkat edin',
                blocks: [
                    'Vergi Usul Kanunu\'na göre fatura, malın teslim edildiği veya hizmetin yapıldığı tarihten itibaren en geç 7 gün içinde düzenlenmelidir. Bu süre aşılırsa fatura hiç düzenlenmemiş sayılır ve özel usulsüzlük cezası söz konusu olur. Konunun ayrıntıları fatura düzenleme süresi rehberimizde.',
                ],
            },
            {
                h: '5. Faturayı saklayın',
                blocks: [
                    'Düzenlediğiniz ve aldığınız faturaları, ilgili oldukları yılı izleyen yılın başından itibaren 5 yıl boyunca saklamanız gerekir. e-Fatura ve e-Arşiv faturalar elektronik ortamda saklanır; kağıt faturaların asıl veya suret nüshaları düzenli biçimde dosyalanmalıdır.',
                ],
            },
            {
                h: 'Sık yapılan hatalar',
                blocks: [
                    { ul: [
                        'Alıcının vergi numarasını veya unvanını yanlış yazmak.',
                        'KDV dahil fiyatı KDV hariçmiş gibi girip KDV\'yi iki kez eklemek.',
                        'Fatura numaralarını atlamak veya aynı numarayı iki kez kullanmak.',
                        'Faturayı 7 günlük süreden sonra kesmek.',
                        'e-Fatura mükellefi olan bir alıcıya e-Arşiv fatura düzenlemek.',
                    ] },
                ],
            },
        ],
        faq: [
            { q: 'Şahıs olarak fatura kesebilir miyim?', a: 'Fatura kesebilmek için vergi mükellefiyetinizin (şahıs şirketi veya serbest meslek kaydı) olması gerekir. Serbest meslek erbabı fatura yerine serbest meslek makbuzu düzenler.' },
            { q: 'Faturada KDV ayrı gösterilmek zorunda mı?', a: 'Evet. KDV mükellefleri düzenledikleri faturada hesaplanan KDV\'yi mal veya hizmet bedelinden ayrı olarak göstermelidir.' },
            { q: 'Odivon ile hazırladığım fatura resmi e-Fatura yerine geçer mi?', a: 'Hayır. Odivon FaturaPro faturayı hazırlamanıza ve PDF olarak almanıza yardımcı olur; e-Fatura veya e-Arşiv mükellefiyseniz faturayı GİB\'e bağlı bir sistem üzerinden de düzenlemeniz gerekir.' },
        ],
    },

    'proforma-fatura-nedir': {
        intro: [
            'Proforma fatura, bir satış gerçekleşmeden önce alıcıya gönderilen ve satışın koşullarını gösteren ön faturadır. Görünüşü normal bir faturaya benzer, ancak hukuki ve vergisel açıdan bir teklif niteliğindedir.',
            'Bu yazıda proforma faturanın ne işe yaradığını, normal faturadan farkını ve hazırlarken nelere dikkat etmeniz gerektiğini anlatıyoruz.',
        ],
        sections: [
            {
                h: 'Proforma fatura ne işe yarar?',
                blocks: [
                    { ul: [
                        'Alıcının satın alma kararından önce fiyatı, miktarı ve koşulları net olarak görmesini sağlar.',
                        'Alıcının kendi şirketinde ödeme onayı veya bütçe onayı almasında kullanılır.',
                        'İhracatta akreditif açılması, ithalat izni veya bazı gümrük ön işlemleri için istenebilir.',
                        'Ön ödemeli (peşin) satışlarda alıcıya ne kadar ödeme yapacağını bildirir.',
                    ] },
                ],
            },
            {
                h: 'Proforma fatura ile normal fatura arasındaki farklar',
                blocks: [
                    { ul: [
                        'Proforma fatura bir vergi belgesi değildir; muhasebe kayıtlarına gelir veya gider olarak işlenmez.',
                        'Proforma fatura KDV doğurmaz ve KDV beyannamesine girmez. Satış gerçekleştiğinde ayrıca normal fatura düzenlenir.',
                        'Normal faturanın 7 günlük düzenleme süresi proforma için geçerli değildir.',
                        'Proforma faturada belirtilen koşullar, alıcı kabul edene kadar bağlayıcı bir satış anlamına gelmez; çoğunlukla bir geçerlilik süresi yazılır.',
                    ] },
                ],
            },
            {
                h: 'Proforma faturada hangi bilgiler bulunmalı?',
                blocks: [
                    'Proforma için yasal bir şablon yoktur, ancak alıcının karar verebilmesi için şu bilgilerin yer alması önerilir:',
                    { ul: [
                        'Belgenin üzerinde açıkça "Proforma Fatura" ibaresi.',
                        'Satıcı ve alıcı bilgileri.',
                        'Proforma numarası ve düzenleme tarihi.',
                        'Ürün veya hizmetlerin tanımı, miktarı, birim fiyatı ve toplamı.',
                        'Uygulanacak KDV oranı ve tahmini KDV tutarı.',
                        'Para birimi, ödeme koşulları ve banka bilgileri.',
                        'Teslim şekli ve süresi (ihracatta teslim şekli, örneğin EXW veya FOB).',
                        'Teklifin geçerlilik süresi.',
                    ] },
                ],
            },
            {
                h: 'Proforma faturadan gerçek faturaya geçiş',
                blocks: [
                    'Alıcı proformayı onaylayıp mal teslim edildiğinde veya hizmet tamamlandığında normal fatura düzenlenir. Bu faturadaki tutarlar proformadakiyle aynı olabileceği gibi miktar veya fiyat değişikliklerine göre farklılaşabilir. Ön ödeme alındıysa bu durum faturada ayrıca belirtilebilir.',
                    'Odivon FaturaPro\'da fatura formunda belge türü olarak proforma seçebilir, satış kesinleştiğinde aynı bilgilerle satış faturasını hazırlayabilirsiniz.',
                ],
            },
        ],
        faq: [
            { q: 'Proforma fatura ile ödeme alınabilir mi?', a: 'Evet, alıcı proformadaki tutarı ön ödeme olarak yatırabilir. Ancak mal teslimi veya hizmet tamamlandığında normal fatura düzenlenmesi gerekir.' },
            { q: 'Proforma fatura gider olarak yazılır mı?', a: 'Hayır. Proforma bir vergi belgesi olmadığı için gider veya KDV indirimi için kullanılamaz.' },
            { q: 'Proforma fatura ile teklif aynı şey mi?', a: 'Amaçları benzerdir. Proforma, faturaya çok yakın bir biçimde düzenlenen ayrıntılı bir tekliftir ve özellikle dış ticarette resmi işlemler için tercih edilir.' },
        ],
    },

    'e-fatura-e-arsiv-farki': {
        intro: [
            'e-Fatura ve e-Arşiv fatura, ikisi de elektronik ortamda düzenlenen ve kağıt faturayla aynı hukuki niteliğe sahip belgelerdir. Aralarındaki temel fark, faturanın kime düzenlendiği ve alıcıya nasıl ulaştırıldığıdır.',
        ],
        sections: [
            {
                h: 'e-Fatura nedir?',
                blocks: [
                    'e-Fatura, e-Fatura sistemine kayıtlı iki mükellef arasında düzenlenen faturadır. Fatura, Gelir İdaresi Başkanlığı (GİB) altyapısı üzerinden doğrudan alıcının sistemine iletilir; çıktı alınması veya e-posta ile gönderilmesi gerekmez.',
                    'e-Fatura iki senaryoyla düzenlenebilir:',
                    { ul: [
                        'Temel senaryo: Fatura alıcıya ulaştığı anda geçerlidir; alıcı sistem üzerinden reddedemez.',
                        'Ticari senaryo: Alıcı faturayı belirli süre içinde sistem üzerinden kabul veya reddedebilir.',
                    ] },
                ],
            },
            {
                h: 'e-Arşiv fatura nedir?',
                blocks: [
                    'e-Arşiv fatura, e-Fatura mükellefi olan bir satıcının e-Fatura sistemine kayıtlı olmayan alıcılara (tüketiciler veya kayıtlı olmayan işletmeler) düzenlediği elektronik faturadır. Alıcıya e-posta ile ya da kağıt çıktı olarak iletilir ve faturanın bilgileri GİB\'e raporlanır.',
                    'İnternet üzerinden satış yapanlar için e-Arşiv faturanın elektronik olarak iletilmesi ayrıca zorunludur.',
                ],
            },
            {
                h: 'Karşılaştırma',
                blocks: [
                    { ul: [
                        'Alıcı: e-Fatura yalnızca kayıtlı mükelleflere; e-Arşiv ise kayıtlı olmayan herkese düzenlenir.',
                        'İletim: e-Fatura GİB üzerinden alıcının sistemine; e-Arşiv e-posta veya çıktı ile iletilir.',
                        'Ret ve itiraz: e-Faturada ticari senaryoda sistem üzerinden ret mümkündür; e-Arşivde iptal satıcı tarafından yapılır.',
                        'Saklama: İkisi de elektronik ortamda saklanır.',
                    ] },
                ],
            },
            {
                h: 'Kimler e-Fatura ve e-Arşive geçmek zorunda?',
                blocks: [
                    'GİB, belirli bir yıllık brüt satış hasılatını aşan mükellefleri e-Fatura sistemine geçmekle yükümlü tutar. Bu eşik yıllar içinde kademeli olarak düşürülmüştür. Ayrıca internetten satış yapanlar, gayrimenkul ve motorlu araç alım satımı yapanlar gibi bazı sektörler cirodan bağımsız olarak kapsama alınmıştır. e-Fatura mükellefi olanlar, kayıtlı olmayan alıcılara kestikleri faturalar için e-Arşiv sistemini de kullanır.',
                    'Güncel eşik ve sektör listesi her yıl değişebileceği için kendi durumunuzu GİB duyurularından veya mali müşavirinizden kontrol edin.',
                ],
            },
            {
                h: 'Alıcının e-Fatura mükellefi olup olmadığını nasıl anlarım?',
                blocks: [
                    'GİB\'in e-Fatura kayıtlı kullanıcılar listesinde alıcının vergi numarasıyla arama yapabilirsiniz. Kullandığınız entegratör veya muhasebe programı da bu kontrolü fatura düzenlerken otomatik yapar. Kayıtlı bir alıcıya e-Arşiv fatura düzenlemek hatalı belge düzenlemek anlamına gelir.',
                ],
            },
            {
                h: 'Odivon FaturaPro nerede devreye girer?',
                blocks: [
                    'Odivon FaturaPro bir GİB özel entegratörü değildir. Kağıt fatura kullanan veya yurt dışına fatura kesen işletmeler faturalarını Odivon ile hazırlayıp PDF olarak gönderebilir. e-Fatura veya e-Arşiv mükellefiyseniz resmi faturanızı GİB\'e bağlı bir sistem üzerinden düzenlemeniz gerekir.',
                ],
            },
        ],
        faq: [
            { q: 'e-Arşiv fatura ile e-Fatura aynı şey mi?', a: 'Hayır. İkisi de elektronik faturadır ama e-Fatura kayıtlı mükellefler arasında GİB üzerinden iletilir; e-Arşiv ise kayıtlı olmayan alıcılara e-posta veya çıktı ile verilir.' },
            { q: 'e-Fatura mükellefi olmayan biri e-Arşiv düzenleyebilir mi?', a: 'e-Arşiv uygulaması, e-Fatura sistemine kayıtlı mükelleflerin kayıtlı olmayan alıcılara düzenlediği faturalar içindir. GİB portalı üzerinden gönüllü olarak da sisteme geçilebilir.' },
            { q: 'e-Arşiv faturanın çıktısı alınmalı mı?', a: 'Alıcı isterse çıktı verilebilir; internet satışlarında ise e-Arşiv faturanın elektronik olarak iletilmesi zorunludur.' },
        ],
    },

    'kdv-nasil-hesaplanir': {
        intro: [
            'Katma Değer Vergisi (KDV), mal ve hizmet satışlarında fiyatın üzerine eklenen ve satıcının devlete aktardığı bir vergidir. Fatura keserken en sık yapılan hata, KDV dahil ile KDV hariç tutarları karıştırmaktır.',
            'Bu rehberde iki temel hesabı, güncel oranları ve örnekleri bulacaksınız. Hesabı hızlıca yapmak için ücretsiz KDV hesaplama aracımızı da kullanabilirsiniz.',
        ],
        sections: [
            {
                h: 'Türkiye\'de güncel KDV oranları',
                blocks: [
                    { ul: [
                        '%20: Genel oran. Mal ve hizmetlerin çoğu bu orana tabidir.',
                        '%10: Bazı gıda ürünleri, otel konaklaması gibi indirimli orana tabi mal ve hizmetler.',
                        '%1: Bazı temel gıda ürünleri gibi sınırlı sayıda mal ve hizmet.',
                    ] },
                    'Hangi ürünün hangi orana girdiği KDV Kanunu\'na ekli listelerle belirlenir. Bu oranlar Temmuz 2023\'ten beri geçerlidir; değişiklik olursa GİB duyurularından takip edin.',
                ],
            },
            {
                h: 'KDV hariç tutara KDV eklemek',
                blocks: [
                    'Formül: KDV dahil tutar = KDV hariç tutar × (1 + KDV oranı)',
                    'Örnek: 1.000 TL\'lik bir hizmete %20 KDV eklenecek. 1.000 × 0,20 = 200 TL KDV. KDV dahil tutar 1.000 + 200 = 1.200 TL olur.',
                ],
            },
            {
                h: 'KDV dahil tutardan KDV\'yi ayırmak',
                blocks: [
                    'Formül: KDV hariç tutar = KDV dahil tutar ÷ (1 + KDV oranı). KDV tutarı = KDV dahil tutar − KDV hariç tutar.',
                    'Örnek: Müşteriye 1.200 TL (KDV dahil) fiyat verdiniz ve oran %20. 1.200 ÷ 1,20 = 1.000 TL matrah, 1.200 − 1.000 = 200 TL KDV.',
                    'Sık yapılan hata: 1.200 × 0,20 = 240 TL hesaplamak. KDV dahil tutar zaten KDV\'yi içerdiği için oranla doğrudan çarpmak yanlış sonuç verir.',
                ],
            },
            {
                h: 'Farklı oranlar içeren faturalar',
                blocks: [
                    'Bir faturada farklı oranlara tabi kalemler varsa KDV her oran için ayrı hesaplanır ve faturada oran bazında gösterilir. Örneğin %10 oranlı 500 TL ve %20 oranlı 1.000 TL kalem için KDV 50 + 200 = 250 TL, toplam 1.750 TL olur.',
                ],
            },
            {
                h: 'İskonto varsa KDV nasıl hesaplanır?',
                blocks: [
                    'Faturada gösterilen iskonto, KDV hesaplanmadan önce matrahtan düşülür. 1.000 TL\'lik satışta %10 iskonto uygulanırsa matrah 900 TL, %20 KDV 180 TL, toplam 1.080 TL olur.',
                ],
            },
        ],
        faq: [
            { q: 'KDV dahil fiyattan KDV nasıl çıkarılır?', a: 'KDV dahil tutarı (1 + oran) ile bölün. %20 için 1,20\'ye bölmek KDV hariç tutarı verir; aradaki fark KDV\'dir.' },
            { q: 'Yuvarlama nasıl yapılır?', a: 'KDV tutarı genellikle kuruş hassasiyetinde (iki ondalık) yuvarlanır. Çok kalemli faturalarda satır bazında ve toplamda yuvarlama farkı oluşabilir; muhasebe programınızın kuralını tutarlı kullanın.' },
            { q: 'Yurt dışına kesilen faturada KDV olur mu?', a: 'Hizmet ihracatı ve mal ihracatı belirli şartlarla KDV\'den istisnadır. Ayrıntılar için yurt dışına fatura kesme rehberimize bakın.' },
        ],
    },

    'faturada-bulunmasi-gereken-bilgiler': {
        intro: [
            'Bir belgenin fatura olarak kabul edilebilmesi için Vergi Usul Kanunu\'nun (VUK) 230. maddesinde sayılan bilgileri içermesi gerekir. Eksik bilgiyle düzenlenen fatura hem sizin hem alıcınızın vergi işlemlerinde sorun çıkarabilir.',
        ],
        sections: [
            {
                h: 'VUK 230. maddeye göre zorunlu bilgiler',
                blocks: [
                    { ol: [
                        'Faturanın düzenlenme tarihi, seri ve sıra numarası.',
                        'Faturayı düzenleyenin adı, varsa ticaret unvanı, iş adresi, bağlı olduğu vergi dairesi ve hesap (vergi kimlik) numarası.',
                        'Alıcının adı, ticaret unvanı, adresi ve varsa vergi dairesi ile hesap numarası.',
                        'Malın veya işin nevi (cinsi), miktarı, fiyatı ve tutarı.',
                        'Satılan malların teslim tarihi ve irsaliye numarası (irsaliyeli fatura kullanılmıyorsa ve sevk irsaliyesi düzenlendiyse).',
                    ] },
                    'Bunlara ek olarak, KDV mükellefleri hesapladıkları KDV\'yi faturada ayrıca göstermek zorundadır. Kağıt faturalarda matbaa bilgileri ve faturanın Maliye Bakanlığı ile anlaşmalı bir matbaada basıldığı da belge üzerinde yer alır.',
                ],
            },
            {
                h: 'Uygulamada eklenmesi önerilen bilgiler',
                blocks: [
                    { ul: [
                        'Ödeme vadesi ve ödeme şekli.',
                        'Banka hesap bilgileri (IBAN).',
                        'Genel toplamın yazıyla gösterimi.',
                        'İskonto, tevkifat veya istisna varsa açıklaması ve dayanağı.',
                        'Sipariş veya sözleşme numarası.',
                    ] },
                ],
            },
            {
                h: 'Alıcı tüketici ise',
                blocks: [
                    'Fatura bir tüketiciye düzenleniyorsa alıcının vergi numarası yoktur; adı soyadı ve adresi yazılır. e-Arşiv faturalarda tüketicinin T.C. kimlik numarası da istenebilir; bilinmiyorsa sistemlerin kabul ettiği genel numara kullanılabilir.',
                ],
            },
            {
                h: 'Eksik veya hatalı bilgi olursa ne olur?',
                blocks: [
                    'Zorunlu bilgilerden birinin eksik olması, faturanın usule aykırı düzenlendiği anlamına gelir ve özel usulsüzlük cezasına konu olabilir. Alıcı açısından da hatalı fatura gider veya KDV indirimi için sorun yaratır. Fark edilen hatalar için faturanın iptali veya düzeltici belge düzenlenmesi gerekir; bu konuyu fatura iptali rehberimizde anlattık.',
                ],
            },
            {
                h: 'Odivon FaturaPro ile eksiksiz fatura',
                blocks: [
                    'Odivon FaturaPro\'da Türkiye\'yi seçtiğinizde form, VUK 230\'da istenen satıcı ve alıcı alanlarını, satır bilgilerini ve KDV dökümünü içerecek şekilde hazırlanır. Firma bilgilerinizi bir kez kaydettiğinizde sonraki faturalarda tekrar yazmanız gerekmez.',
                ],
            },
        ],
        faq: [
            { q: 'Faturada imza zorunlu mu?', a: 'VUK 230 imzayı zorunlu bilgiler arasında saymaz. Kağıt faturalarda kaşe ve imza uygulamada yaygındır; e-Fatura ve e-Arşiv faturada mali mühür veya elektronik imza kullanılır.' },
            { q: 'Fatura numarası nasıl olmalı?', a: 'Numaralar seri ve sıra numarası şeklinde, kesintisiz ve tekrarsız ilerlemelidir. e-Fatura ve e-Arşivde numara formatı sistem tarafından belirlenir.' },
            { q: 'Yabancı dilde fatura düzenlenebilir mi?', a: 'Yurt dışındaki müşterilere düzenlenen faturalarda Türkçe ile birlikte yabancı dil kullanmak yaygındır. Defter kayıtları ve vergi incelemesi açısından Türkçe karşılıkların bulunması önerilir.' },
        ],
    },

    'kdv-tevkifati-nedir': {
        intro: [
            'KDV tevkifatı, faturada hesaplanan KDV\'nin bir kısmının veya tamamının satıcı yerine alıcı tarafından vergi dairesine beyan edilip ödenmesidir. Amaç, vergi kaybı riskinin yüksek olduğu sektörlerde KDV\'nin tahsilatını güvence altına almaktır.',
        ],
        sections: [
            {
                h: 'Tevkifat nasıl çalışır?',
                blocks: [
                    'Normalde satıcı, faturada gösterdiği KDV\'nin tamamını alıcıdan tahsil eder ve kendi beyannamesiyle öder. Tevkifatlı işlemde ise alıcı, KDV\'nin belirlenen kısmını satıcıya ödemez; bu kısmı kendi adına "2 No.lu KDV Beyannamesi" ile beyan edip vergi dairesine yatırır. Satıcıya yalnızca kalan KDV ödenir.',
                ],
            },
            {
                h: 'Oranlar nasıl okunur?',
                blocks: [
                    'Tevkifat oranları onda bir cinsinden ifade edilir. 9/10, KDV\'nin onda dokuzunun alıcı tarafından ödeneceğini; 4/10 ise onda dördünün alıcıya, onda altısının satıcıya kalacağını gösterir. Tam tevkifatta KDV\'nin tamamı alıcı tarafından beyan edilir.',
                    'Örneğin yapım işlerinde 4/10, işgücü temin hizmetlerinde 9/10 oranları uygulanır. Hangi işte hangi oranın geçerli olduğu KDV Genel Uygulama Tebliği\'nde sayılmıştır ve zaman zaman güncellenir.',
                ],
            },
            {
                h: 'Örnek hesap',
                blocks: [
                    '10.000 TL\'lik, %20 KDV\'ye ve 9/10 tevkifata tabi bir hizmet düşünelim:',
                    { ul: [
                        'Hesaplanan KDV: 10.000 × 0,20 = 2.000 TL.',
                        'Tevkif edilen KDV (alıcı öder): 2.000 × 9/10 = 1.800 TL.',
                        'Satıcıya ödenecek KDV: 2.000 − 1.800 = 200 TL.',
                        'Alıcının satıcıya ödeyeceği toplam: 10.000 + 200 = 10.200 TL.',
                    ] },
                ],
            },
            {
                h: 'Kimler tevkifat uygular?',
                blocks: [
                    'Tevkifatı uygulamakla sorumlu olan taraf alıcıdır. Kamu kurumları, belirli büyüklükteki işletmeler ve KDV mükellefleri, tebliğde sayılan işler için tevkifat uygular. Alıcı tüketiciyse veya sorumlu tutulmamışsa tevkifat yapılmaz. Ayrıca kısmi tevkifat, tebliğde belirtilen tutarın altındaki işlemlerde uygulanmaz; güncel tutarı mali müşavirinizden teyit edin.',
                ],
            },
            {
                h: 'Faturada nasıl gösterilir?',
                blocks: [
                    'Tevkifatlı faturada mal veya hizmet bedeli, hesaplanan KDV, tevkif edilen KDV ve satıcıya ödenecek KDV ayrı ayrı gösterilir. Tevkifat oranı (ör. 9/10) ve işlemin türü de belirtilir. e-Faturada her tevkifat türünün bir kodu vardır ve fatura bu kodla düzenlenir.',
                ],
            },
        ],
        faq: [
            { q: 'Tevkifatı kim beyan eder?', a: 'Tevkif edilen KDV\'yi alıcı, 2 No.lu KDV Beyannamesi ile beyan eder ve öder. Satıcı yalnızca kendisine ödenen KDV kısmını beyan eder.' },
            { q: 'Tevkifat satıcının zararına mı?', a: 'Hayır, KDV\'nin toplam tutarı değişmez; yalnızca kimin ödediği değişir. Ancak satıcı tahsil edemediği KDV nedeniyle KDV iadesi talep etmek durumunda kalabilir.' },
            { q: 'Tüketiciye kesilen faturada tevkifat olur mu?', a: 'Hayır. Tevkifat yükümlülüğü, tebliğde sorumlu tutulan alıcılar için geçerlidir.' },
        ],
    },

    'serbest-meslek-makbuzu': {
        intro: [
            'Serbest meslek makbuzu (SMM), serbest meslek erbabının verdiği hizmet karşılığında aldığı ücreti belgelemek için düzenlediği belgedir. Avukatlar, mali müşavirler, doktorlar, mühendisler, mimarlar, tasarımcılar ve kendi adına çalışan yazılımcılar gibi serbest meslek kaydı olan kişiler fatura yerine serbest meslek makbuzu düzenler.',
        ],
        sections: [
            {
                h: 'Serbest meslek makbuzu ile fatura arasındaki farklar',
                blocks: [
                    { ul: [
                        'Fatura, ticari faaliyet (mal satışı veya ticari hizmet) için; serbest meslek makbuzu ise serbest meslek faaliyeti için düzenlenir.',
                        'Serbest meslek makbuzu, ücretin tahsil edildiği anda düzenlenir; fatura ise teslimden itibaren 7 gün içinde.',
                        'Serbest meslek makbuzunda, alıcı bir işletmeyse gelir vergisi stopajı gösterilir.',
                    ] },
                ],
            },
            {
                h: 'Stopaj ve KDV hesabı',
                blocks: [
                    'Hizmeti alan taraf vergi kesintisi yapmakla sorumlu bir işletme ise, brüt ücret üzerinden %20 gelir vergisi stopajı keser ve bunu serbest meslek erbabı adına vergi dairesine öder. KDV ise brüt ücret üzerinden ayrıca hesaplanır.',
                    'Örnek: Brüt ücret 10.000 TL, KDV oranı %20.',
                    { ul: [
                        'KDV: 10.000 × 0,20 = 2.000 TL.',
                        'Gelir vergisi stopajı: 10.000 × 0,20 = 2.000 TL.',
                        'Net tahsil edilen tutar: 10.000 + 2.000 − 2.000 = 10.000 TL.',
                    ] },
                    'Hizmet bir tüketiciye (nihai kişiye) verilirse stopaj yapılmaz; tahsil edilen tutar brüt ücret ile KDV\'nin toplamıdır.',
                ],
            },
            {
                h: 'e-Serbest Meslek Makbuzu (e-SMM)',
                blocks: [
                    'Serbest meslek erbabı için e-SMM uygulaması zorunludur; makbuzlar GİB\'in e-SMM sistemi veya özel entegratörler üzerinden elektronik olarak düzenlenir ve alıcıya e-posta ile iletilir. Kağıt makbuz kullanımı istisnai durumlarla sınırlıdır.',
                ],
            },
            {
                h: 'Yurt dışındaki müşteriye hizmet veren serbest meslek erbabı',
                blocks: [
                    'Yurt dışındaki bir müşteriye verilen ve yurt dışında yararlanılan hizmetler hizmet ihracatı sayılabilir ve KDV\'den istisna olabilir. Yabancı müşteri Türkiye\'de stopaj sorumlusu olmadığı için stopaj da uygulanmaz. Bu durumda makbuzda istisna açıklaması yer alır; ayrıntılar için yurt dışına fatura kesme rehberimize bakın.',
                ],
            },
        ],
        faq: [
            { q: 'Serbest meslek erbabı fatura kesebilir mi?', a: 'Serbest meslek faaliyeti için belge serbest meslek makbuzudur. Aynı kişi ayrıca ticari faaliyette bulunuyorsa o faaliyet için fatura düzenler.' },
            { q: 'Stopajı kim öder?', a: 'Hizmeti alan işletme, brüt ücretten stopajı keserek muhtasar beyanname ile vergi dairesine öder. Serbest meslek erbabı bu tutarı yıllık beyannamesinde mahsup eder.' },
            { q: 'Makbuz ne zaman düzenlenir?', a: 'Ücretin tahsil edildiği anda. Tahsilat yapılmadan makbuz düzenlenmesi zorunlu değildir.' },
        ],
    },

    'fatura-duzenleme-suresi': {
        intro: [
            'Faturanın ne zaman kesileceği Vergi Usul Kanunu\'nda açıkça belirlenmiştir. Süreyi kaçırmak, faturanın hiç düzenlenmemiş sayılması ve ceza ile sonuçlanabilir.',
        ],
        sections: [
            {
                h: '7 gün kuralı',
                blocks: [
                    'VUK\'un 231. maddesine göre fatura, malın teslimi veya hizmetin yapıldığı tarihten itibaren en geç 7 gün içinde düzenlenmelidir. Bu süre içinde düzenlenmeyen fatura hiç düzenlenmemiş sayılır.',
                ],
            },
            {
                h: 'Süre nasıl sayılır?',
                blocks: [
                    { ul: [
                        'Süre, malın teslim edildiği veya hizmetin tamamlandığı günü izleyen günden itibaren takvim günü olarak sayılır; hafta sonları ve tatiller de süreye dahildir.',
                        'Sevk irsaliyesi ile teslim edilen mallarda süre, malın teslim (sevk) tarihinden başlar.',
                        'Kısım kısım yapılan hizmetlerde, her kısmın tamamlandığı tarih esas alınabilir; sözleşmenin yapısına göre değerlendirilir.',
                        'Teslimden önce fatura düzenlemek mümkündür; süre kuralı yalnızca geç düzenlemeyi sınırlar.',
                    ] },
                ],
            },
            {
                h: 'e-Fatura ve e-Arşivde de geçerli mi?',
                blocks: [
                    'Evet. 7 günlük süre, faturanın biçiminden bağımsız olarak geçerlidir. e-Arşiv faturaların ayrıca GİB\'e belirli süreler içinde raporlanması gerekir; bu raporlama genellikle kullandığınız entegratör tarafından otomatik yapılır.',
                ],
            },
            {
                h: 'Süre aşılırsa ne olur?',
                blocks: [
                    'Süresinde düzenlenmeyen fatura hiç düzenlenmemiş sayıldığı için, fatura düzenlememe veya almama durumunda öngörülen özel usulsüzlük cezası (VUK 353) uygulanabilir. Bu ceza hem faturayı vermeyen satıcıya hem de faturayı almayan alıcıya kesilebilir. Ceza tutarları her yıl yeniden değerleme oranında güncellenir.',
                ],
            },
            {
                h: 'Süreyi kaçırmamak için öneriler',
                blocks: [
                    { ul: [
                        'Teslim veya hizmet tamamlandığı gün faturayı hazırlamayı alışkanlık hâline getirin.',
                        'Tekrarlayan hizmetler için aynı bilgileri kullanan şablon faturalar oluşturun.',
                        'Bekleyen faturaları haftalık olarak kontrol edin.',
                    ] },
                    'Odivon FaturaPro\'da müşteri bilgilerinizi kaydedip birkaç dakikada fatura hazırlayabilir, faturalarınızı tek bir listeden takip edebilirsiniz.',
                ],
            },
        ],
        faq: [
            { q: 'Fatura kaç gün içinde kesilmeli?', a: 'Malın teslimi veya hizmetin yapıldığı tarihten itibaren en geç 7 gün içinde.' },
            { q: '7 günlük sürede hafta sonu sayılır mı?', a: 'Evet, süre takvim günü olarak sayılır.' },
            { q: 'Ödeme alınmadan fatura kesilir mi?', a: 'Evet. Fatura düzenleme yükümlülüğü ödemeye değil teslime veya hizmetin yapılmasına bağlıdır. Serbest meslek makbuzu ise tahsilatta düzenlenir.' },
        ],
    },

    'yurt-disina-fatura-kesme': {
        intro: [
            'Yurt dışındaki bir müşteriye mal satıyor veya hizmet veriyorsanız faturanızda KDV, para birimi ve dil konusunda dikkat etmeniz gereken kurallar vardır. Bu rehberde Türkiye\'deki bir işletmenin yurt dışına fatura keserken bilmesi gerekenleri özetliyoruz.',
        ],
        sections: [
            {
                h: 'Hizmet ihracatında KDV istisnası',
                blocks: [
                    'KDV Kanunu\'nun 11/1-a ve 12/2. maddelerine göre, yurt dışındaki bir müşteri için yapılan ve yurt dışında yararlanılan hizmetler KDV\'den istisnadır. Yazılım geliştirme, tasarım, danışmanlık ve çeviri gibi hizmetler bu kapsamda değerlendirilebilir.',
                    'İstisnadan yararlanmak için:',
                    { ul: [
                        'Müşterinin yurt dışında yerleşik olması,',
                        'Hizmetten yurt dışında yararlanılması,',
                        'Hizmet bedelinin faturada gösterilmesi gerekir.',
                    ] },
                    'Faturada KDV hesaplanmaz ve istisna açıklaması (ör. "3065 sayılı KDV Kanunu 11/1-a maddesi uyarınca KDV\'den istisnadır") yazılır.',
                ],
            },
            {
                h: 'Mal ihracatı',
                blocks: [
                    'Yurt dışına mal satışında fatura, gümrük beyannamesi ile birlikte işlem görür ve mal ihracatı da KDV\'den istisnadır. e-Fatura mükellefleri ihracat faturalarını e-Fatura sisteminin ihracat senaryosuyla düzenler. Küçük tutarlı e-ticaret gönderilerinde (mikro ihracat) basitleştirilmiş usuller uygulanır.',
                ],
            },
            {
                h: 'Döviz cinsinden fatura',
                blocks: [
                    'Yurt dışına fatura euro, dolar veya sterlin gibi yabancı para cinsinden düzenlenebilir. Vergi Usul Kanunu\'na göre dövizli tutarlar, kayıtlara Türk lirası karşılığıyla alınır; bunun için genellikle işlem tarihindeki T.C. Merkez Bankası döviz alış kuru kullanılır. Faturada kur ve TL karşılığını belirtmek kayıtlarınızı kolaylaştırır.',
                ],
            },
            {
                h: 'Dil ve içerik',
                blocks: [
                    'Yabancı müşterinin faturayı anlayabilmesi için Türkçe ile birlikte İngilizce (çift dilli) fatura düzenlemek uygulamada en güvenli yoldur. Faturada şunlar bulunmalıdır:',
                    { ul: [
                        'Sizin bilgileriniz ve Türkiye vergi numaranız.',
                        'Müşterinin unvanı, adresi, ülkesi ve varsa kendi ülkesindeki vergi numarası (ör. AB\'de VAT numarası).',
                        'Hizmetin veya malın açık tanımı.',
                        'Para birimi, tutar ve ödeme bilgileri (IBAN, SWIFT/BIC kodu).',
                        'KDV istisnası açıklaması.',
                    ] },
                ],
            },
            {
                h: 'Müşterinin ülkesindeki kurallar',
                blocks: [
                    'Bazı ülkelerde alıcı, yurt dışından aldığı hizmet için kendi ülkesinde KDV\'yi beyan eder (ters ibraz / reverse charge). Bu durumda faturada "reverse charge" ibaresinin bulunması müşterinizin işini kolaylaştırır. Odivon FaturaPro\'daki ülke rehberlerinde Almanya, Fransa, İngiltere, ABD ve diğer ülkelerin vergi oranlarını ve fatura gerekliliklerini bulabilirsiniz.',
                ],
            },
        ],
        faq: [
            { q: 'Yurt dışına kesilen faturada KDV olur mu?', a: 'Yurt dışında yararlanılan hizmetler ve ihraç edilen mallar şartları sağlıyorsa KDV\'den istisnadır; faturada KDV hesaplanmaz, istisna maddesi yazılır.' },
            { q: 'Fatura euro veya dolar olarak kesilebilir mi?', a: 'Evet. Kayıtlarda TL karşılığı esas alınır; genellikle Merkez Bankası döviz alış kuru kullanılır.' },
            { q: 'Yurt dışı faturası İngilizce olabilir mi?', a: 'Müşteri için İngilizce kullanılabilir; Türkçe karşılıkların da bulunduğu çift dilli fatura önerilir.' },
        ],
    },

    'fatura-iptali-ve-iade-faturasi': {
        intro: [
            'Hatalı düzenlenen bir faturanın düzeltilmesi veya iade edilen bir malın belgelenmesi, faturanın biçimine (kağıt, e-Fatura, e-Arşiv) ve alıcının faturayı kayıtlarına alıp almadığına göre farklı yollarla yapılır.',
        ],
        sections: [
            {
                h: 'Kağıt faturanın iptali',
                blocks: [
                    'Kağıt fatura alıcıya verilmeden önce hata fark edilirse, tüm nüshaları üzerine "İptal" yazılarak ciltte bırakılır ve saklanır. Fatura alıcıya verildiyse, alıcıdan geri alınıp aynı şekilde iptal edilebilir. Alıcı faturayı kayıtlarına aldıysa iptal yerine düzeltici belge (iade faturası veya fiyat farkı faturası) düzenlenmesi gerekir.',
                ],
            },
            {
                h: 'e-Arşiv faturanın iptali',
                blocks: [
                    'e-Arşiv fatura, düzenleyen satıcı tarafından GİB portalı veya entegratör üzerinden iptal edilebilir. İptal işlemi de GİB\'e raporlanır. Alıcı tüketiciyse ve fatura e-posta ile gönderildiyse, iptal bilgisinin de alıcıya iletilmesi uygun olur.',
                ],
            },
            {
                h: 'e-Faturanın reddi ve iptali',
                blocks: [
                    { ul: [
                        'Ticari senaryo: Alıcı faturayı belirli süre içinde sistem üzerinden reddedebilir; reddedilen faturanın yerine doğrusu düzenlenir.',
                        'Temel senaryo: Fatura sistem üzerinden reddedilemez. Alıcı, faturayı aldığı tarihten itibaren 8 gün içinde GİB portalındaki itiraz bölümü, KEP (kayıtlı elektronik posta), noter veya taahhütlü posta ile itiraz ederek faturayı iptal ettirebilir.',
                        'Bu yollar kullanılamıyorsa veya süre geçtiyse, düzeltme iade faturası ile yapılır.',
                    ] },
                ],
            },
            {
                h: 'İade faturası nedir, kim keser?',
                blocks: [
                    'İade faturası, satın alınan malın satıcıya geri verildiğini belgeleyen faturadır ve malı iade eden alıcı tarafından düzenlenir. Alıcı, iade ettiği malı kendi adına satıcıya fatura etmiş olur; böylece satıcının satışı ve KDV\'si düzeltilir.',
                    'İade faturasında orijinal faturanın tarihi ve numarasına atıf yapılması, iade edilen miktar ve tutarın açıkça yazılması önerilir.',
                ],
            },
            {
                h: 'Alıcı tüketiciyse',
                blocks: [
                    'Tüketicilerin fatura düzenleme yükümlülüğü yoktur. Bu durumda iade, tüketicinin imzaladığı iade tutanağı veya satıcının iade işlemini belgeleyen kayıtlarıyla belgelenir. Uygulamanın ayrıntıları işletmenin durumuna göre değişebileceğinden mali müşavirinize danışın.',
                ],
            },
            {
                h: 'Fiyat farkı ve iskonto faturası',
                blocks: [
                    'Mal iade edilmeden yalnızca fiyatta değişiklik olduysa (ör. sonradan verilen iskonto veya fiyat hatası), satıcı fiyat farkı faturası düzenler ya da alıcı lehine iskonto faturası düzenlenir. Böylece asıl fatura iptal edilmeden tutar düzeltilir.',
                ],
            },
        ],
        faq: [
            { q: 'e-Fatura iptal süresi kaç gün?', a: 'Temel senaryodaki e-Faturaya alıcı, faturayı aldığı tarihten itibaren 8 gün içinde GİB portalı, KEP, noter veya taahhütlü posta ile itiraz edebilir.' },
            { q: 'İade faturasını kim keser?', a: 'Malı iade eden alıcı keser. Alıcı tüketiciyse iade, tutanak gibi belgelerle kayıt altına alınır.' },
            { q: 'Kayıtlara alınmış fatura iptal edilebilir mi?', a: 'Genellikle hayır. Bu durumda iade faturası, fiyat farkı faturası gibi düzeltici belgeler kullanılır.' },
        ],
    },
    'fatura-ornegi': {
        intro: [
            'İlk faturasını hazırlayan çoğu kişi önce "doğru bir fatura nasıl görünür?" sorusuna cevap arar. Bu yazıda Türkiye\'de kullanılan standart bir satış faturasının bölümlerini tek tek gösteriyor, her alana ne yazılacağını örnek değerlerle anlatıyoruz.',
            'Yazının sonunda aynı düzeni hazır bir şablon olarak nasıl kullanabileceğinizi de bulabilirsiniz. Odivon FaturaPro\'nun fatura formu bu bölümleri sırasıyla doldurmanızı ister ve sonucu PDF olarak verir.',
        ],
        sections: [
            {
                h: 'Bir faturanın bölümleri',
                blocks: [
                    'Kağıt, PDF veya e-Arşiv olsun, düzgün bir fatura yukarıdan aşağıya şu bölümlerden oluşur:',
                    { ol: [
                        'Başlık: belgenin türü ("Fatura", "Proforma Fatura", "İade Faturası" gibi), fatura numarası ve düzenleme tarihi.',
                        'Satıcı bilgileri: ad soyad veya ticaret unvanı, adres, vergi dairesi, vergi kimlik numarası; varsa telefon, e-posta ve MERSİS numarası.',
                        'Alıcı bilgileri: adı veya unvanı, adresi, vergi dairesi ve vergi numarası (tüketicide ad soyad ve adres).',
                        'Kalemler tablosu: sıra no, mal veya hizmetin açıklaması, miktar, birim, birim fiyat, KDV oranı ve satır tutarı.',
                        'Toplamlar: ara toplam, varsa iskonto, KDV tutarı (oranlara göre ayrı ayrı) ve genel toplam; genel toplamın yazıyla tekrarı.',
                        'Ödeme bilgileri: vade tarihi, ödeme şekli, banka adı ve IBAN.',
                        'Notlar: teslim şekli, sipariş numarası, varsa istisna veya tevkifat açıklaması.',
                    ] },
                ],
            },
            {
                h: 'Örnek: bir hizmet faturası',
                blocks: [
                    'Bir grafik tasarımcının bir şirkete logo ve kurumsal kimlik çalışması faturaladığını düşünelim. Faturanın kalemler ve toplamlar bölümü şöyle görünür:',
                    { ul: [
                        '1. kalem: Logo tasarımı, 1 adet, birim fiyat 8.000 TL, KDV %20, tutar 8.000 TL.',
                        '2. kalem: Kurumsal kimlik kılavuzu, 1 adet, birim fiyat 4.000 TL, KDV %20, tutar 4.000 TL.',
                        'Ara toplam: 12.000 TL.',
                        'KDV (%20): 2.400 TL.',
                        'Genel toplam: 14.400 TL (Yalnız on dört bin dört yüz Türk lirasıdır).',
                    ] },
                    'Kalem tutarları her zaman KDV hariç yazılır, KDV toplamlar bölümünde ayrıca gösterilir. Birim fiyatı KDV dahil düşündüyseniz önce KDV\'yi ayırmanız gerekir; bunun için KDV hesaplama rehberimize bakabilirsiniz.',
                ],
            },
            {
                h: 'Örnek: farklı KDV oranlı bir mal faturası',
                blocks: [
                    'Aynı faturada farklı KDV oranına tabi ürünler olabilir. Bu durumda her oranın matrahı ve KDV\'si ayrı satırlarda gösterilir:',
                    { ul: [
                        'Kitap, 10 adet x 200 TL = 2.000 TL (KDV %10: 200 TL).',
                        'Kırtasiye seti, 5 adet x 300 TL = 1.500 TL (KDV %20: 300 TL).',
                        'Ara toplam 3.500 TL, toplam KDV 500 TL, genel toplam 4.000 TL.',
                    ] },
                    'Oranları tek bir "KDV" satırında birleştirmek alıcının muhasebesinde hataya yol açar; oran bazında ayrı göstermek en güvenli yoldur.',
                ],
            },
            {
                h: 'Şablon kullanırken dikkat edilecekler',
                blocks: [
                    { ul: [
                        'Fatura numarasını her seferinde bir artırın; atlanan veya tekrar eden numara denetimde sorun çıkarır.',
                        'Tarih olarak teslim veya hizmetin tamamlandığı tarihten itibaren 7 gün içinde bir gün kullanın.',
                        'Excel veya Word şablonunda formülleri kontrol edin; yuvarlama farkları genel toplamda kuruş hatası yaratabilir.',
                        'e-Fatura veya e-Arşiv mükellefiyseniz şablon yalnızca taslak içindir; resmi faturayı GİB\'e bağlı sistemde düzenlemeniz gerekir.',
                    ] },
                ],
            },
            {
                h: 'Hazır şablon yerine çevrim içi fatura',
                blocks: [
                    'Odivon FaturaPro\'da Türkiye\'yi seçtiğinizde KDV oranları (%1, %10, %20) ve TL hazır gelir; kalemleri girdiğiniz anda ara toplam, oran bazında KDV ve genel toplam hesaplanır. Belgeyi tek tıkla PDF olarak indirebilirsiniz. Üye olmadan da deneyebilirsiniz.',
                ],
            },
        ],
        faq: [
            { q: 'Fatura şablonu ile kesilen fatura geçerli mi?', a: 'e-Fatura veya e-Arşiv mükellefi değilseniz, zorunlu bilgileri içeren ve kayıtlarınıza işlediğiniz fatura geçerlidir. Kağıt fatura kullananların ise anlaşmalı matbaada basılmış seri ve sıra numaralı belge kullanması gerekir.' },
            { q: 'Faturada genel toplamın yazıyla yazılması zorunlu mu?', a: 'Kanunda açıkça sayılan bir zorunluluk değildir, ancak uygulamada çok yaygındır ve tutar üzerinde oynanmasını zorlaştırdığı için önerilir.' },
            { q: 'Faturaya logo koymak gerekir mi?', a: 'Hayır, logo zorunlu değildir. Ancak markanızın tanınmasına yardım eder ve faturanın daha profesyonel görünmesini sağlar.' },
        ],
    },

    'irsaliyeli-fatura-nedir': {
        intro: [
            'Malı müşteriye gönderirken yanında bir belge bulunması gerekir: sevk irsaliyesi. İrsaliyeli fatura ise irsaliye ile faturayı tek belgede birleştirir. Hangisinin ne zaman kullanılacağı, özellikle mal satan küçük işletmeler için sık karıştırılan bir konudur.',
        ],
        sections: [
            {
                h: 'Sevk irsaliyesi nedir?',
                blocks: [
                    'Sevk irsaliyesi, malın satıcının işyerinden çıkıp alıcıya taşındığını gösteren belgedir. Vergi Usul Kanunu\'na göre fatura henüz düzenlenmemiş malların taşınması sırasında araçta bulunması gerekir. Malın cinsini ve miktarını gösterir; fiyat yazılması zorunlu değildir.',
                    'İrsaliye düzenlendikten sonra fatura, malın teslim tarihinden itibaren en geç 7 gün içinde kesilir. Faturada ilgili irsaliyenin tarihi ve numarası belirtilir.',
                ],
            },
            {
                h: 'İrsaliyeli fatura nedir?',
                blocks: [
                    'İrsaliyeli fatura, sevk irsaliyesi yerine de geçen faturadır. Mal teslimiyle aynı anda fatura kesildiğinde iki ayrı belge düzenlemek yerine tek belge kullanılır. Belgenin üzerinde hem fatura hem irsaliye bilgileri (sevk tarihi, sevk adresi gibi) yer alır.',
                    { ul: [
                        'Avantajı: tek belge, daha az işlem, belge numaralarının takibi kolay.',
                        'Dezavantajı: fiyat ve tutarlar taşıma sırasında belgede görünür; fatura teslim anında kesilmek zorundadır.',
                    ] },
                ],
            },
            {
                h: 'Hangisini kullanmalıyım?',
                blocks: [
                    { ul: [
                        'Malı gönderdiğiniz anda fiyat ve miktar kesinse irsaliyeli fatura pratiktir.',
                        'Fiyat sonradan belli olacaksa veya birden fazla sevkiyatı tek faturada toplayacaksanız önce sevk irsaliyesi, sonra 7 gün içinde fatura kesin.',
                        'Yalnızca hizmet satıyorsanız irsaliyeye ihtiyacınız yoktur.',
                    ] },
                ],
            },
            {
                h: 'e-İrsaliye',
                blocks: [
                    'e-Fatura mükelleflerinin bir kısmı, belirli ciro eşiklerini aşanlar ve bazı sektörler (ör. akaryakıt, demir-çelik, şeker gibi) için e-İrsaliye kullanımı zorunludur. e-İrsaliye GİB altyapısı üzerinden düzenlenir ve taşıma sırasında kağıt çıktısı yerine elektronik kaydı esas alınır. Kapsamın güncel hâlini GİB duyurularından kontrol edin.',
                ],
            },
            {
                h: 'Sık yapılan hatalar',
                blocks: [
                    { ul: [
                        'İrsaliyesiz mal taşımak: denetimde özel usulsüzlük cezasına yol açabilir.',
                        'İrsaliyeden sonra faturayı 7 günden geç kesmek.',
                        'Faturada irsaliye numarasına atıf yapmamak.',
                        'İrsaliyedeki miktar ile faturadaki miktarın farklı olması.',
                    ] },
                ],
            },
        ],
        faq: [
            { q: 'Sevk irsaliyesinde fiyat yazmak zorunlu mu?', a: 'Hayır. Sevk irsaliyesinde malın cinsi ve miktarı yeterlidir; fiyat yazılması zorunlu değildir.' },
            { q: 'Kargoyla gönderilen ürünler için irsaliye gerekir mi?', a: 'Fatura kargo ile birlikte gönderiliyorsa ayrıca irsaliye gerekmez. Fatura sonradan kesilecekse malın yanında irsaliye bulunmalıdır.' },
            { q: 'Bir faturada birden fazla irsaliye olabilir mi?', a: 'Evet. Aynı alıcıya yapılan birden fazla sevkiyat, her biri teslimden itibaren 7 gün içinde kalmak şartıyla tek faturada toplanabilir; faturada tüm irsaliye numaraları yazılır.' },
        ],
    },

    'gider-pusulasi-nedir': {
        intro: [
            'Vergi mükellefi olmayan birinden mal veya hizmet satın aldığınızda karşı taraf size fatura veremez. Bu durumda alışı belgelemek için gider pusulası kullanılır. Gider pusulası, faturanın tersine, alıcı tarafından düzenlenir.',
        ],
        sections: [
            {
                h: 'Gider pusulası ne zaman düzenlenir?',
                blocks: [
                    'Vergi Usul Kanunu\'na göre birinci ve ikinci sınıf tüccarlar ile serbest meslek erbabı, vergiden muaf esnaftan veya vergi mükellefi olmayan kişilerden yaptıkları alımlar için gider pusulası düzenler. Örnekler:',
                    { ul: [
                        'Evden el işi ürün satan ve esnaf muaflığından yararlanan birinden alım.',
                        'Mükellef olmayan bir kişiye yaptırılan tek seferlik tamir veya montaj işi.',
                        'Bireysel bir kişiden ikinci el eşya satın alınması.',
                    ] },
                ],
            },
            {
                h: 'Gider pusulasında bulunması gereken bilgiler',
                blocks: [
                    { ul: [
                        'Düzenleme tarihi ve sıra numarası.',
                        'İşin mahiyeti, malın cinsi, miktarı ve fiyatı.',
                        'Ödenen tutar.',
                        'Satıcının (işi yapanın) adı soyadı, adresi ve T.C. kimlik numarası.',
                        'İki tarafın imzası.',
                    ] },
                    'Gider pusulası iki nüsha düzenlenir; bir nüshası satıcıya verilir, diğeri alıcıda kalır.',
                ],
            },
            {
                h: 'Stopaj (gelir vergisi kesintisi)',
                blocks: [
                    'Bazı alımlarda, özellikle mükellef olmayan kişilere yaptırılan işlerde, alıcının ödeme sırasında gelir vergisi stopajı kesip muhtasar beyanname ile vergi dairesine yatırması gerekir. Kesinti oranı işin türüne göre değişir ve bazı ödemeler (ör. esnaf muaflığı kapsamındaki satışlar) stopajdan muaftır. Doğru oranı mali müşavirinizle kontrol edin.',
                ],
            },
            {
                h: 'Gider pusulası ile fatura arasındaki fark',
                blocks: [
                    { ul: [
                        'Fatura satıcı tarafından, gider pusulası alıcı tarafından düzenlenir.',
                        'Faturada KDV gösterilir; gider pusulasında genellikle KDV yoktur, çünkü satıcı KDV mükellefi değildir.',
                        'Her ikisi de alıcının gider kaydı için geçerli belgedir.',
                    ] },
                ],
            },
        ],
        faq: [
            { q: 'Gider pusulası e-belge olarak düzenlenebilir mi?', a: 'Evet. e-Gider Pusulası uygulaması bazı mükellefler için kullanılabilir; zorunluluk kapsamını GİB duyurularından takip edin.' },
            { q: 'Fatura kesebilen birinden gider pusulasıyla alım yapılabilir mi?', a: 'Hayır. Karşı taraf fatura düzenleme yükümlülüğü olan bir mükellefse fatura istenmelidir; gider pusulası yalnızca mükellef olmayan veya muaf kişilerden yapılan alımlar içindir.' },
            { q: 'Gider pusulası yazılmazsa ne olur?', a: 'Alım belgesiz kalır ve gider olarak yazılamayabilir; ayrıca belge düzenlememek özel usulsüzlük cezasına neden olabilir.' },
        ],
    },

    'faturada-iskonto': {
        intro: [
            'Müşterinize indirim yaptığınızda bunu faturada doğru göstermek, hem KDV hesabının doğru çıkması hem de karşı tarafın muhasebesi için önemlidir. Bu rehberde satır iskontosu, fatura altı iskonto ve sonradan verilen iskontonun nasıl gösterileceğini örneklerle anlatıyoruz.',
        ],
        sections: [
            {
                h: 'İskonto KDV matrahını düşürür',
                blocks: [
                    'Fatura üzerinde gösterilen iskonto, KDV matrahından düşülür. Yani KDV, indirimli tutar üzerinden hesaplanır. Önce iskonto uygulanır, sonra kalan tutara KDV eklenir.',
                    'Örnek: 10.000 TL\'lik bir satışta %10 iskonto yapıldığında matrah 9.000 TL olur. %20 KDV 1.800 TL, genel toplam 10.800 TL\'dir.',
                ],
            },
            {
                h: 'Satır iskontosu',
                blocks: [
                    'İndirim yalnızca belirli ürün veya hizmetlere uygulanıyorsa, iskonto ilgili satırda gösterilir:',
                    { ul: [
                        'Ürün A: 4 adet x 1.000 TL = 4.000 TL, %5 iskonto (200 TL), net 3.800 TL.',
                        'Ürün B: 2 adet x 1.500 TL = 3.000 TL, iskonto yok, net 3.000 TL.',
                        'Matrah 6.800 TL, KDV %20 = 1.360 TL, genel toplam 8.160 TL.',
                    ] },
                ],
            },
            {
                h: 'Fatura altı (genel) iskonto',
                blocks: [
                    'Tüm faturaya uygulanan indirim, ara toplamdan sonra ayrı bir satırda gösterilir. Faturada farklı KDV oranları varsa iskonto her oranın matrahına oransal olarak dağıtılmalıdır; aksi hâlde oran bazında KDV yanlış hesaplanır.',
                ],
            },
            {
                h: 'Sonradan verilen iskonto (ciro primi, vade farkı)',
                blocks: [
                    'Fatura kesildikten sonra verilen indirimler, örneğin yıl sonu ciro primi, ayrıca belgelendirilir. Uygulamada indirimi veren satıcı, alıcı lehine bir iskonto faturası düzenler; bu fatura satıcının satışını ve KDV\'sini azaltır. Ciro primlerinin belgelenmesinde tarafların durumuna göre farklı uygulamalar olabildiğinden mali müşavirinize danışın.',
                ],
            },
            {
                h: 'Sık yapılan hatalar',
                blocks: [
                    { ul: [
                        'KDV\'yi indirimsiz tutar üzerinden hesaplamak.',
                        'İskontoyu sadece genel toplamdan düşüp KDV satırını güncellememek.',
                        'Farklı KDV oranlı kalemlerde genel iskontoyu tek orana uygulamak.',
                        'Yüzde ve tutar iskontosunu aynı satırda karıştırmak.',
                    ] },
                    'Odivon FaturaPro\'da her satıra iskonto girebilirsiniz; KDV indirimli tutar üzerinden otomatik hesaplanır.',
                ],
            },
        ],
        faq: [
            { q: 'İskonto faturada gösterilmek zorunda mı?', a: 'Fatura üzerinde yapılan indirimin, matrahı doğru göstermek için faturada ayrıca belirtilmesi önerilir. Doğrudan indirimli birim fiyat yazmak da mümkündür.' },
            { q: 'Peşin ödeme indirimi nasıl gösterilir?', a: 'Fatura kesilirken biliniyorsa faturada iskonto olarak; ödeme sonradan yapıldığında ortaya çıkıyorsa ayrı bir iskonto belgesiyle gösterilir.' },
            { q: 'İskonto oranında bir sınır var mı?', a: 'Hayır, yasal bir sınır yoktur. Ancak emsal bedelin çok altında yapılan satışlar vergi incelemesinde sorgulanabilir.' },
        ],
    },

    'fiyat-teklifi-nasil-hazirlanir': {
        intro: [
            'İyi hazırlanmış bir fiyat teklifi, müşterinin karar vermesini kolaylaştırır ve sonradan çıkabilecek anlaşmazlıkları önler. Bu rehberde bir teklifte bulunması gereken bölümleri, geçerlilik süresini ve teklifi faturaya dönüştürmeyi anlatıyoruz.',
        ],
        sections: [
            {
                h: 'Fiyat teklifinde bulunması gerekenler',
                blocks: [
                    { ol: [
                        'Başlık ve teklif numarası: "Fiyat Teklifi" ibaresi, numara ve tarih.',
                        'Taraflar: sizin ve müşterinizin bilgileri, yetkili kişinin adı.',
                        'Kapsam: yapılacak iş veya satılacak ürünlerin ayrıntılı tanımı. Kapsam dışında kalanları da yazın.',
                        'Fiyatlar: kalem kalem miktar, birim fiyat ve tutar; fiyatların KDV hariç mi dahil mi olduğu.',
                        'Ödeme koşulları: peşinat, ara ödemeler, vade ve ödeme yöntemi.',
                        'Teslim süresi ve şekli.',
                        'Geçerlilik süresi: teklifin hangi tarihe kadar geçerli olduğu.',
                        'Onay alanı: müşterinin teklifi kabul ettiğini gösteren imza veya yazılı onay.',
                    ] },
                ],
            },
            {
                h: 'Geçerlilik süresi neden önemli?',
                blocks: [
                    'Maliyetler, döviz kurları ve iş yükünüz değişir. Süresiz bir teklif, aylar sonra eski fiyattan iş yapmak zorunda kalmanıza yol açabilir. Genellikle 7 ile 30 gün arası bir süre yazılır; döviz kuruna bağlı ürünlerde daha kısa süre veya kur şartı ("fiyatlar teklif tarihindeki kura göre hesaplanmıştır") eklenir.',
                ],
            },
            {
                h: 'Teklif, proforma ve fatura arasındaki fark',
                blocks: [
                    { ul: [
                        'Fiyat teklifi: satışın koşullarını öneren belgedir; serbest biçimdedir.',
                        'Proforma fatura: faturaya çok benzeyen, özellikle dış ticarette kullanılan ayrıntılı tekliftir.',
                        'Fatura: satış gerçekleştikten sonra düzenlenen resmi vergi belgesidir.',
                    ] },
                    'Teklif ve proforma vergi belgesi değildir; muhasebe kaydına girmez ve KDV doğurmaz.',
                ],
            },
            {
                h: 'Kabul oranını artıran ipuçları',
                blocks: [
                    { ul: [
                        'Teklifi aynı gün veya en geç ertesi gün gönderin.',
                        'Birden fazla seçenek sunun (temel, standart, kapsamlı paket).',
                        'Belirsiz ifadeler yerine ölçülebilir kapsam yazın ("3 revizyon hakkı" gibi).',
                        'Teklifi PDF olarak, logonuz ve iletişim bilgilerinizle gönderin.',
                        'Geçerlilik süresi dolmadan kısa bir hatırlatma yapın.',
                    ] },
                ],
            },
            {
                h: 'Tekliften faturaya',
                blocks: [
                    'Müşteri teklifi onayladığında aynı kalemleri ve fiyatları kullanarak faturayı düzenlersiniz. Odivon FaturaPro\'da belge türü olarak proforma seçerek teklifinizi faturaya benzer, düzenli bir PDF olarak hazırlayabilir; iş tamamlandığında satış faturasını aynı formdan, aynı kalemlerle düzenleyebilirsiniz.',
                ],
            },
        ],
        faq: [
            { q: 'Fiyat teklifi bağlayıcı mıdır?', a: 'Geçerlilik süresi içinde kabul edilen teklif, taraflar arasında sözleşmenin kurulmasını sağlayabilir. Bu yüzden fiyat ve kapsamı dikkatle yazmak ve süre belirtmek önemlidir.' },
            { q: 'Teklifte KDV gösterilmeli mi?', a: 'Gösterilmesi önerilir. En azından fiyatların KDV hariç mi dahil mi olduğu açıkça yazılmalıdır; aksi hâlde sonradan anlaşmazlık çıkabilir.' },
            { q: 'Teklif e-posta ile gönderilebilir mi?', a: 'Evet. Teklifin resmi bir biçim şartı yoktur; PDF olarak e-posta veya mesajla göndermek yaygın ve yeterlidir.' },
        ],
    },

    'kur-farki-faturasi': {
        intro: [
            'Döviz cinsinden yapılan bir satışın bedeli fatura tarihinden sonra ödendiğinde, aradaki kur değişimi nedeniyle TL karşılığı farklılaşır. Bu fark kur farkı olarak adlandırılır ve yurt içi satışlarda ayrıca faturalanması gerekir.',
        ],
        sections: [
            {
                h: 'Kur farkı nasıl oluşur?',
                blocks: [
                    'Örnek: 1.000 USD\'lik bir hizmet, kurun 35,00 TL olduğu gün faturalandı; fatura TL karşılığı 35.000 TL\'dir. Müşteri ödemeyi kurun 36,00 TL olduğu gün yaptı ve satıcı 36.000 TL\'lik değer tahsil etti. Aradaki 1.000 TL satıcı lehine oluşan kur farkıdır.',
                ],
            },
            {
                h: 'Kur farkı faturasını kim keser?',
                blocks: [
                    { ul: [
                        'Kur farkı satıcı lehine oluştuysa (kur yükseldi), satıcı alıcıya kur farkı faturası keser.',
                        'Kur farkı alıcı lehine oluştuysa (kur düştü), alıcı satıcıya kur farkı faturası keser.',
                    ] },
                    'Yurt içi teslimlerde kur farkı KDV matrahına dahildir; bu yüzden kur farkı faturasında asıl işlemin KDV oranı üzerinden KDV hesaplanır.',
                ],
            },
            {
                h: 'Örnek hesap',
                blocks: [
                    'Yukarıdaki örnekte satıcı lehine 1.000 TL kur farkı var. Asıl hizmet %20 KDV\'ye tabiyse satıcı 1.000 TL matrah + 200 TL KDV = 1.200 TL tutarlı kur farkı faturası düzenler. Faturada asıl faturanın tarih ve numarasına atıf yapılması önerilir.',
                ],
            },
            {
                h: 'İhracatta kur farkı',
                blocks: [
                    'KDV\'den istisna ihracat işlemlerinde oluşan kur farkı da istisna kapsamındadır; bu nedenle KDV hesaplanmaz. Kur farkı muhasebede kambiyo kârı veya zararı olarak kaydedilir. Yurt dışı faturalarının genel kuralları için yurt dışına fatura kesme rehberimize bakabilirsiniz.',
                ],
            },
            {
                h: 'Kur farkı riskini azaltmak',
                blocks: [
                    { ul: [
                        'Vadeyi kısa tutun veya peşin ödeme isteyin.',
                        'Sözleşmede hangi kurun (ödeme günü, fatura günü, belirli bir banka) esas alınacağını yazın.',
                        'Faturayı döviz cinsinden düzenleyip TL karşılığını Merkez Bankası döviz alış kuruyla gösterin.',
                    ] },
                    'Odivon FaturaPro faturayı farklı para birimlerinde (TL, USD, EUR, GBP ve diğerleri) hazırlamanıza izin verir.',
                ],
            },
        ],
        faq: [
            { q: 'Kur farkı faturası ne zaman kesilir?', a: 'Kur farkı ödeme anında kesinleşir; fatura bu tarihten itibaren 7 gün içinde düzenlenmelidir.' },
            { q: 'Küçük tutarlı kur farkları için de fatura gerekir mi?', a: 'Kural olarak tutardan bağımsız olarak belgelendirilmesi gerekir. Uygulamada küçük farklar dönem sonunda toplu olarak da faturalanabilir; mali müşavirinizle kontrol edin.' },
            { q: 'Kur farkında KDV oranı ne olur?', a: 'Kur farkı, ilgili olduğu asıl teslim veya hizmetin KDV oranına tabidir.' },
        ],
    },

    'fatura-vade-ve-tahsilat': {
        intro: [
            'Fatura kesmek işin yarısıdır; asıl önemli olan ödemeyi zamanında almaktır. Küçük işletmelerin nakit sıkıntısının en yaygın nedeni geciken tahsilatlardır. Bu rehberde faturada vadenin nasıl belirtileceğini ve ödemeleri nasıl takip edebileceğinizi anlatıyoruz.',
        ],
        sections: [
            {
                h: 'Faturaya vade tarihi yazın',
                blocks: [
                    'Faturada ödeme vadesi yazılmazsa müşteri ödemeyi istediği zaman yapabileceğini düşünebilir. "Ödeme vadesi: 15 gün" yerine açık bir tarih ("Son ödeme tarihi: 15.01.2027") yazmak daha etkilidir.',
                    { ul: [
                        'Peşin veya teslimde ödeme: küçük tutarlı ve yeni müşteriler için.',
                        '7–15 gün: hizmet işleri ve serbest çalışanlar için yaygın.',
                        '30–60 gün: kurumsal müşteriler ve toptan satışlarda sık görülür.',
                    ] },
                ],
            },
            {
                h: 'Ödemeyi kolaylaştırın',
                blocks: [
                    { ul: [
                        'IBAN\'ı faturanın görünür bir yerine, alıcı adıyla birlikte yazın.',
                        'Açıklama kısmına fatura numarasının yazılmasını isteyin; eşleştirme kolaylaşır.',
                        'Birden fazla ödeme yöntemi (havale/EFT, kart) sunun.',
                        'Faturayı iş biter bitmez gönderin; gecikmiş fatura gecikmiş ödeme demektir.',
                    ] },
                ],
            },
            {
                h: 'Tahsilat takibi için basit bir düzen',
                blocks: [
                    { ol: [
                        'Her faturayı "ödenmedi", "kısmen ödendi", "ödendi" durumlarıyla kaydedin.',
                        'Vade tarihinden 2–3 gün önce nazik bir hatırlatma gönderin.',
                        'Vade günü geçtiyse ertesi gün ikinci hatırlatmayı yapın.',
                        'Gecikme 15 günü aşarsa telefonla arayın ve yazılı bir ödeme planı isteyin.',
                        'Her ay sonunda vadesi geçmiş alacaklar listesini gözden geçirin.',
                    ] },
                ],
            },
            {
                h: 'Hatırlatma mesajı örneği',
                blocks: [
                    '"Merhaba, 2026/045 numaralı ve 12.400 TL tutarlı faturamızın son ödeme tarihi 15 Ocak. Ödemenizi yaptıysanız bu mesajı dikkate almayın. Fatura ve IBAN bilgileri ektedir. İyi çalışmalar."',
                    'Kısa, nazik ve tutar, vade, fatura numarası gibi bilgileri içeren bir mesaj, müşterinin ödemeyi hızla yapmasını sağlar.',
                ],
            },
            {
                h: 'Gecikme faizi ve yasal yollar',
                blocks: [
                    'Ticari işlemlerde, sözleşmede veya faturada belirtilmişse gecikme faizi talep edilebilir. Uzun süre ödenmeyen alacaklar için ihtarname, icra takibi veya arabuluculuk yollarına başvurulabilir. Bu adımlardan önce bir avukata danışmanız önerilir.',
                    'Odivon FaturaPro faturalarınızın ödeme durumunu takip etmenize ve vadesi yaklaşan faturalar için müşterilerinize WhatsApp üzerinden hatırlatma göndermenize yardımcı olur.',
                ],
            },
        ],
        faq: [
            { q: 'Faturada vade yazmak zorunlu mu?', a: 'Hayır, zorunlu bilgiler arasında değildir. Ancak tahsilatı hızlandırmak ve gecikme faizi talep edebilmek için yazılması güçlü şekilde önerilir.' },
            { q: 'Ödenmeyen fatura iptal edilebilir mi?', a: 'Hayır. Ödeme yapılmaması faturayı geçersiz kılmaz; alacak devam eder. Fatura yalnızca hatalı düzenlendiyse veya işlem gerçekleşmediyse iptal veya iade süreçleriyle düzeltilir.' },
            { q: 'Kısmi ödeme nasıl kaydedilir?', a: 'Alınan tutar tahsilat olarak kaydedilir, fatura "kısmen ödendi" durumunda kalır ve kalan bakiye için takip sürdürülür.' },
        ],
    },

    'sahis-sirketi-fatura-kesme': {
        intro: [
            'Serbest çalışmaya veya küçük bir işe başlayan birçok kişinin ilk sorusu "fatura kesebilmek için ne yapmam gerekiyor?" olur. Bu rehberde şahıs şirketi açmadan fatura kesilip kesilemeyeceğini, mükellefiyet türlerini ve ilk faturaya kadar olan adımları özetliyoruz.',
        ],
        sections: [
            {
                h: 'Şirket kurmadan fatura kesilir mi?',
                blocks: [
                    'Hayır. Fatura, vergi mükellefi olanların düzenleyebildiği bir belgedir. Fatura kesebilmek için vergi dairesine kayıtlı olmanız, yani en azından bir şahıs şirketi (ticari kazanç) veya serbest meslek kaydı (serbest meslek kazancı) açmanız gerekir. Mükellef olmayan birinden hizmet alan işletme ise fatura yerine gider pusulası düzenler.',
                ],
            },
            {
                h: 'Hangi mükellefiyet türü size uygun?',
                blocks: [
                    { ul: [
                        'Şahıs şirketi (ticari kazanç): mal alım satımı, e-ticaret, üretim ve ticari nitelikteki hizmetler için. Fatura düzenlersiniz.',
                        'Serbest meslek: avukat, mali müşavir, mimar, yazılımcı, tasarımcı, danışman gibi kişisel bilgi ve uzmanlığa dayalı işler için. Fatura yerine serbest meslek makbuzu düzenlersiniz.',
                        'Esnaf muaflığı: evden üretilen ürünlerin internetten satışı gibi belirli faaliyetler için; belirli sınırlar içinde kalındığında fatura düzenleme yükümlülüğü yoktur.',
                        'Genç girişimci istisnası: koşulları sağlayan 29 yaş altı girişimciler için belirli süre ve tutara kadar gelir vergisi istisnası vardır.',
                    ] },
                    'Hangi türün size uygun olduğu yaptığınız işe göre değişir; başvurmadan önce bir mali müşavirle görüşmeniz önerilir.',
                ],
            },
            {
                h: 'Şahıs şirketi açma adımları',
                blocks: [
                    { ol: [
                        'Faaliyet konunuzu (NACE kodu) ve işyeri adresinizi belirleyin. Ev adresi de işyeri olarak gösterilebilir.',
                        'İnteraktif Vergi Dairesi veya bir mali müşavir aracılığıyla işe başlama bildirimini yapın.',
                        'Vergi dairesinin yoklamasından sonra vergi levhanız oluşur.',
                        'Gerekiyorsa esnaf ve sanatkarlar odasına veya ticaret odasına kaydolun.',
                        'Fatura kullanacaksanız matbaa faturası bastırın ya da e-Arşiv faturaya başvurun.',
                    ] },
                ],
            },
            {
                h: 'İlk faturanızı keserken',
                blocks: [
                    'Faturanızda vergi dairenizi, vergi kimlik numaranızı (şahıslarda T.C. kimlik numarası) ve adresinizi eksiksiz yazın. KDV mükellefiyseniz KDV\'yi ayrı gösterin. Faturanın zorunlu bilgileri ve adımları için fatura nasıl kesilir rehberimize bakabilirsiniz.',
                ],
            },
            {
                h: 'Yurt dışına hizmet verenler için not',
                blocks: [
                    'Yurt dışındaki müşterilere yazılım, tasarım gibi hizmetler veren serbest çalışanlar, koşulları sağlıyorsa hizmet ihracatı KDV istisnasından yararlanabilir. Faturalar döviz cinsinden düzenlenebilir. Odivon FaturaPro, İngilizce ve diğer dillerde, farklı para birimlerinde fatura hazırlamanıza izin verir.',
                ],
            },
        ],
        faq: [
            { q: 'Şahıs şirketi açmanın maliyeti nedir?', a: 'Açılış için doğrudan vergi dairesi ücreti yoktur; masraflar oda kaydı, mali müşavir ücreti ve varsa matbaa veya e-belge giderlerinden oluşur.' },
            { q: 'Evden çalışırken şahıs şirketi açabilir miyim?', a: 'Evet. Ev adresinizi işyeri adresi olarak gösterebilirsiniz; kira veya ortak gider paylaşımı gibi konular için mali müşavirinize danışın.' },
            { q: 'Serbest meslek sahibi fatura kesebilir mi?', a: 'Serbest meslek erbabı kural olarak serbest meslek makbuzu düzenler. Yurt dışındaki müşterilere hizmet verirken uygulamada fatura da düzenlenebilir; bu konuyu mali müşavirinizle netleştirin.' },
        ],
    },
};
