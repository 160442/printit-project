/** Arabic copy of the Services feature (strings follow the Figma screens). */
export const servicesAr = {
  nav: {
    services: 'الخدمات',
  },
  servicesPage: {
    title: 'ماذا تريد أن نصنع لك؟',
    subtitle: 'اختر المسار الأنسب لحالتك، وسنرشدك خطوة بخطوة حتى يصلك عرض السعر.',
    optionsAria: 'مسارات الخدمة',
  },
  options: {
    FROM_IMAGE: {
      title: 'اطلب قطعة من صورة',
      description:
        'لديك صورة للقطعة التي تريدها؟ ارفعها وأخبرنا بالمقاسات، ونعدّ لك عرض سعر للطباعة.',
      cta: 'ابدأ بالصورة',
    },
    BROKEN_PART: {
      title: 'أصلح قطعة مكسورة',
      description:
        'انكسرت قطعة في جهازك؟ صوّرها مع مكان تركيبها وأخبرنا باسم الجهاز، ونصنع لك بديلًا مناسبًا.',
      cta: 'ابدأ الإصلاح',
    },
  },
  wizard: {
    stepsAria: 'مراحل طلب القطعة',
    stepProgress: (current: number, total: number) => `الخطوة ${current} من ${total}`,
    steps: {
      photos: 'صور القطعة',
      measurements: 'القياسات',
      specifications: 'الاستخدام والخامة',
      review: 'مراجعة وإرسال',
    },
    headings: {
      photos: 'خلّينا نبدأ بصورة',
      measurements: 'القياسات',
      specifications: 'الاستخدام والخامة',
      review: 'مراجعة وإرسال',
    },
    placeholder: {
      title: 'هذه المرحلة قيد التجهيز',
      body: 'بياناتك وصورك محفوظة، ويمكنك الرجوع إلى مرحلة الصور في أي وقت.',
      back: 'السابق: الاستخدام والخامة',
    },
  },
  photos: {
    partInfoTitle: 'معلومات القطعة',
    partName: {
      label: 'ما القطعة التي تحتاجها؟',
      placeholder: 'مقبض باب غسالة',
    },
    manufacturerModel: {
      label: 'الشركة والموديل · اختياري',
      placeholder: 'Beko · WMB 61031',
    },
    front: {
      title: 'الصورة الأمامية',
      hint: 'أظهر شكل القطعة وتفاصيلها وأي كسر أو جزء ناقص.',
    },
    installation: {
      title: 'مكان التركيب',
      hint: 'أظهر المكان الذي ستُركَّب فيه القطعة والأجزاء المحيطة ونقاط التثبيت.',
    },
    guidelines: {
      title: 'صورة أوضح، بديل أدق.',
      body: 'ضع القطعة على سطح فاتح. وأظهر الكسر ونقاط التثبيت. الصورة وحدها لا تكفي لاستخراج قياسات دقيقة.',
    },
    additional: {
      title: 'اسحب صور القطعة إلى هنا',
      hint: 'أو ارفعها من جهازك · JPG أو PNG · حتى 10 ميغابايت للصورة',
      choose: 'اختيار الصور',
      limitReached: 'وصلت إلى الحد الأقصى للصور الإضافية.',
      counter: (count: number, max: number) => `${count} / ${max} صور إضافية`,
    },
    next: 'التالي: القياسات',
  },
  uploader: {
    required: 'مطلوبة',
    optional: 'اختيارية',
    choose: 'اختر صورة',
    dropHere: 'أو اسحبها وأفلتها هنا · JPG أو PNG · حتى 10 ميغابايت',
    ready: 'الصورة جاهزة',
    remove: 'إزالة',
    replace: 'استبدال',
    removeNamed: (name: string) => `إزالة الصورة ${name}`,
    replaceNamed: (name: string) => `استبدال الصورة ${name}`,
    errors: {
      invalidType: (name: string) => `«${name}» غير مدعوم، المسموح JPG أو PNG فقط.`,
      tooLarge: (name: string, maxMb: number) => `«${name}» أكبر من ${maxMb} ميغابايت.`,
      duplicate: (name: string) => `«${name}» مضافة مسبقًا.`,
      tooMany: (max: number) => `يمكنك إضافة ${max} صور إضافية كحد أقصى.`,
    },
  },
  validation: {
    partNameMin: 'اكتب اسم القطعة (3 أحرف على الأقل).',
    partNameMax: 'اسم القطعة طويل جدًا (180 حرفًا كحد أقصى).',
    manufacturerModelMax: 'الشركة والموديل طويلان جدًا (120 حرفًا كحد أقصى).',
    frontRequired: 'أضف الصورة الأمامية للقطعة.',
    installationRequired: 'أضف صورة مكان التركيب.',
    invalidImage: 'الصورة غير صالحة. المسموح JPG أو PNG حتى 10 ميغابايت.',
    additionalMax: 'عدد الصور الإضافية يتجاوز الحد المسموح.',
  },
}

export type ServicesDictionary = typeof servicesAr
