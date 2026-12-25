import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PAYMENTS } from '../constants/business.constant';
import { AuthService } from './auth.service';

export type PaidPlanId = 'pro' | 'enterprise';
export type BillingCycle = 'monthly' | 'yearly';

/** PayTR'nin zorunlu istediği alıcı bilgileri (user_name, user_phone, user_address). */
export interface PaymentBuyer {
    name: string;
    phone: string;
    address: string;
}

export interface PaytrCheckout {
    sessionId: string;
    /** PayTR iFrame token'ı: https://www.paytr.com/odeme/guvenli/{iframeToken} */
    iframeToken: string;
    amount?: number;
    currency?: string;
}

/** test_paid: PayTR TEST modunda başarılı ödeme; plan açılmaz. */
export type PaymentStatus = 'pending' | 'paid' | 'test_paid' | 'failed' | 'expired';

export interface PaymentSessionStatus {
    sessionId: string;
    status: PaymentStatus;
    planId?: PaidPlanId;
    planExpiresAt?: string;
}

export interface PlanPrice {
    monthly: number;
    yearly: number | null;
}

interface MainApiEnvelope<T> {
    success: boolean;
    data: T;
    error?: { code: string; message: string };
}

const PAYTR_IFRAME_BASE = 'https://www.paytr.com/odeme/guvenli/';

/**
 * Kartla ödeme Odivon MainAPI üzerinden PayTR ile alınır:
 * 1. İstemci, Firebase ID token'ıyla MainAPI'den PayTR iFrame token'ı ister (tutarı sunucu belirler).
 * 2. PayTR ödemeyi MainAPI'nin /payments/callback/paytr ucuna imzalı bildirir.
 * 3. MainAPI ödemeyi doğrulayınca Firestore users/{uid} plan alanlarını Admin SDK ile yazar.
 * İstemci hiçbir zaman ücretli plan yazmaz (firestore.rules bunu engeller).
 */
@Injectable({ providedIn: 'root' })
export class PaymentService {
    private http = inject(HttpClient);
    private authService = inject(AuthService);
    private readonly base = `${environment.mainApiBaseUrl}/faturapro/payments`;

    private async authHeaders(): Promise<HttpHeaders> {
        const user = this.authService.currentUser;
        if (!user) throw new Error('AUTH_REQUIRED');
        const idToken = await user.getIdToken();
        return new HttpHeaders({ Authorization: `Bearer ${idToken}` });
    }

    private unwrap<T>(res: MainApiEnvelope<T> | T): T {
        if (res && typeof res === 'object' && 'success' in (res as object) && 'data' in (res as object)) {
            const env = res as MainApiEnvelope<T>;
            if (!env.success) throw new Error(env.error?.code || 'MAINAPI_ERROR');
            return env.data;
        }
        return res as T;
    }

    /** MainAPI'deki güncel fiyatlar (giriş gerektirmez). Ürün tanımlı değilse null döner. */
    async getPrices(): Promise<Partial<Record<PaidPlanId, PlanPrice>> | null> {
        try {
            const res = await firstValueFrom(
                this.http.get<MainApiEnvelope<{ plans: ({ id: string } & PlanPrice)[] }>>(
                    `${environment.mainApiBaseUrl}/public/saas-pricing`,
                    { params: { product: PAYMENTS.product } },
                ),
            );
            const data = this.unwrap(res);
            const prices: Partial<Record<PaidPlanId, PlanPrice>> = {};
            for (const p of data?.plans ?? []) {
                if ((p.id === 'pro' || p.id === 'enterprise') && typeof p.monthly === 'number') {
                    prices[p.id] = { monthly: p.monthly, yearly: p.yearly ?? null };
                }
            }
            return Object.keys(prices).length ? prices : null;
        } catch {
            return null;
        }
    }

    async createCheckout(planId: PaidPlanId, billingCycle: BillingCycle, buyer: PaymentBuyer): Promise<PaytrCheckout> {
        const headers = await this.authHeaders();
        const res = await firstValueFrom(
            this.http.post<MainApiEnvelope<PaytrCheckout>>(`${this.base}/checkout`, { planId, billingCycle, buyer }, { headers }),
        );
        const data = this.unwrap(res);
        if (!data?.iframeToken || !data?.sessionId) throw new Error('INVALID_CHECKOUT');
        return data;
    }

    async getSession(sessionId: string): Promise<PaymentSessionStatus> {
        const headers = await this.authHeaders();
        const res = await firstValueFrom(
            this.http.get<MainApiEnvelope<PaymentSessionStatus>>(`${this.base}/sessions/${encodeURIComponent(sessionId)}`, { headers }),
        );
        return this.unwrap(res);
    }

    iframeUrl(iframeToken: string): string {
        return PAYTR_IFRAME_BASE + encodeURIComponent(iframeToken);
    }
}
