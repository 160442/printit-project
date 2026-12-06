import { MAX_PHOTOS, MAX_PHOTO_SIZE_MB } from '@/shared/config/photo-limits'

export const ORDER_IMAGES_COPY = {
  heading: 'فرجينا شو ببالك.',
  dropzoneTitle: 'اسحب الصور او اضغط لاختيار الصور من جهازك',
  dropzoneHint: `صوّر من الأمام والجانب والأعلى، بإضاءة واضحة، مع مسطرة جنب القطعة. حتى ${MAX_PHOTOS} صور، ${MAX_PHOTO_SIZE_MB} MB لكل صورة.`,
  dropzoneLabel: 'رفع صور القطعة',
  imagesListLabel: 'الصور المرفوعة',
} as const
