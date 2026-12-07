import { create } from 'zustand'
import type { OrderStepId } from '../constants/order-steps'
import type { CustomRequestType } from '../types/custom-request.types'
import type { OrderSpecifications } from '../types/order-draft.types'
import {
  INITIAL_MEASUREMENTS_DRAFT,
  type OrderMeasurementsDraft,
} from '../utils/order-measurements.utils'

/** Everything the user entered, without actions. */
export interface OrderDraftSnapshot {
  type: CustomRequestType | null
  images: File[]
  measurements: OrderMeasurementsDraft
  specifications: OrderSpecifications
}

interface OrderDraftState extends OrderDraftSnapshot {
  step: OrderStepId
  /** Reference returned by the submission; set when the order is sent. */
  reference: string | null
  /** Opens a draft; keeps the current one when the type did not change. */
  startOrder: (type: CustomRequestType) => void
  setImages: (images: File[]) => void
  setMeasurements: (measurements: OrderMeasurementsDraft) => void
  setSpecifications: (patch: Partial<OrderSpecifications>) => void
  goToStep: (step: OrderStepId) => void
  completeOrder: (reference: string) => void
  resetOrder: () => void
}

const emptyDraft = (): OrderDraftSnapshot & { step: OrderStepId; reference: null } => ({
  type: null,
  images: [],
  measurements: INITIAL_MEASUREMENTS_DRAFT,
  specifications: { material: null, color: null },
  step: 'images',
  reference: null,
})

/**
 * Shared draft of the order flow. Kept in memory (no persist) because it holds
 * `File` objects, which cannot be serialized. Going back never clears it.
 */
export const useOrderDraftStore = create<OrderDraftState>()((set) => ({
  ...emptyDraft(),

  startOrder: (type) =>
    set((state) => (state.type === type ? state : { ...emptyDraft(), type })),

  setImages: (images) => set({ images }),
  setMeasurements: (measurements) => set({ measurements }),
  setSpecifications: (patch) =>
    set((state) => ({ specifications: { ...state.specifications, ...patch } })),
  goToStep: (step) => set({ step }),
  completeOrder: (reference) => set({ step: 'confirmation', reference }),
  resetOrder: () => set(emptyDraft()),
}))
