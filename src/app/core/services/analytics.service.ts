import { Injectable, PLATFORM_ID, effect, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CookieConsentService } from './cookie-consent.service';

type Gtag = (...args: unknown[]) => void;

/** GA4 web akışı "Odivon FaturaPro" (https://faturapro.odivon.com). */
const GA_MEASUREMENT_ID = 'G-R8V7HVLLWG';

/**
 * Google Analytics 4 (gtag.js), Consent Mode v2 (temel mod). Betik yalnızca canlı ortamda ve kullanıcı analitik
 * çerezlerine onay verdiyse yüklenir; yüklenmeden önce tüm onay türleri "denied" varsayılır, ardından kullanıcının
 * kararı "update" ile bildirilir. Onay geri alınırsa ölçüm durur ve _ga çerezleri silinir.
 * Sayfa görüntülemeleri rota değişiminde elle gönderilir. Veriler hem FaturaPro akışına hem de Firebase
 * projesinin eski akışına gider.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
    private document = inject(DOCUMENT);
    private consent = inject(CookieConsentService);
    private router = inject(Router);
    private readonly enabled = isPlatformBrowser(inject(PLATFORM_ID)) && environment.production;
    private readonly ids = [...new Set([GA_MEASUREMENT_ID, environment.firebase.measurementId].filter(Boolean))];
    private loaded = false;
    private lastPage = '';

    constructor() {
        if (!this.enabled) return;
        effect(() => {
            const ads = this.consent.adsAllowed();
            if (this.consent.analyticsAllowed()) this.start(ads);
            else this.stop();
        });
        this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.pageView());
    }

    /** Ölçüm açıksa olay gönderir (ör. sign_up, create_invoice); kapalıysa hiçbir şey yapmaz. */
    event(name: string, params: Record<string, string | number | boolean | undefined> = {}): void {
        if (this.active) this.gtag?.('event', name, params);
    }

    private get active(): boolean {
        return this.enabled && this.loaded && this.consent.analyticsAllowed();
    }

    private get gtag(): Gtag | undefined {
        return (this.document.defaultView as unknown as { gtag?: Gtag } | null)?.gtag;
    }

    private consentState(analytics: boolean, ads: boolean): Record<string, 'granted' | 'denied'> {
        const v = (b: boolean) => (b ? 'granted' : 'denied');
        return { analytics_storage: v(analytics), ad_storage: v(ads), ad_user_data: v(ads), ad_personalization: v(ads) };
    }

    private start(ads: boolean): void {
        const win = this.document.defaultView as any;
        if (!win) return;
        for (const id of this.ids) win[`ga-disable-${id}`] = false;
        if (!this.loaded) {
            win.dataLayer = win.dataLayer || [];
            win.gtag = function () {
                // gtag.js arguments nesnesini bekler.
                // eslint-disable-next-line prefer-rest-params
                win.dataLayer.push(arguments);
            };
            // Consent Mode v2: önce her şey reddedilmiş varsayılır, karar hemen ardından bildirilir.
            win.gtag('consent', 'default', this.consentState(false, false));
            win.gtag('consent', 'update', this.consentState(true, ads));
            win.gtag('js', new Date());
            for (const id of this.ids) win.gtag('config', id, { send_page_view: false });
            const script = this.document.createElement('script');
            script.async = true;
            script.src = `https://www.googletagmanager.com/gtag/js?id=${this.ids[0]}`;
            this.document.head.appendChild(script);
            this.loaded = true;
        } else {
            win.gtag?.('consent', 'update', this.consentState(true, ads));
        }
        this.pageView();
    }

    private stop(): void {
        const win = this.document.defaultView as any;
        if (!win) return;
        win.gtag?.('consent', 'update', this.consentState(false, false));
        for (const id of this.ids) win[`ga-disable-${id}`] = true;
        // Daha önce bırakılmış _ga çerezlerini her alan adı düzeyinde sil.
        const host = win.location.hostname as string;
        const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
        for (const name of this.document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n === '_ga' || n.startsWith('_ga_'))) {
            for (const domain of domains) {
                this.document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
            }
        }
    }

    private pageView(): void {
        // Başlık SeoService tarafından aynı NavigationEnd'de güncellenir; bir tur bekleyip güncel başlığı gönder.
        // Açılışta hem onay hem ilk gezinme tetikler; aynı adres iki kez sayılmaz.
        setTimeout(() => {
            const href = this.document.location.href;
            if (!this.active || href === this.lastPage) return;
            this.lastPage = href;
            this.event('page_view', { page_location: href, page_title: this.document.title, language: this.document.documentElement.lang });
        });
    }
}
