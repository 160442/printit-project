import creatorsStudents from '../assets/showcase/creators-students.webp'
import personalizedGifts from '../assets/showcase/personalized-gifts.webp'
import professionalComponents from '../assets/showcase/professional-components.webp'
import replacementParts from '../assets/showcase/replacement-parts.webp'
import seasonalOccasions from '../assets/showcase/seasonal-occasions.webp'
import workshopParts from '../assets/showcase/workshop-parts.webp'

/** Copy of the Services showcase (Figma "Frame 72", node 584:12958). */
export const SERVICES_SHOWCASE_COPY = {
  heading: 'ست طرق، وفكرة واحدة:\nمن خيالك لإيدك.',
  cta: 'احكيلنا عن احتياجك',
  closing: {
    kicker: 'فكرة براسك؟ قطعة ناقصتك؟',
    heading: 'خلّي الباقي علينا.',
    cta: 'يلا نطبعها',
  },
} as const

export interface ServiceShowcaseItem {
  id: string
  /** Small numbered label above the heading. */
  category?: string
  heading: string
  description: string
  examples: string
  image: string
  imageAlt: string
}

export const SERVICE_SHOWCASE_ITEMS: readonly ServiceShowcaseItem[] = [
  {
    id: 'replacement-parts',
    category: '01 / للبيت والأجهزة القديمة',
    heading: 'قطع بديلة، عمر جديد',
    description: 'مقبض انكسر؟ زر ضاع؟ نصمّم البديل بدل ما تستغني عن الغرض.',
    examples: 'أمثلة: مقابض، أزرار، أغطية.',
    image: replacementParts,
    imageAlt: 'تركيب مقبض خزانة مطبوع بالطابعة ثلاثية الأبعاد',
  },
  {
    id: 'personalized-gifts',
    category: '02 / لأعياد الميلاد والتخرّج',
    heading: 'هدايا تشبه أصحابها',
    description: 'بوكسات وأسماء وشخصيات بتفاصيل تختارها بنفسك.',
    examples: 'أمثلة: أسماء مخصصة، بوكسات، شخصيات.',
    image: personalizedGifts,
    imageAlt: 'علبة هدية فيها ثعلب بنفسجي مطبوع وحرف مخصص',
  },
  {
    id: 'creators-students',
    category: '03 / للمبدعين والطلاب',
    heading: 'فكرتك، بالثلاثة أبعاد',
    description: 'من رسمة على ورقة لنموذج تقدر تمسكه وتطوّره.',
    examples: 'أمثلة: قواعد، وصلات، نماذج أولية وفق المواصفات.',
    image: creatorsStudents,
    imageAlt: 'طالبة تقيس نموذجاً معمارياً مطبوعاً بالفرجار',
  },
  {
    id: 'seasonal-occasions',
    category: '04 / للمناسبات والمواسم',
    heading: 'لكل موسم حكاية',
    description: 'رمضان والعيد والكريسماس والهالوين… لمسة خاصة بكل مناسبة.',
    examples: 'أمثلة: أسماء مخصصة، بوكسات، شخصيات.',
    image: seasonalOccasions,
    imageAlt: 'فانوس رمضان مطبوع بجانب هلال ذهبي',
  },
  {
    id: 'workshop-parts',
    category: '05 / للورشات والفنيين',
    heading: 'قطع بتكمّل شغلك',
    description: 'نماذج وقواعد وقطع صغيرة حسب احتياج ورشتك.',
    examples: 'أمثلة: قواعد، وصلات، نماذج أولية وفق المواصفات.',
    image: workshopParts,
    imageAlt: 'قطع ميكانيكية مطبوعة زرقاء وبرتقالية على طاولة ورشة',
  },
  {
    id: 'professional-components',
    category: '06 / للمختصين المؤهلين فقط؛ لا نصائح طبية ولا اعتماد طبي للمنتجات.',
    heading: 'دقة تدعم المختصين',
    description: 'مكونات حسب المواصفات للجهات المؤهلة في مجال الأطراف الاصطناعية.',
    examples: 'أمثلة: قواعد، وصلات، نماذج أولية وفق المواصفات.',
    image: professionalComponents,
    imageAlt: 'قياس مكوّن مطبوع بجانب يد اصطناعية بيضاء',
  },
]
