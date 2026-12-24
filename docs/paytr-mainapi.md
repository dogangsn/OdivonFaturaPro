# FaturaPro kartla ödeme: PayTR + Odivon MainAPI

FaturaPro (Firebase projesi `generateinvoiceweb`) kart ödemesini kendisi almaz. Ödeme Odivon MainAPI
(`https://mainapi.odivon.com/api/v1`) üzerinden PayTR iFrame API ile alınır. Plan alanlarını yalnızca
MainAPI yazar; `firestore.rules` istemcinin ücretli plan yazmasını engeller.

Arayüz hazır ama `src/app/core/constants/business.constant.ts` içindeki `PAYMENTS.enabled = false`.
MainAPI'de aşağıdakiler yayına alınıp TEST modunda bir ödeme denendikten sonra `true` yapın.

## Akış

1. Kullanıcı /pricing'de Pro/Kurumsal seçer, ad-soyad, telefon, adres girer (PayTR bunları zorunlu ister).
2. Tarayıcı `POST /faturapro/payments/checkout` çağırır (Firebase ID token ile). MainAPI tutarı kendi
   kataloğundan hesaplar, ödeme oturumu açar, PayTR `get-token` çağırır, iFrame token'ı döner.
3. Tarayıcı `https://www.paytr.com/odeme/guvenli/{iframeToken}` adresini pencerede açar.
4. PayTR sonucu mevcut `POST /payments/callback/paytr` ucuna imzalı bildirir. MainAPI hash'i ve tutarı
   doğrular, ödeme başarılıysa Firestore'a planı yazar (idempotent), PayTR'ye `OK` döner.
5. PayTR kullanıcıyı `merchant_ok_url`'e döndürür:
   `https://faturapro.odivon.com/pricing?payment=success&session={sessionId}`. Sayfa iFrame içinde açılırsa
   kendini üst pencereye taşır, sonra `GET /faturapro/payments/sessions/{id}` ile durumu ~30 sn sorgular.
   Başarısızsa `merchant_fail_url`: `.../pricing?payment=failed&session={sessionId}`.

## MainAPI'de yapılacaklar

### 1. Ürün ve fiyat
- `faturapro` ürününü tanımla (şu an `GET /public/saas-pricing?product=faturapro` "Bilinmeyen ürün" döner).
- Planlar ortak `pro` ve `enterprise` kimlikleri. FaturaPro fiyatları: Pro 299 TL/ay, Kurumsal 799 TL/ay
  (yıllık şimdilik kullanılmıyor; `yearly` boş olabilir). Platform panelinden
  `PATCH /platform/saas-pricing/{planId}` ile ürüne özel fiyat verilebilmeli.
- Ürün TEST/CANLI modu: `PUT /platform/payments/modes/faturapro`.
- Arayüz fiyatları `GET /public/saas-pricing?product=faturapro` yanıtındaki `data.plans[].monthly`'den okur.

### 2. CORS
`https://faturapro.odivon.com` ve `https://generateinvoiceweb.web.app` kaynaklarına izin ver
(`Authorization, Content-Type` başlıkları, `GET, POST`). Şu an bu kaynaklar için preflight 404 dönüyor.

### 3. Kimlik doğrulama
FaturaPro kullanıcıları MainAPI tenant kullanıcısı değildir. Bu uçlar `Authorization: Bearer <Firebase ID token>`
alır ve token **`generateinvoiceweb` projesine göre** doğrulanır:
`aud == "generateinvoiceweb"`, `iss == "https://securetoken.google.com/generateinvoiceweb"`
(firebase-admin'de ikinci bir app: `initializeApp({ projectId: 'generateinvoiceweb', credential }, 'faturapro')`).
`uid` ve `email` token'dan alınır; istemciden gelen kullanıcı kimliğine güvenilmez.

### 4. `POST /api/v1/faturapro/payments/checkout`
İstek:
```json
{ "planId": "pro", "billingCycle": "monthly",
  "buyer": { "name": "Ayşe Yılmaz", "phone": "05321234567", "address": "Atatürk Cad. No:1 Kadıköy İstanbul" } }
```
- `planId` yalnızca `pro | enterprise`; tutar sunucu kataloğundan (istemci tutar göndermez).
- Oturum kaydı: `product: 'faturapro'`, `uid`, `email`, `planId`, `billingCycle`, `amount`, `status: 'pending'`.
- PayTR `get-token`: `merchant_oid` = oturum kimliği (yalnızca harf/rakam), `email`, `payment_amount` (kuruş),
  `user_name/phone/address` = buyer, `user_ip` = isteğin gerçek IP'si (Cloudflare `CF-Connecting-IP`),
  `user_basket` = `[["FaturaPro Pro Plan (aylık)", "299.00", 1]]`, `currency: TL`, `no_installment: 1`,
  `test_mode` ürünün moduna göre, `merchant_ok_url` / `merchant_fail_url` yukarıdaki gibi.
- Yanıt (mevcut zarf biçimi):
```json
{ "success": true, "data": { "sessionId": "fp7c1...", "iframeToken": "...", "amount": 299, "currency": "TRY" } }
```

### 5. `GET /api/v1/faturapro/payments/sessions/{id}`
Aynı Firebase token ile; yalnızca oturumun sahibi (`uid`) görebilir.
```json
{ "success": true, "data": { "sessionId": "fp7c1...", "status": "pending|paid|failed|expired", "planId": "pro", "planExpiresAt": "2027-01-24T..." } }
```

### 6. PayTR bildirimi -> Firestore plan yazımı
Mevcut `POST /payments/callback/paytr` içinde, oturumun ürünü `faturapro` ise ödeme doğrulandıktan sonra
`generateinvoiceweb` Firestore'una Admin SDK ile (servis hesabı anahtarı MainAPI ortam değişkeninde) yaz:
```
users/{uid}:
  plan: 'pro' | 'enterprise'
  monthlyInvoiceLimit: 999999
  customerLimit: 999999
  planBillingCycle: 'monthly'
  planExpiresAt: max(şimdi, mevcut planExpiresAt) + 1 ay   (Timestamp)
  lastPaymentSessionId: <sessionId>
  updatedAt: serverTimestamp()
```
- Aynı `merchant_oid` ikinci kez gelirse tekrar uzatma (idempotent; `lastPaymentSessionId` / oturum durumu).
- Uygulanamazsa mevcut "reviews" kaydına düşür.
- Servis hesabı: Firebase konsolu > generateinvoiceweb > Proje ayarları > Hizmet hesapları > yeni özel anahtar.
  Yalnızca Firestore yazma yetkisi yeterli (Cloud Datastore User rolü).

### 7. Süre bitişi
Günlük iş: `planExpiresAt < now` olan `users` kayıtlarını `plan: 'free', monthlyInvoiceLimit: 5, customerLimit: 5`
yap. Arayüz bitiş tarihi geçmiş planı bu iş çalışmasa da ücretsiz sayar (`effectivePlan`).

## Açma kontrol listesi
1. MainAPI 1-7 yayında, `faturapro` TEST modunda.
2. PayTR test kartıyla ödeme: plan Pro oldu, `planExpiresAt` +1 ay, ikinci bildirim süreyi uzatmadı.
3. `PAYMENTS.enabled = true` -> master'a push.
4. Satıcı bilgileri (`BUSINESS.address/taxOffice/taxNumber/mersisNo`) dolu; PayTR mağaza başvurusu bunları ister.
5. MainAPI'de `faturapro` modunu CANLI yap.
