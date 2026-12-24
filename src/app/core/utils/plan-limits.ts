import { UserProfile } from '../models/user.model';

export const FREE_INVOICE_LIMIT = 5;
export const FREE_CUSTOMER_LIMIT = 5;

type PlanProfile = Pick<UserProfile, 'plan' | 'monthlyInvoiceLimit' | 'customerLimit' | 'planExpiresAt'> | null | undefined;

/** Ücretli planın süresi dolduysa (MainAPI henüz ücretsize çevirmemiş olsa bile) plan ücretsiz sayılır. */
export function isPlanExpired(profile: PlanProfile, now = new Date()): boolean {
    const expires = toDate(profile?.planExpiresAt);
    return !!expires && expires.getTime() <= now.getTime();
}

/** Kullanıcının şu an geçerli planı. */
export function effectivePlan(profile: PlanProfile, now = new Date()): 'free' | 'pro' | 'enterprise' {
    if (!profile?.plan || profile.plan === 'free' || isPlanExpired(profile, now)) return 'free';
    return profile.plan;
}

export function isFreePlan(profile: PlanProfile, now = new Date()): boolean {
    return effectivePlan(profile, now) === 'free';
}

function toDate(val: any): Date | null {
    if (!val) return null;
    if (typeof val.toDate === 'function') return val.toDate();
    if (typeof val.seconds === 'number') return new Date(val.seconds * 1000);
    const d = new Date(val);
    return isNaN(d.getTime()) ? null : d;
}

/**
 * Bu takvim ayında oluşturulan fatura sayısı (oluşturma tarihi yoksa fatura tarihi kullanılır).
 */
export function countInvoicesThisMonth(invoices: { createdAt?: any; date?: any }[], now = new Date()): number {
    return invoices.filter(inv => {
        const d = toDate(inv.createdAt) || toDate(inv.date);
        return !!d && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
}

export function canCreateInvoice(profile: PlanProfile, invoices: { createdAt?: any; date?: any }[], now = new Date()): boolean {
    if (!isFreePlan(profile)) return true;
    return countInvoicesThisMonth(invoices, now) < (profile?.monthlyInvoiceLimit || FREE_INVOICE_LIMIT);
}

export function canAddCustomer(profile: PlanProfile, customerCount: number): boolean {
    if (!isFreePlan(profile)) return true;
    return customerCount < (profile?.customerLimit || FREE_CUSTOMER_LIMIT);
}
