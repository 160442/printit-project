# ربط الفرونت مع الباك — الحالة والتشغيل

المرجع: `FRONTEND_FULL_FLOW_AR.md` (Swagger الحي على Render له الأولوية عند أي اختلاف).

## التشغيل

```bash
npm install
cp .env.example .env     # VITE_USE_MOCK_API=false (الافتراضي أصلاً)
npm run dev              # http://localhost:3002
```

- الوضع الافتراضي الآن **حقيقي**. الـ mock لا يعمل إلا مع `VITE_USE_MOCK_API=true`.
- السيرفر الافتراضي للبروكسي: `https://print-it-g3bv.onrender.com`. لباك محلي: `VITE_PROXY_TARGET=http://localhost:3003`.
- المنفذ 3002 ثابت لأنه يطابق `FRONTEND_URL` في CORS. استخدموا `localhost` وليس `127.0.0.1`.
- أول طلب على Render قد يتأخر (السيرفر ينام)؛ المهلة 30 ثانية، ورفع الصور 60 ثانية.
- الدفع التجريبي يحتاج `MOCK_PAYMENTS_ENABLED=true` و`NODE_ENV=development` على السيرفر.

## ما هو مربوط

| الشاشة | الـ API |
|---|---|
| تسجيل / OTP / دخول / خروج / استعادة الجلسة | `/auth/*` + `GET /auth/csrf-token` (كوكي `sid` + `X-CSRF-Token`) |
| المكتبة وتفاصيل المنتج | `GET /products`, `GET /products/{id}`, `GET /categories`, `GET /media/{key}` |
| الإضافة للسلة (محلية) | تحمل `variantId` الحقيقي وسعره من الـ variant |
| الدفع (الكتالوج) | `POST /orders` + `Idempotency-Key` ثم `POST /orders/{id}/payment-attempts` `{testScenario}` |
| طلباتي / التتبع | `GET /orders`, `GET /orders/{id}` |
| دفع الآن / إلغاء قبل الدفع | `POST .../payment-attempts`, `PATCH /orders/{id} {status:'CANCELLED'}` |
| طلب تصنيع مخصص (خدمات + مسار المكتبة) | `POST/GET/PATCH /custom-requests` (multipart) |
| عرض السعر / قبوله / رفضه / الدفع بعده | `/quotes/{id}`, `/quotes/{id}/shipping-preview`, `PATCH /quotes/{id}`, ثم الدفع |
| القطع المميزة في الرئيسية | من `GET /products` (أول 6 بصورة ومخزون) |

## ما لا يمكن ربطه (لا يوجد endpoint في الملف)

- استعادة كلمة المرور: تُظهر رسالة "غير متاحة حالياً" بدل نجاح وهمي.
- نموذج التواصل (`/contact`، وصفحة `/help` القديمة تحوّل إليه): يرسل `POST /contact-messages`، وهذا المسار غير موجود في الملف المرجعي؛ عند 404/405 تُحفظ الرسالة في المتصفح فقط. اطلب endpoint من الباك أو عدّل `CONTACT_ENDPOINT` في `src/features/contact/api/contact.api.ts`.
- نصوص الرئيسية (الخدمات، الحلول، الخطوات): محتوى ثابت، لا يوجد endpoint لها.
- المفضلة والتقييمات: غير منفَّذة في الباك، ولا واجهة لها.
- تاريخ حالات الطلب: لا endpoint؛ الخط الزمني يُشتق من الحالة الحالية فقط.
- اللوحة الإدارية (ADMIN): لا توجد واجهة لها في هذا المشروع.

## افتراضات يجب مطابقتها مع Swagger (مرة واحدة)

الملف المرجعي لا يذكر أسماء حقول المنتج، لذلك `src/features/products/api/products.live.ts`
يقرأها بتسامح. راجعوا `ApiProduct` / `ApiVariant` هناك مقابل `/api/docs`:

- حقل سعر الـ variant: يقرأ `price` ثم `unitPrice`.
- المخزون `stockQuantity`، والنشاط `isActive`، والنوع `fulfillmentMode` (يُقبل `IN_STOCK` فقط).
- الصور: `images[].url` أو `images[].key` (يبنى `/api/v1/media/{key}`).
- التصنيف: `category.name` أو البحث بـ `categoryId` في `GET /categories`. أزرار التصفية (البيت/ورشات/هدايا/قطع بديلة) تطابق اسم التصنيف بالكلمات المفتاحية؛ إن لم يطابق أي تصنيف تُعرض كل المنتجات.
- الرد على القوائم: `{ data: [...], pagination }`.
- `estimatedProductionDays` و`leadTime` لا تُعرض للكتالوج.

ملاحظة: رسم التوصيل في السلة (`CATALOG_SHIPPING_FEE = 15`) تقدير للعرض فقط؛ المبلغ الفعلي
هو ما يرجعه السيرفر في الطلب (`SHIPPING_FEE_SYP`). حدّثوا الثابت ليطابق إعداد السيرفر.

## قائمة اختبار سريعة

1. تسجيل → OTP → دخول → `/auth/me` يرجع الدور.
2. المكتبة تعرض منتجات حقيقية بصورها وأسعارها.
3. تفاصيل منتج → اختيار لون → إضافة للسلة → الدفع → صفحة التأكيد بحالة `CONFIRMED`.
4. بدون `MOCK_PAYMENTS_ENABLED`: يُنشأ الطلب ويفتح صفحة التتبع بزر "ادفع الآن" و"إلغاء الطلب".
5. طلب مخصص بصور → يظهر في "طلباتي" كطلب قيد المراجعة → بعد عرض الأدمن: قبول مع العنوان → دفع → تتبع.
6. سلة قديمة من وضع الـ mock: تُزال تلقائياً مع رسالة عند أول محاولة دفع.

## تحديث 2026-12-04

- أسماء حقول المنتج صارت حسب swagger (`title`)، فقسم "افتراضات يجب مطابقتها" أعلاه لم يعد لازماً.
- `/media` صار يمر عبر بروكسي Vite. في النشر يلزم توجيه `/api` و`/media` للباك.
- رسم التوصيل لا يُقدَّر في الفرونت (الملاحظة أعلاه عن `CATALOG_SHIPPING_FEE = 15` ملغاة).
- `GET /auth/me` لا يُطلب للزائر الذي لم يسجل دخولاً من هذا المتصفح.
- الطلب المخصص يرسل `preferredMaterial` (قاسية=PLA، مرنة=TPU، حرارة=PETG) و`preferredColor` (البنفسجي=OTHER).
- المفضلة منفَّذة في swagger الحالي (`/favorites`) ولا واجهة لها بعد.
