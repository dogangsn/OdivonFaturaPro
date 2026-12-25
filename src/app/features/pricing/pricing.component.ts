import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { filter, firstValueFrom } from 'rxjs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';
import { UserProfile } from '../../core/models/user.model';
import { LanguageService } from '../../core/services/language.service';
import { AlertService } from '../../core/services/alert.service';
import { LanguageSwitcherComponent } from '../../shared/components/language-switcher/language-switcher.component';
import { LegalModalComponent } from '../../shared/components/legal-modal/legal-modal.component';
import { SiteFooterComponent } from '../../shared/components/site-footer/site-footer.component';
import { BUSINESS, PAYMENTS } from '../../core/constants/business.constant';
import { BillingCycle, PaidPlanId, PaymentBuyer, PaymentService, PlanPrice } from '../../core/services/payment.service';
import { effectivePlan, FREE_CUSTOMER_LIMIT, FREE_INVOICE_LIMIT } from '../../core/utils/plan-limits';
import { AnalyticsService } from '../../core/services/analytics.service';

@Component({
    selector: 'app-pricing',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule, LanguageSwitcherComponent, LegalModalComponent, SiteFooterComponent],
    templateUrl: './pricing.component.html',
    styles: [`:host { display: block; }`]
})
export class PricingComponent implements OnInit {
    private userService = inject(UserService);
    private authService = inject(AuthService);
    private alertService = inject(AlertService);
    private paymentService = inject(PaymentService);
    private analytics = inject(AnalyticsService);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private sanitizer = inject(DomSanitizer);
    private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    lang = inject(LanguageService);

    userProfile: UserProfile | null = null;
    currentPlan: 'free' | 'pro' | 'enterprise' = 'free';
    isUpdating = false;
    showUpgradeModal = false;
    showLegalModal = false;
    readonly hasWhatsApp = !!BUSINESS.salesWhatsApp;
    readonly paymentsEnabled = PAYMENTS.enabled;

    /** MainAPI'den gelen güncel fiyatlar; gelmezse PAYMENTS.fallbackPrices kullanılır. */
    private prices: Partial<Record<PaidPlanId, PlanPrice>> | null = null;
    billingCycle: BillingCycle = 'monthly';
    buyer: PaymentBuyer = { name: '', phone: '', address: '' };
    /** PayTR iFrame açıkken ödeme ekranı. */
    paytrUrl: SafeResourceUrl | null = null;

    get isLoggedIn(): boolean {
        return !!this.authService.currentUser;
    }
    targetPlanId: 'free' | 'pro' | 'enterprise' | null = null;

    private readonly planDefs = [
        {
            id: 'free',
            key: 'free',
            price: '₺0',
            features: ['pricing.f.free5', 'pricing.f.pdf', 'pricing.f.basicReports', 'pricing.f.emailSupport', 'pricing.f.withAds'],
            notIncluded: ['pricing.f.proforma', 'pricing.f.logo', 'pricing.f.csv', 'pricing.f.multiUser'],
            color: 'border-slate-200 dark:border-slate-800',
            btnClass: 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200'
        },
        {
            id: 'pro',
            key: 'pro',
            price: 'pro',
            features: ['pricing.f.adFree', 'pricing.f.unlimitedInvoices', 'pricing.f.proformaSales', 'pricing.f.logoBank', 'pricing.f.csvReports', 'pricing.f.darkMode', 'pricing.f.prioritySupport'],
            notIncluded: ['pricing.f.multiUserAccount'],
            color: 'border-primary shadow-xl shadow-primary/15 relative',
            btnClass: 'bg-primary text-white hover:bg-blue-700 shadow-lg shadow-primary/30'
        },
        {
            id: 'enterprise',
            key: 'ent',
            price: 'enterprise',
            features: ['pricing.f.adFree', 'pricing.f.unlimitedAll', 'pricing.f.roles', 'pricing.f.reminders', 'pricing.f.api', 'pricing.f.accountManager', 'pricing.f.phoneSupport'],
            notIncluded: [] as string[],
            color: 'border-purple-500 dark:border-purple-800 shadow-xl shadow-purple-500/10',
            btnClass: 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg shadow-purple-600/30'
        }
    ];

