# دمج `feat/services` داخل المشروع الأساسي (printit-merged)

المشروع الأساسي هو `printit-merged`؛ شاشات `printit-project-feat-services` أُضيفت إليه
بدون حذف أو تعديل أي صفحة موجودة.

## أين وضعت الملفات

| من `feat-services` | في المشروع المدموج |
|---|---|
| `src/features/{services,checkout,orders}` | نفس المسارات |
| `src/api` | `src/api` (طبقة الطلبات: طلبات، عروض أسعار، دفع) |
| `src/pages/*.tsx` | `src/pages/` |
| `src/shared/components/{feedback,icons}` | نفس المسارات |
| `shared/components/ui/button*` | `shared/components/ui/flowButton*` (بدون حركة الـ sweep وظل الـ hover حتى يبقى شكل الأزرار كما صُمّم) |
| `design/`, `design-system.md`, `Implementation-Plan.md` | `docs/services-flow/` |

لم تُنقل: `app/*` و`main.tsx` و`globals.css` و`index.html` و`package.json` و`vite.config.ts` (الأساسي هو المعتمد).
`Alert` و`Label` و`Input` و`FormField` و`fieldStyles` تستخدم نسخ المشروع الأساسي (مطابقة).

## المسارات

المسارات التي كانت تتعارض مع صفحات الأساسي نُقلت، وباقي المسارات كما هي:

| الشاشة | المسار |
|---|---|
| عرض الخدمات | `/services/showcase` (كان `/services`) |
| اختيار نوع الطلب | `/services/new` |
| قطعة من صورة / قطعة مكسورة | `/services/from-image` · `/services/broken-part` |
| الدفع لعرض سعر | `/checkout/:quoteId` 🔒 |
| طلباتي | `/my-orders` 🔒 (كان `/orders`) |
| تتبع طلب | `/my-orders/:orderId` 🔒 |

🔒 = داخل `ProtectedRoute`. تُغيَّر المسارات من ملفي `features/services/routes.ts` و`features/orders/routes.ts` فقط.

## الروح والخلفية

- الشاشات داخل `SiteLayout` (الهيدر والشريط الأصفر والفوتر) و`<ShopLayout flow />`: نفس خلفية النقش والخط (Ruaq Arabic) والوضع الداكن.
- `.svc-scope` في `shop.css` يمنع قواعد الزوايا العامة للمتجر من تغيير زوايا هذه الشاشات.
- ألوان الواجهات تتبع الـ tokens: `bg-white → bg-card`، `text-brand → text-foreground`، `border-brand → border-highlight`.
  في الوضع الفاتح القيم نفسها تمامًا؛ الفرق في الوضع الداكن فقط.
- حُذف `body::after` (طبقة النقش 5%) وخلفية `#f2f4fa` الخاصة بالمشروع الثاني؛ صفحة التأكيد تأخذ خلفية الموقع.

## الـ API

`src/api/client.ts` يعيد تصدير `apiClient` الخاص بالمصادقة (كوكي الجلسة + CSRF، `VITE_API_URL=/api/v1`).
حُذف `use-session` لأن `features/auth` يملك الجلسة.

> **تحديث (2026-12):** نسخة `feat/services` من معالج الطلب (`/services/new`) و`/my-orders` و`/checkout/:quoteId`
> حُذفت واعتُمد معالج `/request/*` وصفحات `/orders` و`/track/:id`. المسارات القديمة تحوّل تلقائياً (انظر `src/app/router.tsx`).
> الجدول أعلاه تاريخي فقط.
