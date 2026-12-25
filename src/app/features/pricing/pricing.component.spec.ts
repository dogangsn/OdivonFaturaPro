import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { PricingComponent } from './pricing.component';
import { AuthService } from '../../core/services/auth.service';
import { UserService } from '../../core/services/user.service';
import { AlertService } from '../../core/services/alert.service';
import { LanguageService } from '../../core/services/language.service';
import { PaymentService } from '../../core/services/payment.service';

const gap = it.fails;

describe('PricingComponent — ücretli plana geçiş', () => {
  let paymentService: { createCheckout: ReturnType<typeof vi.fn>; getSession: ReturnType<typeof vi.fn>; getPrices: ReturnType<typeof vi.fn>; iframeUrl: (t: string) => string };
  let userService: { getUserProfile: ReturnType<typeof vi.fn>; updateUserProfile: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    paymentService = {
      createCheckout: vi.fn().mockRejectedValue(new Error('down')),
      getSession: vi.fn().mockResolvedValue({ sessionId: 's1', status: 'paid', planId: 'pro' }),
      getPrices: vi.fn().mockResolvedValue(null),
      iframeUrl: (t: string) => `https://www.paytr.com/odeme/guvenli/${t}`,
    };
    userService = {
      getUserProfile: vi.fn().mockResolvedValue({ uid: 'u1', plan: 'free' }),
      updateUserProfile: vi.fn().mockResolvedValue(undefined),
    };
    await TestBed.configureTestingModule({
      imports: [PricingComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { currentUser: { uid: 'u1', email: 'u1@example.com' }, user$: of(null) } },
        { provide: UserService, useValue: userService },
        { provide: PaymentService, useValue: paymentService },
        {
          provide: AlertService,
          useValue: { warning: vi.fn().mockResolvedValue(true), error: vi.fn().mockResolvedValue(true), loading: vi.fn(), close: vi.fn(), info: vi.fn().mockResolvedValue(true), success: vi.fn().mockResolvedValue(true), confirm: vi.fn().mockResolvedValue(true) },
        },
      ],
    }).compileComponents();
  });

  it('üç planı fiyatlarıyla listeler', () => {
    const fixture = TestBed.createComponent(PricingComponent);
    expect(fixture.componentInstance.plans.map(p => [p.id, p.price])).toEqual([
      ['free', '₺0'], ['pro', '₺299'], ['enterprise', '₺799'],
    ]);
  });

  it('Pro seçmek planı değiştirmez, ödeme penceresini açar', async () => {
    const fixture = TestBed.createComponent(PricingComponent);
    await fixture.componentInstance.selectPlan('pro');
    expect(fixture.componentInstance.showUpgradeModal).toBe(true);
    expect(userService.updateUserProfile).not.toHaveBeenCalled();
  });

  it('canlı sürümde ödeme penceresi ödemesiz "test modunda aktif et" seçeneği sunmamalı', () => {
    const fixture = TestBed.createComponent(PricingComponent);
    const lang = TestBed.inject(LanguageService);
    fixture.componentInstance.targetPlanId = 'pro';
    fixture.componentInstance.showUpgradeModal = true;
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).not.toContain(lang.t('pricing.testActivate'));
  });

  it('ücretsiz plan reklamlı, ücretli planlar reklamsız olarak belirtilir', () => {
    const fixture = TestBed.createComponent(PricingComponent);
    const lang = TestBed.inject(LanguageService);
    const [free, pro, ent] = fixture.componentInstance.plans;
    expect(free.features).toContain(lang.t('pricing.f.withAds'));
    expect(pro.features).toContain(lang.t('pricing.f.adFree'));
    expect(ent.features).toContain(lang.t('pricing.f.adFree'));
  });

  it('ödeme penceresinde reklam alanı yok', () => {
    const fixture = TestBed.createComponent(PricingComponent);
    fixture.componentInstance.targetPlanId = 'pro';
    fixture.componentInstance.showUpgradeModal = true;
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-ad-slot, ins.adsbygoogle')).toBeNull();
  });

  it('kart ödemesi kapalıyken PayTR düğmesi gösterilmez', () => {
    const fixture = TestBed.createComponent(PricingComponent);
    const lang = TestBed.inject(LanguageService);
    fixture.componentInstance.targetPlanId = 'pro';
    fixture.componentInstance.showUpgradeModal = true;
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain(lang.t('pricing.payWithCard'));
  });

  it('ödeme başlamadan PayTR kart formu (iFrame) açılmaz', () => {
    const fixture = TestBed.createComponent(PricingComponent);
    fixture.componentInstance.targetPlanId = 'pro';
    fixture.componentInstance.showUpgradeModal = true;
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('iframe')).toBeNull();
  });

  it('alıcı bilgileri eksikse PayTR ödemesi başlatılmaz', async () => {
    const fixture = TestBed.createComponent(PricingComponent);
    fixture.componentInstance.targetPlanId = 'pro';
    fixture.componentInstance.buyer = { name: 'Al', phone: '12', address: '' };
    await fixture.componentInstance.startCardPayment();
    expect(paymentService.createCheckout).not.toHaveBeenCalled();
    expect(TestBed.inject(AlertService).warning).toHaveBeenCalled();
  });

  it('PayTR ödemesi seçilen planla MainAPI üzerinden başlatılır, hata olursa kullanıcı uyarılır', async () => {
    const fixture = TestBed.createComponent(PricingComponent);
    fixture.componentInstance.targetPlanId = 'enterprise';
    fixture.componentInstance.buyer = { name: 'Ayşe Yılmaz', phone: '0532 123 45 67', address: 'Atatürk Cad. No:1 Kadıköy İstanbul' };
    await fixture.componentInstance.startCardPayment();
    expect(paymentService.createCheckout).toHaveBeenCalledWith('enterprise', 'monthly', {
      name: 'Ayşe Yılmaz', phone: '0532 123 45 67', address: 'Atatürk Cad. No:1 Kadıköy İstanbul',
    });
    expect(TestBed.inject(AlertService).error).toHaveBeenCalled();
    expect(fixture.componentInstance.paytrUrl).toBeNull();
    expect(userService.updateUserProfile).not.toHaveBeenCalled();
  });

  it('PayTR token gelince kart formu iFrame içinde açılır', async () => {
    paymentService.createCheckout.mockResolvedValue({ sessionId: 's1', iframeToken: 'tok123' });
    const fixture = TestBed.createComponent(PricingComponent);
    fixture.componentInstance.targetPlanId = 'pro';
    fixture.componentInstance.showUpgradeModal = true;
    fixture.componentInstance.buyer = { name: 'Ayşe Yılmaz', phone: '05321234567', address: 'Atatürk Cad. No:1 Kadıköy' };
    await fixture.componentInstance.startCardPayment();
    fixture.detectChanges();
    const iframe = (fixture.nativeElement as HTMLElement).querySelector('iframe');
    expect(iframe?.getAttribute('src')).toBe('https://www.paytr.com/odeme/guvenli/tok123');
  });

  it('ödeme dönüşünde plan istemciden yazılmaz, MainAPI oturumu sorgulanır', async () => {
    const fixture = TestBed.createComponent(PricingComponent);
    await fixture.componentInstance.verifyPayment('s1', 1, 0);
    expect(paymentService.getSession).toHaveBeenCalledWith('s1');
    expect(TestBed.inject(AlertService).success).toHaveBeenCalled();
    expect(userService.updateUserProfile).not.toHaveBeenCalled();
  });

  it('ödeme hâlâ onay bekliyorsa kullanıcıya bekleme mesajı gösterilir', async () => {
    paymentService.getSession.mockResolvedValue({ sessionId: 's1', status: 'pending' });
    const fixture = TestBed.createComponent(PricingComponent);
    await fixture.componentInstance.verifyPayment('s1', 2, 0);
    expect(paymentService.getSession).toHaveBeenCalledTimes(2);
    expect(TestBed.inject(AlertService).warning).toHaveBeenCalled();
  });
});