    get plans() {
        return this.lang.cached(`pricing.plans:${this.prices ? 'api' : 'fallback'}`, () => this.planDefs.map(p => ({
            id: p.id,
            name: this.lang.t(`pricing.${p.key}Name`),
            badge: this.lang.t(`pricing.${p.key}Badge`),
            price: p.price.startsWith('₺') ? p.price : this.formatPrice(this.monthlyPrice(p.price as PaidPlanId)),
            period: this.lang.t('pricing.perMonthly'),
            description: this.lang.t(`pricing.${p.key}Desc`),
            features: p.features.map(f => this.lang.t(f)),
            notIncluded: p.notIncluded.map(f => this.lang.t(f)),
            color: p.color,
            btnClass: p.btnClass
        })));
    }

    monthlyPrice(planId: PaidPlanId): number {
        return this.prices?.[planId]?.monthly ?? PAYMENTS.fallbackPrices[planId];
    }

    private formatPrice(amount: number): string {
        return '₺' + amount.toLocaleString('tr-TR', { maximumFractionDigits: 2 });
    }

    get targetPlan() {
        return this.plans.find(p => p.id === this.targetPlanId) || null;
    }

    ngOnInit() {
        // PayTR ödeme sonrası dönüş adresini iFrame içinde açar; sayfayı üst pencereye taşı.
        if (this.isBrowser && window.top && window.top !== window.self) {
            window.top.location.href = window.location.href;
            return;
        }

        // PayTR ödeme dönüşü: /pricing?payment=success|failed&session=...
        const payment = this.route.snapshot.queryParamMap.get('payment');
        const sessionId = this.route.snapshot.queryParamMap.get('session');
        if (payment === 'failed') {
            this.alertService.error(this.lang.t('pricing.paymentFailedTitle'), this.lang.t('pricing.paymentFailed'));
        } else if (payment === 'success' && !sessionId) {
            this.analytics.event('payment_success');
            this.alertService.success(this.lang.t('pricing.paymentSuccessTitle'), this.lang.t('pricing.paymentSuccess'));
        }
        if (payment) {
            this.router.navigate([], { queryParams: {}, replaceUrl: true });
        }

        if (this.paymentsEnabled && this.isBrowser) {
            this.paymentService.getPrices().then(prices => (this.prices = prices));
        }

        this.authService.user$.subscribe(async user => {
            if (user) {
                await this.loadProfile(user.uid);
            }
        });

        if (payment === 'success' && sessionId) {
            firstValueFrom(this.authService.user$.pipe(filter(u => !!u))).then(() => this.verifyPayment(sessionId));
        }
    }

    private async loadProfile(uid: string) {
        const profile = await this.userService.getUserProfile(uid);
        if (profile) {
            this.userProfile = profile;
            this.currentPlan = effectivePlan(profile);
            this.buyer = {
                name: this.buyer.name || profile.companyName || profile.displayName || '',
                phone: this.buyer.phone || profile.phone || profile.phoneNumber || '',
                address: this.buyer.address || profile.companyAddress || '',
            };
        }
    }

    /**
     * PayTR'nin başarılı dönüşü ödemenin onaylandığı anlamına gelmez; onay MainAPI'ye
     * PayTR bildirimiyle gelir. Oturum durumu birkaç kez sorgulanır.
     */
    async verifyPayment(sessionId: string, attempts = 10, delayMs = 3000): Promise<void> {
        this.alertService.loading(this.lang.t('pricing.verifyingPayment'));
        for (let i = 0; i < attempts; i++) {
            try {
                const session = await this.paymentService.getSession(sessionId);
                if (session.status === 'paid') {
                    this.analytics.event('payment_success', { plan: session.planId });
                    const uid = this.authService.currentUser?.uid;
                    if (uid) await this.loadProfile(uid);
                    await this.alertService.success(this.lang.t('pricing.paymentSuccessTitle'), this.lang.t('pricing.paymentSuccess'));
                    return;
                }
                if (session.status === 'test_paid') {
                    await this.alertService.info(this.lang.t('pricing.testPaidTitle'), this.lang.t('pricing.testPaid'));
                    return;
                }
                if (session.status === 'failed' || session.status === 'expired') {
                    await this.alertService.error(this.lang.t('pricing.paymentFailedTitle'), this.lang.t('pricing.paymentFailed'));
                    return;
                }
            } catch (error) {
                console.error('Ödeme durumu alınamadı:', error);
            }
            if (i < attempts - 1) await new Promise(r => setTimeout(r, delayMs));
        }
        await this.alertService.warning(this.lang.t('pricing.paymentPendingTitle'), this.lang.t('pricing.paymentPending'));
    }

