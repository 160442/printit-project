import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { QuoteDraft } from '@/features/quote/types'

const initialDraft: QuoteDraft = {
  photos: [],
  measurements: { width: '', height: '', depth: '', unit: 'مم' },
  usage: '',
  notes: '',
  name: '',
  phone: '',
  brand: '',
  model: '',
}

interface QuoteState {
  draft: QuoteDraft
  setPhotos: (photos: string[]) => void
  setMeasurements: (values: Partial<QuoteDraft['measurements']>) => void
  setUsage: (values: Pick<QuoteDraft, 'usage' | 'notes'>) => void
  setContact: (values: Pick<QuoteDraft, 'name' | 'phone' | 'brand' | 'model'>) => void
  reset: () => void
}

export const useQuoteStore = create<QuoteState>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setPhotos: (photos) => set((state) => ({ draft: { ...state.draft, photos } })),
      setMeasurements: (values) =>
        set((state) => ({
          draft: { ...state.draft, measurements: { ...state.draft.measurements, ...values } },
        })),
      setUsage: (values) => set((state) => ({ draft: { ...state.draft, ...values } })),
      setContact: (values) => set((state) => ({ draft: { ...state.draft, ...values } })),
      reset: () => set({ draft: initialDraft }),
    }),
    { name: 'printit.quote-draft' },
  ),
)
