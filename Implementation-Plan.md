# Implementation Plan — Developer 2: Feature Services & Orders

## 1. Tech Stack & Libraries

الالتزام بالمكتبات والتقنيات المستخدمة حاليًا في المشروع:

| التقنية / المكتبة | الاستخدام |
|---|---|
| React + TypeScript | بناء الواجهات والمكونات |
| Tailwind CSS v4 | تنسيق الواجهات |
| React Hook Form | إدارة النماذج |
| Zod | التحقق من البيانات |
| `@hookform/resolvers` | ربط Zod مع React Hook Form |
| TanStack Query | إدارة بيانات الخادم والطلبات |
| Axios | التواصل مع API |
| React Router | التنقل بين الصفحات |
| `cn()` | دمج أصناف CSS |
| CVA | إدارة أنماط المكونات |

**قواعد الاستخدام:**
- إعادة استخدام Shared UI Components الموجودة في المشروع.
- الالتزام بنظام التصميم والـ tokens الحالي.
- عدم تثبيت مكتبات إضافية قبل التأكد من عدم توفر الوظيفة المطلوبة ضمن المكتبات الحالية.
- عدم تعديل إعدادات المشروع أو ملفات Auth دون ضرورة وتنسيق.

## 2. Implementation Phases

### المرحلة 1 — Services Page
**صفحة الخدمات ونقطة الدخول**
- بناء صفحة الخدمات.
- بطاقتا المسارين: قطعة من صورة وقطعة مكسورة.
- استخدام مكونات الموقع المشتركة.
- ربط كل بطاقة بمسارها ونوع الطلب المناسب.

**المخرج:** `ServicesPage` و`ServiceOptionCard`.

### المرحلة 2 — Order Form: الصور والمعلومات
**Figma Screen 02**
- معلومات القطعة والشركة والموديل.
- رفع الصورة الأمامية وصورة مكان التركيب.
- رفع صور إضافية.
- معاينة الصور وحذفها واستبدالها.
- إنشاء مكوّن Upload قابل لإعادة الاستخدام.

**المخرج:** `RequestPhotosStep` و`RequestPhotoUploader`.

### المرحلة 3 — Measurements
**Figma Screen 03**
- حقول القياسات.
- التحويل بين mm وcm.
- المسافة بين نقاط التثبيت.
- خيار طلب المساعدة في القياس.
- رسائل الإرشاد للمستخدم.

**المخرج:** `RequestMeasurementsStep`.

### المرحلة 4 — Usage & Material
**Figma Screen 04**
- وصف استخدام القطعة.
- ظروف الاستخدام.
- الكمية واللون.
- اختيار الخامة.
- توضيح الخامة المقترحة.

**المخرج:** `RequestSpecificationsStep`.

### المرحلة 5 — Review & Submit
**Figma Screen 05**
- ملخص معلومات الطلب.
- عرض الصور والقياسات والخامة.
- تعديل البيانات السابقة.
- الموافقة على الشروط.
- إرسال الطلب وربطه بالـ Hook الموجود.

**المخرج:** `RequestReviewStep` و`RequestReviewSummary`.

### المرحلة 6 — Request Confirmation
**Figma Screen 06**
- تأكيد نجاح إرسال الطلب.
- رقم الطلب وحالته.
- الخطوات التالية.
- الانتقال إلى تفاصيل الطلب أو طلباتي.

**المخرج:** `RequestConfirmationPage`.

### المرحلة 7 — Order Finalization
**Figma Screen 14**
- تأكيد نجاح الدفع.
- تفاصيل الطلب والمبلغ المدفوع.
- طريقة الدفع وعنوان التوصيل.
- مدة التصنيع والتوصيل.
- الانتقال إلى التتبع.

**المخرج:** `OrderConfirmationPage`.

هذه الشاشة مرتبطة بدورة Quote وOrder، وليست بتأكيد إرسال Custom Request.

### المرحلة 8 — My Orders
**Figma Screen 15**
- لوحة ملخص حالات الطلبات.
- الطلبات الحالية والسابقة.
- بطاقات الطلبات.
- مراجعة عرض السعر.
- الانتقال إلى تفاصيل الطلب وتتبع الطلب.

**المخرج:** `MyOrdersPage` و`OrderCard`.

### المرحلة 9 — Order Tracking
**Figma Screen 16**
- بيانات الطلب.
- المبلغ وعنوان التوصيل.
- مراحل التصنيع.
- فحص الجودة.
- الشحن والتوصيل.
- حالة التسليم والتواصل بشأن الطلب.

**المخرج:** `OrderTrackingPage`.




You are a senior React + TypeScript engineer. inspect print it project  and read print it src/IMPLEMENTATION-PLAN.md. Implement phase <3> only.

Rules: don't modify print it backend file ; use print_it-masterz file for api ; 

use my UI library tailwind css and shadcn and src/DESIGN_SYSTEM.md for styles When done, run lint + build, fix errors,

finally send to me pathes file modified 

then list each acceptance criterion of phase <3> and whether it passes.






https://www.figma.com/design/88oQg4VgaBFggBOfgqQ3GH/print-it?node-id=0-1&t=49KC3dzaQxrwKkRp-1

واجهات المرحلة 1

### المرحلة 1 — Services Page
**صفحة الخدمات ونقطة الدخول**
- بناء صفحة الخدمات.
- بطاقتا المسارين: قطعة من صورة وقطعة مكسورة.
- استخدام مكونات الموقع المشتركة.
- ربط كل بطاقة بمسارها ونوع الطلب المناسب.

**المخرج:** `ServicesPage` و`ServiceOptionCard`.


افحص واجهات المرحلة 1 في ملف فيغما بدقة 
عدا واجهة صفحة الخدمات 
ارسل لي وصف دقيق جدا جدا للواجهة 
الوصف باللغة الانكليزية وبطريقة قابلة للنسخ 
