import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SiteFooterComponent } from '../../shared/components/site-footer/site-footer.component';
import { BUSINESS } from '../../core/constants/business.constant';

/** Hakkımızda ve iletişim (/tr/hakkimizda). Yalnızca Türkçe; arama motorları ve reklam ağları için kim olduğumuzu anlatır. */
@Component({
    selector: 'app-about',
    standalone: true,
    imports: [RouterModule, SiteFooterComponent],
    template: `
    <div class="min-h-screen min-h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950">
        <header class="flex items-center justify-between px-4 sm:px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <a routerLink="/tr" class="flex items-center gap-2 text-primary" aria-label="Ana sayfa">
                <img src="/logo-128.webp" alt="" class="w-8 h-8 object-contain">
                <span class="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white">Odivon <span class="text-primary">FaturaPro</span></span>
            </a>
            <a routerLink="/tr/rehber" class="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary">Rehberler</a>
        </header>

        <main class="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed">
            <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Hakkımızda</h1>
            <p class="text-lg">Odivon FaturaPro, küçük işletmelerin, serbest çalışanların ve dış ticaret yapan firmaların faturalarını hızlı ve hatasız hazırlaması için geliştirilmiş çevrim içi bir fatura programıdır. Odivon'un yazılım ürünlerinden biridir.</p>

            <section class="space-y-3">
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Ne yapıyoruz?</h2>
                <ul class="list-disc ps-6 space-y-1.5">
                    <li>11 ülkenin KDV, GST ve satış vergisi kurallarına göre satış faturası ve proforma fatura hazırlama.</li>
                    <li>Türkçe, İngilizce, Almanca, Fransızca, İspanyolca, İtalyanca, Felemenkçe ve Arapça arayüz ve fatura.</li>
                    <li>Çok para birimli faturalar, PDF çıktısı, müşteri ve gider takibi, raporlar.</li>
                    <li>Ücretsiz KDV hesaplama aracı ve fatura, KDV, e-Fatura konularında Türkçe rehberler.</li>
                </ul>
            </section>

            <section class="space-y-3">
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">İlkelerimiz</h2>
                <ul class="list-disc ps-6 space-y-1.5">
                    <li>Temel fatura oluşturma ücretsizdir; üye olmadan da deneyebilirsiniz.</li>
                    <li>Verilerinizin nasıl işlendiğini <a routerLink="/gizlilik-politikasi" class="text-primary font-semibold hover:underline">gizlilik politikamızda</a> ve KVKK aydınlatma metnimizde açıkça anlatıyoruz.</li>
                    <li>Rehberlerimiz genel bilgilendirme amaçlıdır ve mevzuat değiştikçe güncellenir; kendi durumunuz için mali müşavirinize danışmanızı öneririz.</li>
                    <li>Odivon FaturaPro bir GİB özel entegratörü değildir; e-Fatura ve e-Arşiv mükellefleri resmi faturalarını GİB'e bağlı sistemlerden düzenlemelidir.</li>
                </ul>
            </section>

            <section class="space-y-3">
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">İletişim</h2>
                <p>Soru, öneri ve destek talepleriniz için bize e-posta ile ulaşabilirsiniz:
                    <a [href]="'mailto:' + email" class="text-primary font-semibold hover:underline">{{ email }}</a>.
                    Ana sayfadaki geri bildirim düğmesini de kullanabilirsiniz.</p>
                <p>Odivon'un diğer ürünleri için: <a href="https://odivon.com" class="text-primary font-semibold hover:underline">odivon.com</a></p>
            </section>

            <div class="flex flex-wrap gap-3 pt-2">
                <a routerLink="/create-invoice" [queryParams]="{ lang: 'tr', countryCode: 'TR' }"
                    class="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm">Ücretsiz fatura oluştur</a>
                <a routerLink="/tr/rehber"
                    class="px-5 py-2.5 rounded-xl font-semibold text-primary bg-white dark:bg-slate-900 border border-primary/30 hover:bg-primary/10">Rehberleri oku</a>
            </div>
        </main>

        <app-site-footer></app-site-footer>
    </div>
    `
})
export class AboutComponent {
    readonly email = BUSINESS.supportEmail;
}
