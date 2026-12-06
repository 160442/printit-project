import type { Order, OrderStatus } from '@/shop/shared/types'

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; badge: 'cream' | 'navy'; trackingTitle: string }
> = {
  'quote-ready': { label: 'عرض السعر جاهز', badge: 'cream', trackingTitle: 'عرض السعر جاهز لمراجعتك.' },
  designing: { label: 'مرحلة التصميم', badge: 'navy', trackingTitle: 'قطعتك عم تاخد شكلها.' },
  manufacturing: { label: 'قيد الطباعة', badge: 'navy', trackingTitle: 'قطعتك تُصنع الآن.' },
  shipped: { label: 'تم الشحن', badge: 'navy', trackingTitle: 'قطعتك في الطريق إليك.' },
  delivered: { label: 'مكتمل', badge: 'cream', trackingTitle: 'وصلت قطعتك، نتمنى تعجبك.' },
  cancelled: { label: 'ملغي', badge: 'cream', trackingTitle: 'تم إلغاء هذا الطلب.' },
}

export const isClosedOrder = (order: Order) => order.status === 'delivered' || order.status === 'cancelled'

export const BADGE_CLASS = {
  cream: 'bg-[#fff6cc] text-[#3b1d55]',
  navy: 'bg-[#3b1d55] text-white',
} as const
