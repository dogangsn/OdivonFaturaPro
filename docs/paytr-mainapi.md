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

## MainAPI tarafı

Kod: MainAPI reposunda `src/modules/payments/faturapro-payments.ts` (2026-12-25, dal `claude/faturapro-paytr`).
- `faturapro` faturalama ürünü (kiracı modülü değil): fiyatlar Pro 299 / Kurumsal 799 TL aylık
  (yıllık 2990 / 7990), platform panelinden değiştirilebilir; TEST/CANLI modu panelden.
- `POST /faturapro/payments/checkout`: FaturaPro Firebase ID token'ı `generateinvoiceweb` projesine göre
  doğrulanır, tutar sunucuda hesaplanır, oturum `faturaproPayments/{FP...}`'ye yazılır, PayTR iFrame token döner.
- `GET /faturapro/payments/sessions/{id}`: yalnızca oturum sahibi; durum `pending | paid | test_paid | failed | expired`.
- Ortak PayTR bildirim adresi (`/payments/callback/paytr`) `FP...` siparişleri hash kontrolünden sonra buraya
  yönlendirir. CANLI ödeme `users/{uid}`'ye `plan`, limitler (999999), `planBillingCycle`, `planExpiresAt`,
  `lastPaymentSessionId` yazar; aynı bildirim ikinci kez süreyi uzatmaz. TEST ödemesi planı açmaz
  (`FATURAPRO_ACTIVATE_ON_SANDBOX=true` hariç). Tutar uyuşmazlığı `paymentReviews`'e düşer.
- Günlük iş: `planExpiresAt` geçmiş planları ücretsize döndürür.
- CORS: `faturapro.odivon.com`, `generateinvoiceweb.web.app`, `generateinvoiceweb.firebaseapp.com`.

## Açma kontrol listesi
1. MainAPI değişikliği main'e alınıp yayınlandı (Workers deploy).
2. Worker secret'ları: `FATURAPRO_FIREBASE_CLIENT_EMAIL`, `FATURAPRO_FIREBASE_PRIVATE_KEY`
   (Firebase konsolu > generateinvoiceweb > Proje ayarları > Hizmet hesapları > Yeni özel anahtar).
   Bunlar yoksa checkout "henüz kullanılamıyor" der, kimseden para alınmaz.
3. PayTR mağazasında Bildirim URL'si zaten `https://mainapi.odivon.com/api/v1/payments/callback/paytr`.
4. TEST modunda (gerekirse `FATURAPRO_ACTIVATE_ON_SANDBOX=true`) test kartıyla ödeme: plan Pro oldu,
   `planExpiresAt` +1 ay. Sonra bu değişkeni kaldır.
5. `PAYMENTS.enabled = true` -> master'a push.
6. Satıcı bilgileri (`BUSINESS.address/taxOffice/taxNumber/mersisNo`) dolu olmalı.
7. Platform panelinden `faturapro` modunu CANLI yap.
