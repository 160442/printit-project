# PrintIt (متجر وطباعة ثلاثية الأبعاد)

React 19 + TypeScript + Vite + Tailwind 4. الواجهة عربية RTL.

## التشغيل

```bash
npm install
cp .env.example .env     # VITE_API_URL=/api/v1
npm run dev
```

| أمر | وظيفته |
| --- | --- |
| `npm run build` | فحص الأنواع ثم بناء الإنتاج |
| `npm run lint` | ESLint |
| `npm test` | اختبارات Vitest (ثبّت أولاً: `npm i -D vitest jsdom`) |

## البنية

- `src/features/<feature>`: كل ميزة بمجلدها (auth, home, contact, services, cart, orders, products, quote) وفيها components/hooks/api.
- `src/pages`: صفحات المسارات. `src/shop`: تخطيط المتجر ومكوّنات مشتركة خاصة به.
- `src/api`, `src/shared`: عميل الـ API، الأخطاء، i18n، مكونات مشتركة.

## المسارات الرئيسية

`/products?page=2&kind=...` · `/cart` · `/checkout` · `/confirmation/:id` · `/orders` · `/track/:id` ·
`/request/photos` ← `/measurements` ← `/usage` ← `/review` · `/quote/:id` · `/services` · `/contact`.
المسارات القديمة (`/my-orders`, `/services/new`, `/help`…) تحوّل تلقائياً.

## ملاحظات للتطوير

- المنتجات تُجلب صفحة بصفحة (12 لكل طلب) عبر `useParts`. استخدم `productKeys` / `orderKeys` / `quoteKeys` لمفاتيح الاستعلام.
- حدود رفع الصور في `src/features/quote/config.ts`.
- نموذج التواصل يرسل إلى `POST /contact-messages`؛ إن لم يكن موجوداً في الـ API يحفظ محلياً.
- النشر على Vercel: `vercel.json` يعيد توجيه المسارات إلى `index.html`.
## تكامل الدفع الحالي

- ينشئ المتجر الطلب أولاً بحالة `PENDING_PAYMENT` ولا يرسل محاولة دفع تلقائية ناجحة.
- يبدأ الدفع التجريبي بالبطاقة فقط عندما يضغط العميل «ادفع الآن» من صفحة التتبع.
- التحويل البنكي والدفع عند الاستلام غير مفعّلين في وضع API الحقيقي حالياً؛ عقد الـ API الحالي لا يستقبل طريقة الدفع ولا يعيدها ضمن الطلب. يلزم دعمها في الخادم قبل تفعيلها في المتجر.
- صفحات إتمام الطلب والتأكيد والطلبات والتتبع محمية بجلسة الخادم في وضع API الحقيقي.
