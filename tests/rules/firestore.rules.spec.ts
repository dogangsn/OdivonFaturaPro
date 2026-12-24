import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { collection, doc, getDoc, setDoc, updateDoc, deleteDoc, runTransaction, serverTimestamp, setLogLevel } from 'firebase/firestore';

// Gelir akışının dayandığı Firestore kuralları.
// `gap(...)` ile işaretli testler bugün bilinen bir açığı belgeler: kural düzeltildiğinde
// test "beklenmedik şekilde geçti" diye kırmızıya döner, o zaman `gap` yerine `it` yazın.
const gap = it.fails;

let env: RulesTestEnvironment;

const ALICE = 'alice';
const BOB = 'bob';

function freeProfile(uid: string) {
  return {
    uid,
    email: `${uid}@example.com`,
    displayName: uid,
    plan: 'free',
    monthlyInvoiceLimit: 5,
    customerLimit: 5,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function invoice(userId: string, extra: Record<string, unknown> = {}) {
  return {
    userId,
    invoiceNo: 'INV-2026-0001',
    customerName: 'Müşteri A.Ş.',
    items: [{ description: 'Hizmet', quantity: 1, unitPrice: 100, taxRate: 20 }],
    subtotal: 100,
    taxTotal: 20,
    total: 120,
    status: 'draft',
    ...extra,
  };
}

beforeAll(async () => {
  setLogLevel('silent');
  env = await initializeTestEnvironment({
    projectId: 'demo-odivon-rules',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

afterAll(async () => {
  await env?.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async ctx => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users', ALICE), freeProfile(ALICE));
    await setDoc(doc(db, 'users', BOB), freeProfile(BOB));
    await setDoc(doc(db, 'invoices', 'bob-inv'), invoice(BOB));
  });
});

const asAlice = () => env.authenticatedContext(ALICE).firestore();
const anon = () => env.unauthenticatedContext().firestore();

describe('users/{uid} — profil ve plan', () => {
  it('kullanıcı kendi profilini okuyabilir', async () => {
    await assertSucceeds(getDoc(doc(asAlice(), 'users', ALICE)));
  });

  it('kullanıcı başkasının profilini okuyamaz', async () => {
    await assertFails(getDoc(doc(asAlice(), 'users', BOB)));
  });

  it('girişsiz kullanıcı profil okuyamaz', async () => {
    await assertFails(getDoc(doc(anon(), 'users', ALICE)));
  });

  it('kullanıcı firma bilgilerini güncelleyebilir', async () => {
    await assertSucceeds(
      updateDoc(doc(asAlice(), 'users', ALICE), { companyName: 'Alice Ltd', updatedAt: serverTimestamp() }),
    );
  });

  it('yeni kullanıcı ücretsiz planla kayıt olabilir', async () => {
    const db = env.authenticatedContext('carol').firestore();
    await assertSucceeds(setDoc(doc(db, 'users', 'carol'), freeProfile('carol')));
  });

  it('kullanıcı ödeme yapmadan kendi planını pro yapamamalı', async () => {
    await assertFails(updateDoc(doc(asAlice(), 'users', ALICE), { plan: 'pro' }));
  });

  it('kullanıcı kendi fatura limitini yükseltememeli', async () => {
    await assertFails(updateDoc(doc(asAlice(), 'users', ALICE), { monthlyInvoiceLimit: 999999 }));
  });

  it('kullanıcı kendi müşteri limitini yükseltememeli', async () => {
    await assertFails(updateDoc(doc(asAlice(), 'users', ALICE), { customerLimit: 999999 }));
  });

  it('yeni kullanıcı doğrudan pro planla kayıt olamamalı', async () => {
    const db = env.authenticatedContext('dave').firestore();
    await assertFails(setDoc(doc(db, 'users', 'dave'), { ...freeProfile('dave'), plan: 'enterprise' }));
  });

  it('kullanıcı profilini silip ücretsiz kotayı sıfırlayamamalı', async () => {
    await assertFails(deleteDoc(doc(asAlice(), 'users', ALICE)));
  });
  it('kullanıcı ücretli plandan ücretsiz plana dönebilir', async () => {
    await env.withSecurityRulesDisabled(async ctx => {
      await updateDoc(doc(ctx.firestore(), 'users', ALICE), { plan: 'pro', monthlyInvoiceLimit: 999999, customerLimit: 999999 });
    });
    await assertSucceeds(
      updateDoc(doc(asAlice(), 'users', ALICE), { plan: 'free', monthlyInvoiceLimit: 5, customerLimit: 5 }),
    );
  });

  it('planı olmayan eski profil ücretsiz plana taşınabilir', async () => {
    await env.withSecurityRulesDisabled(async ctx => {
      await setDoc(doc(ctx.firestore(), 'users', 'legacy'), { uid: 'legacy', email: 'legacy@example.com' });
    });
    const db = env.authenticatedContext('legacy').firestore();
    await assertSucceeds(updateDoc(doc(db, 'users', 'legacy'), { plan: 'free', monthlyInvoiceLimit: 5, customerLimit: 5 }));
  });

  it('Pro kullanıcı firma bilgilerini güncelleyebilir', async () => {
    await env.withSecurityRulesDisabled(async ctx => {
      await updateDoc(doc(ctx.firestore(), 'users', ALICE), { plan: 'pro', monthlyInvoiceLimit: 999999, customerLimit: 999999 });
    });
    await assertSucceeds(updateDoc(doc(asAlice(), 'users', ALICE), { companyName: 'Alice Pro Ltd' }));
  });

  it('Pro kullanıcı abonelik bitiş tarihini kendisi uzatamamalı', async () => {
    await env.withSecurityRulesDisabled(async ctx => {
      await updateDoc(doc(ctx.firestore(), 'users', ALICE), {
        plan: 'pro', monthlyInvoiceLimit: 999999, customerLimit: 999999, planExpiresAt: new Date('2027-01-01'),
      });
    });
    await assertFails(updateDoc(doc(asAlice(), 'users', ALICE), { planExpiresAt: new Date('2099-01-01') }));
    await assertFails(updateDoc(doc(asAlice(), 'users', ALICE), { lastPaymentSessionId: 'fake' }));
  });
});

describe('counters/{uid} — sıralı fatura numarası', () => {
  const counter = (db = asAlice()) => doc(db, 'counters', ALICE);

  it('sayaç 1 ile başlar', async () => {
    await assertSucceeds(setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 1 }));
  });

  it('sayaç 1 dışında bir değerle başlatılamaz', async () => {
    await assertFails(setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 7 }));
  });

  it('sayaç birer birer ilerler', async () => {
    await setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 1 });
    await assertSucceeds(setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 2 }));
  });

  it('sayaç geri alınamaz (aynı numara tekrar kullanılamaz)', async () => {
    await setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 1 });
    await setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 2 });
    await assertFails(setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 1 }));
  });

  it('sayaç numara atlayamaz', async () => {
    await setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 1 });
    await assertFails(setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 3 }));
  });

  it('yeni yılda sayaç 1 den başlar', async () => {
    await setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 1 });
    await setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 2 });
    await assertSucceeds(setDoc(counter(), { invoiceYear: 2027, invoiceSeq: 1 }));
  });

  it('başka kullanıcının sayacına dokunulamaz', async () => {
    const bob = env.authenticatedContext(BOB).firestore();
    await assertFails(setDoc(doc(bob, 'counters', ALICE), { invoiceYear: 2026, invoiceSeq: 1 }));
    await assertFails(getDoc(doc(bob, 'counters', ALICE)));
  });

  it('uygulamanın yaptığı gibi fatura ve sayaç aynı işlemde yazılabilir', async () => {
    const db = asAlice();
    for (const expected of [1, 2]) {
      await assertSucceeds(runTransaction(db, async tx => {
        const snap = await tx.get(counter(db));
        const seq = snap.exists() ? snap.data()['invoiceSeq'] + 1 : 1;
        tx.set(counter(db), { invoiceYear: 2026, invoiceSeq: seq });
        tx.set(doc(collection(db, 'invoices')), invoice(ALICE, { invoiceNo: `INV-2026-${String(seq).padStart(6, '0')}` }));
      }));
      const snap = await getDoc(counter(db));
      expect(snap.data()?.['invoiceSeq']).toBe(expected);
    }
  });

  it('sayaç silinemez', async () => {
    await setDoc(counter(), { invoiceYear: 2026, invoiceSeq: 1 });
    await assertFails(deleteDoc(counter()));
  });
});