    async selectPlan(planId: 'free' | 'pro' | 'enterprise') {
        if (this.currentPlan === planId) return;

        const currentUser = this.authService.currentUser;
        if (!currentUser) {
            this.alertService.warning(this.lang.t('pricing.loginRequiredTitle'), this.lang.t('pricing.loginRequired'));
            return;
        }

        if (planId === 'free') {
            const confirmed = await this.alertService.confirm(
                this.lang.t('pricing.toFreeTitle'),
                this.lang.t('pricing.toFreeText'),
                this.lang.t('pricing.toFreeConfirm'),
                this.lang.t('alert.cancel')
            );
            if (!confirmed) return;
            await this.applyPlanChange(planId);
        } else {
            // Pro veya Kurumsal Plan için ödeme ve yükseltme modalını aç
            this.targetPlanId = planId;
            this.paytrUrl = null;
            this.showUpgradeModal = true;
        }
    }

    // Sadece ücretsiz plana dönüş istemciden yapılır; ücretli planlar ödeme doğrulandıktan sonra sunucuda açılır.
    async applyPlanChange(planId: 'free') {
        const currentUser = this.authService.currentUser;
        if (!currentUser) return;

        this.isUpdating = true;
        this.alertService.loading(this.lang.t('pricing.updating'));
        try {
            await this.userService.updateUserProfile(currentUser.uid, {
                plan: 'free',
                monthlyInvoiceLimit: FREE_INVOICE_LIMIT,
                customerLimit: FREE_CUSTOMER_LIMIT
            });
            this.currentPlan = planId;
            this.showUpgradeModal = false;
            await this.alertService.success(this.lang.t('pricing.successTitle'), this.lang.t('pricing.successText', { plan: planId.toUpperCase() }));
        } catch (error) {
            console.error('Failed to change plan:', error);
            this.alertService.error(this.lang.t('common.error'), this.lang.t('pricing.updateError'));
        } finally {
            this.isUpdating = false;
        }
    }

    get buyerValid(): boolean {
        const digits = this.buyer.phone.replace(/\D/g, '');
        return this.buyer.name.trim().length >= 3
            && digits.length >= 10 && digits.length <= 15
            && this.buyer.address.trim().length >= 10;
    }

    closeUpgradeModal() {
        this.showUpgradeModal = false;
        this.paytrUrl = null;
    }

    /** MainAPI'den PayTR iFrame token'ı alır ve kart formunu pencerede açar. */
    async startCardPayment(): Promise<void> {
        const currentUser = this.authService.currentUser;
        if (!currentUser || !this.targetPlanId || this.targetPlanId === 'free') return;
        if (!this.buyerValid) {
            this.alertService.warning(this.lang.t('pricing.buyerTitle'), this.lang.t('pricing.buyerInvalid'));
            return;
        }

        this.isUpdating = true;
        this.alertService.loading(this.lang.t('pricing.preparingPayment'));
        try {
            const buyer: PaymentBuyer = {
                name: this.buyer.name.trim(),
                phone: this.buyer.phone.trim(),
                address: this.buyer.address.trim(),
            };
            const checkout = await this.paymentService.createCheckout(this.targetPlanId, this.billingCycle, buyer);
            this.analytics.event('begin_checkout', { plan: this.targetPlanId, provider: 'paytr' });
            this.paytrUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.paymentService.iframeUrl(checkout.iframeToken));
            this.alertService.close();
        } catch (error) {
            console.error('PayTR ödeme başlatma hatası:', error);
            this.alertService.error(this.lang.t('pricing.paymentStartFailedTitle'), this.lang.t('pricing.paymentStartFailed'));
        } finally {
            this.isUpdating = false;
        }
    }

    contactViaWhatsApp() {
        if (!this.targetPlan) return;
        const msg = encodeURIComponent(this.lang.t('pricing.waMessage', { plan: this.targetPlan.name, price: this.targetPlan.price }));
        window.open(`https://wa.me/${BUSINESS.salesWhatsApp}?text=${msg}`, '_blank');
    }

    contactViaEmail() {
        if (!this.targetPlan) return;
        const subject = encodeURIComponent(this.lang.t('pricing.mailSubject', { plan: this.targetPlan.name }));
        const body = encodeURIComponent(this.lang.t('pricing.mailBody', { plan: this.targetPlan.name, email: this.authService.currentUser?.email || '' }));
        window.location.href = `mailto:${BUSINESS.supportEmail}?subject=${subject}&body=${body}`;
    }
}
