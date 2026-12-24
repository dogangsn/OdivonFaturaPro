// Satıcı ve satış bilgileri. Yasal metinlerde, fiyatlandırma ve iletişim butonlarında kullanılır.
// Boş bırakılan alanlar arayüzde gizlenir veya "belirtilecek" olarak görünür; yayından önce doldurun.
export const BUSINESS = {
    legalName: 'Odivon Bilişim Teknolojileri',
    address: '',
    taxOffice: '',
    taxNumber: '',
    mersisNo: '',
    supportEmail: 'destek@odivon.com',
    /** Ana sayfadaki geri bildirim formunun gönderildiği adres. firestore.rules'taki /mail kuralıyla aynı olmalı. */
    feedbackEmail: 'info@odivon.com',
    /** Ülke koduyla, başında + olmadan (ör. 905321234567). Boşsa WhatsApp butonu gizlenir. */
    salesWhatsApp: '',
};

// Google AdSense: yalnızca ücretsiz plandaki kullanıcılara gösterilir.
// Yayıncı kimliği (ca-pub-...) ve reklam birimi kimliği boşsa hiçbir reklam yüklenmez.
export const ADSENSE = {
    clientId: '',
    slotId: '',
};

// PayTR ile kartla ödeme, Odivon MainAPI üzerinden (environment.mainApiBaseUrl).
// MainAPI'de "faturapro" ürünü ve /faturapro/payments uçları yayında değilken açmayın; ayrıntılar docs/paytr-mainapi.md.
// Fiyatlar MainAPI'deki ürün fiyatlarından okunur; buradaki değerler yalnızca MainAPI'ye ulaşılamazsa gösterilir.
export const PAYMENTS = {
    enabled: false,
    provider: 'paytr' as const,
    /** MainAPI'deki ürün kodu (public/saas-pricing?product=..., platform fiyat ve TEST/CANLI mod ayarı). */
    product: 'faturapro',
    fallbackPrices: { pro: 299, enterprise: 799 },
};