describe('invoices — fatura verisi', () => {
  it('kullanıcı kendi adına fatura oluşturabilir', async () => {
    await assertSucceeds(setDoc(doc(asAlice(), 'invoices', 'a1'), invoice(ALICE)));
  });

  it('kullanıcı başkası adına fatura oluşturamaz', async () => {
    await assertFails(setDoc(doc(asAlice(), 'invoices', 'a2'), invoice(BOB)));
  });

  it('kullanıcı başkasının faturasını okuyamaz', async () => {
    await assertFails(getDoc(doc(asAlice(), 'invoices', 'bob-inv')));
  });

  it('kullanıcı başkasının faturasını silemez', async () => {
    await assertFails(deleteDoc(doc(asAlice(), 'invoices', 'bob-inv')));
  });

  it('kullanıcı faturasının sahibini değiştiremez', async () => {
    await setDoc(doc(asAlice(), 'invoices', 'a3'), invoice(ALICE));
    await assertFails(updateDoc(doc(asAlice(), 'invoices', 'a3'), { userId: BOB }));
  });

  it('girişsiz kullanıcı fatura oluşturamaz', async () => {
    await assertFails(setDoc(doc(anon(), 'invoices', 'x'), invoice(ALICE)));
  });

  gap('ücretsiz plandaki kullanıcı limit dolunca yeni fatura oluşturamamalı', async () => {
    const db = asAlice();
    for (let i = 0; i < 5; i++) {
      await setDoc(doc(db, 'invoices', `free-${i}`), invoice(ALICE));
    }
    await assertFails(setDoc(doc(db, 'invoices', 'free-6'), invoice(ALICE)));
  });
});

