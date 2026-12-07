import { useTranslation } from '@/shared/hooks/useTranslation'

/** Texts of the yellow band, the About page and the Contact page. */
const ar = {
  strip: {
    eyebrow: 'فكرة براسك؟ قطعة ناقصتك؟',
    title: 'خلّي الباقي علينا.',
    cta: 'يلا نطبعها',
  },
  about: {
    eyebrow: 'قصتنا تبدأ عندك',
    line1: 'مش نهاية الغرض.',
    line2: 'بداية فكرة.',
    question: 'ليش نتخلّى عن غرض كامل بسبب قطعة صغيرة؟ وليش تضل فكرة حلوة بس بخيالنا؟',
    story:
      'من هالسؤالين بلّشت حكاية Print it. استوديو بيجمع الإبداع ودقة التصنيع، ليحوّل الأفكار والقطع المكسورة لأشياء ملموسة. منبسّط التقنية، نهتم بالتفاصيل، ومنصمّم الحل معك، مو بدالك.',
    slogan: 'From You, To You.',
    sloganSub: 'من خيالك لإيدك.',
    imageAlt: 'مجموعة قطع مطبوعة بتقنية ثلاثية الأبعاد',
  },
  contact: {
    eyebrow: 'كل سؤال، بداية فكرة',
    title: 'احكيلنا. نحنا منسمعك.',
    desc: 'نموذج تجريبي محلي. معلومات الهاتف والبريد والحسابات الرسمية تُضاف عند إطلاق الخدمة.',
    name: 'اسمك',
    email: 'بريدك الإلكتروني',
    message: 'شو ببالك؟',
    placeholder: 'احكيلنا بتفاصيل بسيطة (10 أحرف على الأقل)',
    submit: 'إرسال الرسالة',
    success: 'وصلتنا رسالتك، شكراً لتواصلك.',
    savedLocally: 'خدمة الإرسال غير متاحة حالياً. حُفظت الرسالة على هذا الجهاز فقط ولم تُرسل إلى الخادم.',
    failed: 'ما قدرنا نحفظ الرسالة، جرّب مرة تانية.',
    nameError: 'اكتب اسمك (حرفين على الأقل)',
    emailError: 'اكتب بريد إلكتروني صحيح',
    messageError: 'اكتب 10 أحرف على الأقل',
    faqTitle: 'يمكن جوابك هون.',
    faq: [
      {
        q: 'شو هي الطباعة ثلاثية الأبعاد؟',
        a: 'طريقة تصنيع بتبني القطعة طبقة فوق طبقة، انطلاقاً من تصميم رقمي.',
      },
      {
        q: 'شو لازم أجهّز لطلب قطعة؟',
        a: 'صور واضحة للقطعة من كذا زاوية، والقياسات اللي بتعرفها، وشو استخدامها.',
      },
      {
        q: 'كيف بختار المادة؟',
        a: 'حسب استخدام القطعة: الحرارة، الضغط، ومكان وجودها. ومنساعدك تختار.',
      },
      {
        q: 'قديش بتحتاج الطباعة وقت؟',
        a: 'بيختلف حسب حجم القطعة وتفاصيلها، ومنعطيك تقدير قبل ما نبلّش.',
      },
      {
        q: 'أي قطعة مكسورة بتنعمل؟',
        a: 'مو كل القطع. منراجع الصور والقياسات أولاً ومنخبرك إذا الطباعة مناسبة إلها.',
      },
      {
        q: 'كيف بتابع طلبي؟',
        a: 'متابعة الطلبات بتتفعّل عند إطلاق الخدمة، لأنو هي نسخة تجريبية.',
      },
    ],
  },
}

const en: typeof ar = {
  strip: {
    eyebrow: 'An idea in mind? A part missing?',
    title: 'Leave the rest to us.',
    cta: 'Let’s print it',
  },
  about: {
    eyebrow: 'Our story starts with you',
    line1: 'Not the end of the item.',
    line2: 'The start of an idea.',
    question:
      'Why give up a whole item because of one small part? And why should a good idea stay only in our heads?',
    story:
      'Those two questions started Print it: a studio that brings creativity and precise making together, turning ideas and broken parts into things you can hold. We keep the tech simple, care about the details, and design the solution with you, not instead of you.',
    slogan: 'From You, To You.',
    sloganSub: 'From your imagination to your hands.',
    imageAlt: 'A group of 3D printed objects',
  },
  contact: {
    eyebrow: 'Every question starts an idea',
    title: 'Tell us. We’re listening.',
    desc: 'A local demo form. Phone, email and official accounts will be added at launch.',
    name: 'Your name',
    email: 'Your email',
    message: 'What’s on your mind?',
    placeholder: 'Tell us a few details (at least 10 characters)',
    submit: 'Send message',
    success: 'Your message has been sent. Thank you for contacting us.',
    savedLocally: 'Sending is currently unavailable. Your message was saved on this device only and was not sent to the server.',
    failed: 'We could not save the message, please try again.',
    nameError: 'Enter your name (2 characters minimum)',
    emailError: 'Enter a valid email',
    messageError: 'Write at least 10 characters',
    faqTitle: 'Your answer may be here.',
    faq: [
      {
        q: 'What is 3D printing?',
        a: 'A way of making a part layer by layer from a digital design.',
      },
      {
        q: 'What do I need to order a part?',
        a: 'Clear photos from several angles, any sizes you know, and what the part is for.',
      },
      {
        q: 'How do I choose the material?',
        a: 'It depends on heat, load and where the part is used. We help you choose.',
      },
      {
        q: 'How long does printing take?',
        a: 'It depends on size and detail. We give you an estimate before we start.',
      },
      {
        q: 'Can any broken part be made?',
        a: 'Not every part. We review photos and sizes first and tell you if printing suits it.',
      },
      {
        q: 'How do I track my order?',
        a: 'Order tracking will be available at launch; this is a demo version.',
      },
    ],
  },
}

const pages = { ar, en }

export function usePageText() {
  const { lang } = useTranslation()
  return pages[lang]
}