describe('customers ve expenses', () => {
  it('kullanıcı kendi müşterisini ekleyebilir', async () => {
    await assertSucceeds(setDoc(doc(asAlice(), 'customers', 'c1'), { userId: ALICE, name: 'X' }));
  });

  it('kullanıcı başkası adına müşteri ekleyemez', async () => {
    await assertFails(setDoc(doc(asAlice(), 'customers', 'c2'), { userId: BOB, name: 'X' }));
  });

  gap('ücretsiz plandaki kullanıcı 5 müşteriden fazlasını ekleyememeli', async () => {
    const db = asAlice();
    for (let i = 0; i < 5; i++) {
      await setDoc(doc(db, 'customers', `c-${i}`), { userId: ALICE, name: `C${i}` });
    }
    await assertFails(setDoc(doc(db, 'customers', 'c-6'), { userId: ALICE, name: 'C6' }));
  });

  it('kullanıcı başkası adına gider ekleyemez', async () => {
    await assertFails(setDoc(doc(asAlice(), 'expenses', 'e1'), { userId: BOB, amount: 10 }));
  });

  it('tanımsız koleksiyonlar kapalı', async () => {
    await assertFails(setDoc(doc(asAlice(), 'payments', 'p1'), { userId: ALICE }));
  });
});

describe('mail/{id} — geri bildirim e-postası', () => {
  function feedbackMail(extra: Record<string, unknown> = {}) {
    return {
      to: 'info@odivon.com',
      replyTo: 'ziyaretci@example.com',
      message: { subject: 'Odivon geri bildirim (tr)', text: 'Harika uygulama' },
      source: 'feedback',
      createdAt: serverTimestamp(),
      ...extra,
    };
  }

  it('girişsiz ziyaretçi info@odivon.com adresine geri bildirim bırakabilir', async () => {
    await assertSucceeds(setDoc(doc(anon(), 'mail', 'm1'), feedbackMail()));
  });

  it('e-posta adresi olmadan da gönderilebilir', async () => {
    const { replyTo, ...withoutReply } = feedbackMail();
    await assertSucceeds(setDoc(doc(asAlice(), 'mail', 'm2'), withoutReply));
  });

  it('başka bir alıcıya e-posta gönderilemez', async () => {
    await assertFails(setDoc(doc(anon(), 'mail', 'm3'), feedbackMail({ to: 'kurban@example.com' })));
    await assertFails(setDoc(doc(anon(), 'mail', 'm4'), feedbackMail({ bcc: 'kurban@example.com' })));
  });

  it('geçersiz yanıt adresi, HTML ve çok uzun mesaj reddedilir', async () => {
    await assertFails(setDoc(doc(anon(), 'mail', 'm5'), feedbackMail({ replyTo: 'gecersiz' })));
    await assertFails(setDoc(doc(anon(), 'mail', 'm6'), feedbackMail({ message: { subject: 'x', text: 'y', html: '<a>z</a>' } })));
    await assertFails(setDoc(doc(anon(), 'mail', 'm7'), feedbackMail({ message: { subject: 'x', text: 'a'.repeat(3001) } })));
  });

  it('kimse geri bildirimleri okuyamaz veya değiştiremez', async () => {
    await env.withSecurityRulesDisabled(async ctx => {
      await setDoc(doc(ctx.firestore(), 'mail', 'm8'), feedbackMail());
    });
    await assertFails(getDoc(doc(asAlice(), 'mail', 'm8')));
    await assertFails(updateDoc(doc(anon(), 'mail', 'm8'), { to: 'kurban@example.com' }));
    await assertFails(deleteDoc(doc(anon(), 'mail', 'm8')));
  });
});
